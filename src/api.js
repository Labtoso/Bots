import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { ROOT, config } from './config.js';
import { bins } from './binaries.js';
import { createToken, verifyToken } from './auth.js';
import { log } from './log.js';
import { prefetchStream, resolve, searchAll } from './resolve.js';
import { isPrankUser } from './pranks.js';
import { settings } from './settings.js';
import { playlists } from './playlists.js';
import { spotifyReady, spotifySearch } from './spotify.js';
import { suggestFor } from './suggest.js';

export function createApi(bot) {
  const streams = new Map();
  const hooked = new Set();

  function hook(guildId) {
    if (hooked.has(guildId)) return;
    hooked.add(guildId);
    bot.getPlayer(guildId).on('update', (state) => {
      const payload = `event: state\ndata: ${JSON.stringify(state)}\n\n`;
      for (const res of streams.get(guildId) || []) res.write(payload);
    });
  }

  function cors(req, res) {
    const origin = req.headers.origin;
    if (origin && (config.allowedOrigins.includes(origin) || config.allowedOrigins.includes('*'))) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Vary', 'Origin');
      res.setHeader('Access-Control-Allow-Headers', 'Authorization, Content-Type, X-Msik-Name');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
      res.setHeader('Access-Control-Max-Age', '600');
    }
  }

  const send = (res, code, body) => {
    res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify(body));
  };

  async function readBody(req, max = 64_000) {
    let data = '';
    for await (const chunk of req) {
      data += chunk;
      if (data.length > max) throw new Error('Body zu groß');
    }
    return data ? JSON.parse(data) : {};
  }

  const errors = {
    NOT_IN_VOICE: [409, 'Geh zuerst in einen Sprachkanal oder wähl im Dashboard einen Kanal aus.'],
    SPOTIFY_NOT_SET: [400, 'Spotify-Suche ist auf diesem Bot nicht eingerichtet (SPOTIFY_CLIENT_SECRET in .env). Stell in den Einstellungen auf YouTube.'],
    SPOTIFY_BAD_KEYS: [400, 'Spotify-Schlüssel ungültig. SPOTIFY_CLIENT_SECRET in .env prüfen.'],
    PLAYLIST_GONE: [404, 'Diese Playlist gibt es nicht mehr.'],
    NO_CHANNEL: [400, 'Kein Kanal gewählt.'],
    CHANNEL_GONE: [404, 'Diesen Sprachkanal gibt es nicht mehr.'],
    NO_VOICE_PERMS: [403, 'Der Bot darf in diesem Kanal nicht verbinden oder sprechen.'],
  };

  const FEATURES = ['play', 'pause', 'skip', 'queue', 'stop', 'volume', 'filter', 'seek', 'loop', 'channel', 'playlists', 'share', 'settings'];
  const CONTROL_FEATURE = {
    toggle: 'pause', pause: 'pause', resume: 'pause', skip: 'skip', previous: 'skip', jump: 'skip',
    stop: 'stop', leave: 'stop', seek: 'seek', volume: 'volume', loop: 'loop', autoplay: 'loop', filter: 'filter',
    shuffle: 'queue', clear: 'queue', move: 'queue', remove: 'queue', join: 'channel',
  };
  const lockKey = (v) => (v.guest ? `g:${String(v.name || '').toLowerCase()}` : v.id ? String(v.id) : null);
  function pushLocks(key) {
    const list = settings.locksFor(key);
    for (const set of streams.values()) {
      for (const r of set) if (r.viewer && r.viewer.key === key) r.write(`event: locks\ndata: ${JSON.stringify(list)}\n\n`);
    }
  }

  const searchPrefetch = new Map();

  async function handle(req, res) {
    cors(req, res);
    if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }
    const url = new URL(req.url, 'http://x');
    const p = url.pathname;

    if (p === '/' || p === '/health') {
      return send(res, 200, {
        ok: true, name: 'msik', backend: config.backendName || bot.getName?.() || 'Msik', bot: bot.getName?.() || null,
        active: bot.activeCount?.() || 0, spotify: spotifyReady(),
      });
    }

    const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '') || url.searchParams.get('token');
    const session = verifyToken(token);
    if (!session) return send(res, 401, { error: 'Sitzung abgelaufen. Hol dir mit /web einen neuen Link.' });
    const guildId = session.g;
    if (session.s && (session.e || 0) !== settings.get(guildId).guestEpoch) {
      return send(res, 401, { error: 'Dieser geteilte Link wurde zurückgezogen. Hol dir einen neuen.' });
    }
    const isOwner = !session.s && String(session.u) === String(config.ownerId);
    const guestName = String(req.headers['x-msik-name'] || url.searchParams.get('name') || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 32);
    const who = session.s
      ? { name: guestName || 'Gast', avatar: null, guest: true }
      : { name: session.n, avatar: session.a };
    if (!isOwner && settings.isBlocked(session.s ? null : session.u, who.name)) {
      return send(res, 403, { error: 'Du bist für dieses Dashboard gesperrt.' });
    }
    if (isOwner && settings.global().hidden) who.hidden = true;
    const myKey = isOwner ? null : lockKey({ guest: !!session.s, id: session.u, name: who.name });
    const myLocks = settings.locksFor(myKey);
    const locked = (f) => myLocks.includes(f);
    const deny = () => send(res, 403, { error: 'Das ist für dich gesperrt.' });
    const player = bot.getPlayer(guildId);
    hook(guildId);

    if (p === '/api/events' && req.method === 'GET') {
      res.writeHead(200, {
        'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache, no-transform',
        Connection: 'keep-alive', 'X-Accel-Buffering': 'no',
      });
      res.write(`retry: 3000\nevent: state\ndata: ${JSON.stringify(player.state())}\n\n`);
      if (!streams.has(guildId)) streams.set(guildId, new Set());
      streams.get(guildId).add(res);
      res.viewer = { id: session.s ? null : String(session.u), name: who.name, avatar: who.avatar || null, guest: !!session.s, self: isOwner, key: myKey, since: Date.now() };
      const ping = setInterval(() => res.write(`event: tick\ndata: ${JSON.stringify({ position: player.state().position, paused: player.paused, loading: player.loading, rev: player.rev })}\n\n`), 1000);
      req.on('close', () => { clearInterval(ping); streams.get(guildId)?.delete(res); });
      return undefined;
    }

    if (p === '/api/session' && req.method === 'GET') {
      return send(res, 200, {
        user: { id: session.u, name: who.name, avatar: who.avatar, guest: !!session.s, ...(isOwner ? { ctl: true, prank: true } : {}) },
        guild: await bot.getGuildInfo(guildId),
        expires: session.exp,
        locks: myLocks,
        state: player.state(),
      });
    }

    if (p === '/api/state' && req.method === 'GET') return send(res, 200, player.state());

    if (p === '/api/share' && req.method === 'POST') {
      if (locked('share')) return deny();
      const token = createToken({ userId: 'guest', guildId, userName: '', guest: true, epoch: settings.get(guildId).guestEpoch });
      return send(res, 200, { token, expires: verifyToken(token).exp });
    }

    if (p === '/api/channels' && req.method === 'GET') {
      const [channels, text, member] = await Promise.all([
        bot.getVoiceChannels(guildId), bot.getTextChannels(guildId), bot.getMember(guildId, session.u),
      ]);
      const st = settings.get(guildId);
      return send(res, 200, {
        channels, text, selected: st.channelId, mine: member.voiceChannelId,
        npEnabled: st.npEnabled, npChannelId: st.npChannelId, webChannelId: st.webChannelId,
      });
    }

    if (p.startsWith('/api/prank')) {
      if (session.s || !isPrankUser(session.u)) return send(res, 404, { error: 'Nicht gefunden' });
      const pr = bot.pranks;
      try {
        if (p === '/api/prank' && req.method === 'GET') {
          return send(res, 200, { catalog: pr.catalog(guildId), durations: pr.durations, active: await pr.view(guildId), channels: pr.channels(guildId), invite: bot.inviteUrl?.() || null });
        }
        if (p === '/api/prank/members' && req.method === 'GET') return send(res, 200, await pr.members(guildId, url.searchParams.get('q') || ''));
        if (p === '/api/prank/start' && req.method === 'POST') return send(res, 200, await pr.start(guildId, await readBody(req)));
        if (p === '/api/prank/stop' && req.method === 'POST') {
          const b = await readBody(req);
          if (b.all) await pr.stopAll(guildId); else await pr.stop(String(b.id || ''));
          return send(res, 200, { active: await pr.view(guildId) });
        }
      } catch (e) { return send(res, 400, { error: e.message }); }
      return send(res, 404, { error: 'Nicht gefunden' });
    }

    if (p.startsWith('/api/ctl/')) {
      if (!isOwner) return send(res, 404, { error: 'Nicht gefunden' });
      if (p === '/api/ctl/people' && req.method === 'GET') {
        const names = Object.fromEntries((bot.getStats().guilds || []).map((g) => [g.id, g.name]));
        const people = [];
        for (const [gid, set] of streams) {
          const seen = new Set();
          for (const r of set) {
            const v = r.viewer;
            if (!v) continue;
            const k = `${v.id || ''}|${v.name}`;
            if (seen.has(k)) continue;
            seen.add(k);
            people.push({ ...v, guildId: gid, guild: names[gid] || null, locks: settings.locksFor(v.key) });
          }
        }
        const g = settings.global();
        for (const [key, l] of Object.entries(g.locks)) {
          if (!people.some((v) => v.key === key)) people.push({ key, id: key.startsWith('g:') ? null : key, name: l.name || key, guest: key.startsWith('g:'), offline: true, locks: l.list });
        }
        const counts = {};
        for (const v of people) counts[v.guildId] = (counts[v.guildId] || 0) + 1;
        const guilds = (bot.getStats().guilds || []).map((gu) => ({ ...gu, viewers: counts[gu.id] || 0, here: gu.id === guildId }))
          .sort((a, b) => (!!b.playing - !!a.playing) || (b.viewers - a.viewers) || String(a.name).localeCompare(String(b.name)));
        return send(res, 200, { people, guilds, blocked: g.blocked, hidden: !!g.hidden, features: FEATURES });
      }
      if (p === '/api/ctl/profile' && req.method === 'GET') return send(res, 200, await bot.getProfile(guildId));
      if (p === '/api/ctl/profile' && req.method === 'POST') {
        const b = await readBody(req, 24_000_000);
        try {
          return send(res, 200, await bot.setProfile(guildId, {
            name: b.name, avatar: b.avatar, banner: b.banner, nick: b.nick, bio: b.bio, presence: b.presence,
          }));
        } catch (e) {
          if (/rate|too fast|changing.*too/i.test(e.message)) return send(res, 429, { error: 'Discord erlaubt nur 2 Namensänderungen pro Stunde. Probier es später nochmal.' });
          if (/banner/i.test(e.message)) return send(res, 400, { error: 'Discord hat das Banner abgelehnt. Bild zu groß oder falsches Format (PNG, JPG, GIF).' });
          return send(res, 400, { error: e.message });
        }
      }
      if (p === '/api/ctl/open' && req.method === 'POST') {
        const body0 = await readBody(req);
        const gid = String(body0.guildId || '').trim();
        if (!gid) return send(res, 400, { error: 'Server fehlt' });
        const token = createToken({ userId: session.u, guildId: gid, userName: session.n, avatar: session.a });
        return send(res, 200, { token });
      }
      if (p === '/api/ctl/status' && req.method === 'GET') {
        const ver = spawnSync(bins.ytdlp, ['--version'], { encoding: 'utf8', timeout: 15_000, windowsHide: true }).stdout?.trim() || null;
        let commit = null;
        try { commit = fs.readFileSync(path.join(ROOT, '.git', 'HEAD'), 'utf8').trim(); if (commit.startsWith('ref:')) commit = fs.readFileSync(path.join(ROOT, '.git', commit.slice(5).trim()), 'utf8').trim(); } catch { }
        return send(res, 200, {
          ...bot.getStats(), uptime: Math.round(process.uptime()), memoryMb: Math.round(process.memoryUsage().rss / 1048576),
          node: process.version, ytdlp: ver, platform: `${process.platform} ${process.arch}`, commit: commit ? commit.slice(0, 7) : null,
          spotify: spotifyReady(),
        });
      }
      if (p === '/api/ctl/logs' && req.method === 'GET') {
        let text = '';
        try { text = fs.readFileSync(path.join(ROOT, 'logs', 'msik.log'), 'utf8'); } catch { text = ''; }
        const lines = text.split(/\r?\n/).filter(Boolean).slice(-300)
          .map((l) => l.replace(/(SECRET|TOKEN)=\S+/gi, '$1=***'));
        return send(res, 200, { lines });
      }
      if (p === '/api/ctl/action' && req.method === 'POST') {
        const body0 = await readBody(req);
        const a = body0.action;
        if (a === 'stopAll') { bot.stopAll(); return send(res, 200, { ok: true }); }
        if (a === 'hidden') { settings.setGlobal({ hidden: !!body0.on }); return send(res, 200, { ok: true, hidden: !!body0.on }); }
        if (a === 'block' || a === 'unblock') {
          const value = String(body0.value || '').trim().replace(/^<@!?(\d+)>$/, '$1').slice(0, 64);
          if (!value) return send(res, 400, { error: 'Name oder ID fehlt' });
          if (value === String(config.ownerId)) return send(res, 400, { error: 'Dich selbst kannst du nicht sperren.' });
          const blocked = settings.global().blocked.filter((b) => b.toLowerCase() !== value.toLowerCase());
          if (a === 'block') {
            blocked.push(value);
            for (const set of streams.values()) {
              for (const r of set) {
                const v = r.viewer;
                if (v && !v.self && (v.id === value || v.name.toLowerCase() === value.toLowerCase())) { set.delete(r); r.end(); }
              }
            }
          }
          settings.setGlobal({ blocked });
          return send(res, 200, { ok: true, blocked });
        }
        if (a === 'locks') {
          const key = String(body0.key || '').slice(0, 80);
          if (!key || key === String(config.ownerId)) return send(res, 400, { error: 'Dich selbst kannst du nicht sperren.' });
          const list = [...new Set((Array.isArray(body0.locks) ? body0.locks : []).filter((f) => FEATURES.includes(f)))];
          const name = String(body0.name || '').replace(/[\u0000-\u001f<>]/g, '').slice(0, 40) || key;
          settings.setLocks(key, name, list);
          pushLocks(key);
          return send(res, 200, { ok: true, key, locks: list });
        }
        if (a === 'revokeGuests') {
          settings.set(guildId, { guestEpoch: settings.get(guildId).guestEpoch + 1 });
          return send(res, 200, { ok: true });
        }
        if (a === 'ytdlp') {
          const r = spawnSync(bins.ytdlp, ['-U'], { encoding: 'utf8', timeout: 120_000, windowsHide: true });
          return send(res, 200, { ok: r.status === 0, output: `${r.stdout || ''}${r.stderr || ''}`.trim().split(/\r?\n/).slice(-5).join('\n') });
        }
        if (a === 'restart') {
          send(res, 200, { ok: true });
          log.info('Neustart über das Dashboard');
          setTimeout(() => process.exit(0), 300);
          return undefined;
        }
        return send(res, 400, { error: 'Unbekannte Aktion' });
      }
      return send(res, 404, { error: 'Nicht gefunden' });
    }

    if (p === '/api/search' && req.method === 'GET') {
      const q = (url.searchParams.get('q') || '').trim();
      if (!q) return send(res, 200, { results: [] });
      if (/^https?:\/\//i.test(q)) {
        const r = await resolve(q);
        return send(res, 200, { results: r.tracks.slice(0, 50), playlist: r.playlist, total: r.tracks.length });
      }
      const spotify = url.searchParams.get('source') === 'spotify';
      const r = spotify ? await spotifySearch(q) : await searchAll(q, 8);
      if (spotify) r.tracks.slice(0, 4).forEach((t) => searchAll(t.query, 1).catch(() => {}));
      clearTimeout(searchPrefetch.get(guildId));
      searchPrefetch.set(guildId, setTimeout(() => {
        searchPrefetch.delete(guildId);
        r.tracks.slice(0, 2).reverse().forEach((t) => prefetchStream(t));
      }, 1200));
      return send(res, 200, { results: r.tracks, playlists: r.playlists });
    }

    if (p === '/api/prefetch' && req.method === 'POST') {
      const t = sanitizeTrack((await readBody(req)).track);
      if (t) prefetchStream(t);
      return send(res, 200, { ok: true });
    }

    if (p === '/api/playlists' && req.method === 'GET') return send(res, 200, { playlists: playlists.list(guildId) });
    const pm = p.match(/^\/api\/playlists\/([\w-]+)(?:\/(tracks|play)(?:\/([\w-]+))?)?$/);
    if (pm && !pm[2] && req.method === 'GET') return send(res, 200, playlists.get(guildId, pm[1]));
    const sm = p.match(/^\/api\/playlists\/([\w-]+)\/suggest$/);
    if (sm && req.method === 'GET') {
      const round = Math.max(0, Math.min(1000, Number(url.searchParams.get('round')) || 0));
      return send(res, 200, { suggestions: await suggestFor(playlists.get(guildId, sm[1]), { round }) });
    }

    if (req.method !== 'POST' && req.method !== 'DELETE' && req.method !== 'PATCH') return send(res, 404, { error: 'Nicht gefunden' });
    const body = req.method === 'DELETE' ? {} : await readBody(req);
    if (myLocks.length) {
      const pl = p.startsWith('/api/playlists');
      const need = p === '/api/queue' ? 'play'
        : pm && pm[2] === 'play' ? 'play'
        : pl ? 'playlists'
        : /^\/api\/queue\/[\w-]+$/.test(p) ? 'queue'
        : p === '/api/control' ? CONTROL_FEATURE[body.action]
        : null;
      if (need && locked(need)) return deny();
      if (p === '/api/settings') {
        if ('channelId' in body && locked('channel')) return deny();
        if (['npEnabled', 'npChannelId', 'webChannelId'].some((k) => k in body) && locked('settings')) return deny();
      }
    }

    if (p === '/api/playlists' && req.method === 'POST') {
      const name = String(body.name || '').trim();
      if (!name) return send(res, 400, { error: 'Name fehlt' });
      const pl = playlists.create(guildId, name, who.name);
      if (Array.isArray(body.tracks)) playlists.addTracks(guildId, pl.id, body.tracks.map(sanitizeTrack).filter(Boolean));
      player.logActivity(who, 'plCreate', pl.name);
      return send(res, 200, { playlist: playlists.get(guildId, pl.id), playlists: playlists.list(guildId) });
    }
    if (pm) {
      const [, pid, sub, tid] = pm;
      if (!sub && req.method === 'DELETE') {
        const name = playlists.get(guildId, pid).name;
        playlists.remove(guildId, pid);
        player.logActivity(who, 'plDelete', name);
        return send(res, 200, { playlists: playlists.list(guildId) });
      }
      if (!sub && req.method === 'PATCH') {
        if (body.name) playlists.rename(guildId, pid, String(body.name).trim() || 'Playlist');
        if (body.move) playlists.moveTrack(guildId, pid, body.move.id, body.move.to);
        return send(res, 200, { playlist: playlists.get(guildId, pid), playlists: playlists.list(guildId) });
      }
      if (sub === 'tracks' && req.method === 'POST') {
        let tracks;
        if (Array.isArray(body.tracks)) tracks = body.tracks.slice(0, 500).map(sanitizeTrack).filter(Boolean);
        else tracks = (await resolve(body.query)).tracks;
        const added = playlists.addTracks(guildId, pid, tracks);
        const pl = playlists.get(guildId, pid);
        player.logActivity(who, 'plAdd', `${added === 1 ? tracks[0].title : added}|${pl.name}`);
        return send(res, 200, { added, playlist: pl, playlists: playlists.list(guildId) });
      }
      if (sub === 'tracks' && tid && req.method === 'DELETE') {
        const pl = playlists.removeTrack(guildId, pid, tid);
        return send(res, 200, { playlist: pl, playlists: playlists.list(guildId) });
      }
      if (sub === 'play' && req.method === 'POST') {
        const pl = playlists.get(guildId, pid);
        if (!pl.tracks.length) return send(res, 400, { error: 'Die Playlist ist leer.' });
        const member = await bot.getMember(guildId, session.u);
        player.startVoice(member, settings.get(guildId).channelId);
        let tracks = pl.tracks.map((t) => ({ ...t, id: Math.random().toString(16).slice(2, 14), requester: who.hidden ? '' : who.name }));
        if (body.shuffle) tracks = tracks.sort(() => Math.random() - 0.5);
        if (body.replace) player.clear();
        const added = await player.add(tracks, { now: !!body.replace });
        player.logActivity(who, 'plPlay', pl.name);
        return send(res, 200, { added, state: player.state() });
      }
    }

    if (p === '/api/queue' && req.method === 'POST') {
      const member = await bot.getMember(guildId, session.u);
      player.startVoice(member, settings.get(guildId).channelId);
      let tracks;
      let playlist = null;
      if (Array.isArray(body.tracks) && body.tracks.length) {
        tracks = body.tracks.slice(0, config.maxQueue).map(sanitizeTrack).filter(Boolean);
      } else {
        const r = await resolve(body.query);
        tracks = r.tracks;
        playlist = r.playlist;
      }
      tracks.forEach((t) => { t.requester = who.hidden ? '' : who.name; });
      const added = await player.add(tracks, { next: !!body.next, now: !!body.now });
      if (added) player.logActivity(who, body.now ? 'playNow' : body.next ? 'addNext' : 'add', playlist || (added === 1 ? tracks[0].title : `${added}`));
      return send(res, 200, { added, playlist, state: player.state() });
    }

    if (p === '/api/settings' && req.method === 'POST') {
      const idOrNull = (v) => (typeof v === 'string' && /^[\w-]{1,32}$/.test(v) ? v : null);
      const patch = {};
      if ('channelId' in body) patch.channelId = idOrNull(body.channelId);
      if (!session.s) {
        if ('npEnabled' in body) patch.npEnabled = !!body.npEnabled;
        if ('npChannelId' in body) patch.npChannelId = idOrNull(body.npChannelId);
        if ('webChannelId' in body) patch.webChannelId = idOrNull(body.webChannelId);
      } else if (['npEnabled', 'npChannelId', 'webChannelId'].some((k) => k in body)) {
        return send(res, 403, { error: 'Das darf nur, wer /web selbst benutzt hat.' });
      }
      const saved = settings.set(guildId, patch);
      if ('channelId' in patch) {
        if (patch.channelId && body.join) await player.moveTo(patch.channelId);
        player.logActivity(who, 'channel', patch.channelId ? player.channel?.name || patch.channelId : null);
      }
      return send(res, 200, { settings: saved, state: player.state() });
    }

    const qm = p.match(/^\/api\/queue\/([\w-]+)$/);
    if (qm && req.method === 'DELETE') {
      const tr = player.queue.find((x) => x.id === qm[1]);
      player.remove(qm[1]);
      if (tr) player.logActivity(who, 'remove', tr.title);
      return send(res, 200, { ok: true });
    }

    if (p === '/api/control' && req.method === 'POST') {
      const { action, value } = body;
      const actions = {
        toggle: () => player.toggle(),
        pause: () => player.pause(),
        resume: () => player.resume(),
        skip: () => player.skip(),
        previous: () => player.previous(),
        stop: () => player.stop(),
        leave: () => player.leave(),
        seek: () => player.seek(value),
        volume: () => player.setVolume(value),
        loop: () => player.setLoop(value),
        filter: () => player.setFilter(value),
        autoplay: () => player.setAutoplay(value),
        shuffle: () => player.shuffle(),
        clear: () => player.clear(),
        move: () => player.move(value?.id, value?.to),
        jump: () => player.jump(value),
        remove: () => player.remove(value),
        join: async () => (value ? player.moveTo(String(value)) : player.ensureVoice(await bot.getMember(guildId, session.u), settings.get(guildId).channelId)),
      };
      if (!actions[action]) return send(res, 400, { error: 'Unbekannte Aktion' });
      const byId = (id) => player.queue.find((x) => x.id === id)?.title || null;
      const detail = {
        jump: () => byId(value), remove: () => byId(value), move: () => byId(value?.id),
        volume: () => Math.round(Number(value) || 0), filter: () => value, loop: () => null,
        seek: () => Math.round(Number(value) || 0), autoplay: () => !!value,
        skip: () => player.current?.title || null,
      }[action]?.() ?? null;
      const wasPaused = player.paused;
      await actions[action]();
      if (action === 'loop') player.logActivity(who, 'loop', player.loop);
      else if (action === 'toggle') player.logActivity(who, wasPaused ? 'resume' : 'pause');
      else if (action !== 'join') player.logActivity(who, action, detail);
      return send(res, 200, player.state());
    }

    return send(res, 404, { error: 'Nicht gefunden' });
  }

  const server = http.createServer((req, res) => {
    handle(req, res).catch((err) => {
      const known = errors[err.message];
      if (!known) log.warn('API:', err.message);
      if (!res.headersSent) send(res, known ? known[0] : 500, { error: known ? known[1] : err.message });
    });
  });
  return server;
}

function sanitizeTrack(t) {
  if (!t || typeof t !== 'object') return null;
  const str = (v, n = 500) => (typeof v === 'string' ? v.slice(0, n) : null);
  const url = str(t.url, 2000);
  if (url && !/^https?:\/\//i.test(url)) return null;
  const query = str(t.query, 300);
  if (!url && !query) return null;
  return {
    id: Math.random().toString(16).slice(2, 14),
    title: str(t.title) || 'Unbekannter Titel',
    artist: str(t.artist) || '',
    duration: Math.max(0, Math.round(Number(t.duration) || 0)),
    thumbnail: /^https?:\/\//.test(t.thumbnail || '') ? str(t.thumbnail, 2000) : null,
    url, query, source: str(t.source, 30) || 'web',
  };
}
