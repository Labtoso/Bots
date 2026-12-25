import crypto from 'node:crypto';
import { log } from './log.js';
import { runYtdlp, searchAll, toTrack } from './resolve.js';

const MIX_MS = 60 * 60_000;
const mixes = new Map();

const vidOf = (url) => String(url || '').match(/(?:[?&]v=|youtu\.be\/|\/shorts\/)([\w-]{11})/)?.[1] || null;

const key = (t) => `${t.title || ''}`
  .toLowerCase()
  .replace(/\(.*?\)|\[.*?\]/g, ' ')
  .replace(/\b(official|video|audio|lyrics?|visualizer|music|hd|4k|remaster(ed)?|\d{4})\b/g, ' ')
  .replace(/[^\p{L}\p{N}]+/gu, ' ')
  .trim()
  .split(' ')
  .filter(Boolean)
  .slice(0, 6)
  .join(' ');

async function videoFor(track) {
  const v = vidOf(track.url);
  if (v) return v;
  const q = track.query || [track.artist, track.title].filter(Boolean).join(' - ');
  if (!q) return null;
  try { return vidOf((await searchAll(q, 1)).tracks[0]?.url); } catch { return null; }
}

function mix(vid) {
  const hit = mixes.get(vid);
  if (hit && Date.now() - hit.at < MIX_MS) return hit.value;
  const value = runYtdlp(['--flat-playlist', '-J', '--playlist-items', '2:30', `https://www.youtube.com/watch?v=${vid}&list=RD${vid}`], { timeout: 30_000, low: true })
    .then((out) => (JSON.parse(out).entries || []).filter(Boolean).map((e) => toTrack(e)));
  mixes.set(vid, { at: Date.now(), value });
  value.catch(() => mixes.delete(vid));
  if (mixes.size > 200) mixes.delete(mixes.keys().next().value);
  return value;
}

function pickSeeds(tracks, n, salt) {
  if (tracks.length <= n) return tracks.slice();
  const recent = tracks.slice(-Math.ceil(n / 2));
  const rest = tracks.slice(0, -recent.length);
  const out = [...recent];
  let s = salt >>> 0 || 1;
  while (out.length < n && rest.length) {
    s = (s * 1103515245 + 12345) >>> 0;
    out.push(rest.splice(s % rest.length, 1)[0]);
  }
  return out;
}

export async function suggestFor(pl, { round = 0, limit = 24 } = {}) {
  const have = pl.tracks || [];
  const haveVid = new Set(have.map((t) => vidOf(t.url)).filter(Boolean));
  const haveKey = new Set(have.map(key).filter(Boolean));
  let lists = [];

  if (have.length) {
    const seeds = pickSeeds(have, 3, round * 7919 + have.length);
    lists = await Promise.all(seeds.map(async (t) => {
      try {
        const v = await videoFor(t);
        return v ? await mix(v) : [];
      } catch (e) {
        log.warn('Vorschläge:', e.message);
        return [];
      }
    }));
  }
  if (!lists.some((l) => l.length) && pl.name) {
    try { lists = [(await searchAll(pl.name, 12)).tracks]; } catch { lists = []; }
  }

  const out = [];
  const seenVid = new Set(haveVid);
  const seenKey = new Set(haveKey);
  const longest = Math.max(0, ...lists.map((l) => l.length));
  const off = longest ? (round * 8) % longest : 0;
  for (let i = 0; i < longest && out.length < limit; i++) {
    for (const l of lists) {
      const t = l[(i + off) % longest];
      if (!t || out.length >= limit) continue;
      const v = vidOf(t.url);
      const k = key(t);
      if (!v || seenVid.has(v) || (k && seenKey.has(k))) continue;
      if (t.duration && (t.duration < 50 || t.duration > 15 * 60)) continue;
      seenVid.add(v);
      if (k) seenKey.add(k);
      out.push({ ...t, id: crypto.randomBytes(6).toString('hex'), thumbnail: `https://i.ytimg.com/vi/${v}/hqdefault.jpg`, source: 'youtube' });
    }
  }
  return out;
}
