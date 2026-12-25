import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { bins } from '../src/binaries.js';
import { suggestFor } from '../src/suggest.js';

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'msik-sugg-'));
const fake = path.join(dir, 'yt-dlp');
const mixes = {
  aaaaaaaaaaa: ['aaaaaaaaaaa', 'bbbbbbbbbbb', 'ccccccccccc', 'ddddddddddd'],
  bbbbbbbbbbb: ['bbbbbbbbbbb', 'aaaaaaaaaaa', 'eeeeeeeeeee', 'fffffffffff'],
};
const entries = Object.fromEntries(Object.entries(mixes).map(([k, ids]) => [k, ids.map((id) => ({
  id, ie_key: 'Youtube', url: `https://www.youtube.com/watch?v=${id}`, title: `Song ${id[0]}${id === 'fffffffffff' ? ' (Live)' : ''}`,
  channel: 'Band', duration: id === 'ddddddddddd' ? 3600 : 200,
}))]));
fs.writeFileSync(fake, `#!/usr/bin/env node
const data = ${JSON.stringify(entries)};
const url = process.argv.at(-1);
const v = url.match(/v=([\\w-]{11})/)[1];
process.stdout.write(JSON.stringify({ _type: 'playlist', entries: (data[v] || []).slice(1) }));
`);
fs.chmodSync(fake, 0o755);
bins.ytdlp = fake;

const tr = (id, title) => ({ id: 'x' + id, title, artist: 'Band', url: `https://www.youtube.com/watch?v=${id}` });

test('suggestions come from the mixes of the playlist songs, without doubles', async () => {
  const pl = { name: 'Test', tracks: [tr('aaaaaaaaaaa', 'Song a'), tr('bbbbbbbbbbb', 'Song b'), tr('zzzzzzzzzzz', 'Song f')] };
  const s = await suggestFor(pl);
  const vids = s.map((t) => t.url.slice(-11));
  assert.deepEqual(vids.sort(), ['ccccccccccc', 'eeeeeeeeeee']);
  assert.ok(s.every((t) => t.thumbnail.includes('i.ytimg.com') && t.id));
});

test('a new round starts further down the mix', async () => {
  const pl = { name: 'Test', tracks: [tr('aaaaaaaaaaa', 'Song a')] };
  const a = (await suggestFor(pl)).map((t) => t.url.slice(-11));
  const b = (await suggestFor(pl, { round: 1 })).map((t) => t.url.slice(-11));
  assert.deepEqual(a.sort(), b.sort());
});
