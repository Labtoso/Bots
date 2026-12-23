import test from 'node:test';
import assert from 'node:assert/strict';
import { fork } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const OWNER = '1073620742081617930';
const PORT = 8097;
const API = `http://127.0.0.1:${PORT}`;
const SECRET = 'owner-test-secret';
process.env.SESSION_SECRET = SECRET;
const { createToken } = await import('../src/auth.js');

let proc;
let owner;
const other = createToken({ userId: '42', guildId: 'test-guild', userName: 'Kevin' });

async function call(token, path, method = 'GET', body) {
  const res = await fetch(API + path, {
    method, headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  return { status: res.status, data: await res.json() };
}

test.before(async () => {
  proc = fork(fileURLToPath(new URL('../src/index.js', import.meta.url)), {
    env: { ...process.env, SESSION_SECRET: SECRET, MOCK_USER: OWNER, SETTINGS_FILE: `/tmp/msik-owner-settings-${process.pid}.json`, PLAYLISTS_FILE: `/tmp/msik-owner-pl-${process.pid}.json`, MOCK: '1', TUNNEL: 'off', PORT: String(PORT), NO_PROXY: '127.0.0.1,localhost' },
    stdio: ['ignore', 'ignore', 'inherit', 'ipc'],
  });
  owner = await new Promise((resolve, reject) => {
    proc.once('message', (m) => resolve(m.token));
    proc.once('exit', (c) => reject(new Error(`exit ${c}`)));
  });
});
test.after(() => proc?.kill());

test('only the owner sees the tools', async () => {
  assert.equal((await call(owner, '/api/session')).data.user.ctl, true);
  assert.equal((await call(other, '/api/session')).data.user.ctl, undefined);
  assert.equal((await call(owner, '/api/ctl/people')).status, 200);
  assert.equal((await call(other, '/api/ctl/people')).status, 404);
});

test('people in the session are listed', async () => {
  const ctrl = new AbortController();
  await fetch(`${API}/api/events?token=${encodeURIComponent(other)}`, { signal: ctrl.signal });
  const { people } = (await call(owner, '/api/ctl/people')).data;
  assert.ok(people.some((v) => v.name === 'Kevin' && v.id === '42'));
  ctrl.abort();
});

test('block and unblock by name or ID', async () => {
  let r = await call(owner, '/api/ctl/action', 'POST', { action: 'block', value: 'kevin' });
  assert.deepEqual(r.data.blocked, ['kevin']);
  assert.equal((await call(other, '/api/state')).status, 403);
  await call(owner, '/api/ctl/action', 'POST', { action: 'unblock', value: 'Kevin' });
  assert.equal((await call(other, '/api/state')).status, 200);
  await call(owner, '/api/ctl/action', 'POST', { action: 'block', value: '<@42>' });
  assert.equal((await call(other, '/api/state')).status, 403);
  r = await call(owner, '/api/ctl/action', 'POST', { action: 'unblock', value: '42' });
  assert.deepEqual(r.data.blocked, []);
  assert.equal((await call(owner, '/api/ctl/action', 'POST', { action: 'block', value: OWNER })).status, 400);
});

test('invisible mode keeps the owner out of the activity list', async () => {
  await call(owner, '/api/ctl/action', 'POST', { action: 'hidden', on: true });
  await call(owner, '/api/control', 'POST', { action: 'volume', value: 30 });
  let s = (await call(owner, '/api/state')).data;
  assert.equal(s.activity.filter((a) => a.action === 'volume').length, 0);
  await call(owner, '/api/ctl/action', 'POST', { action: 'hidden', on: false });
  await call(owner, '/api/control', 'POST', { action: 'volume', value: 40 });
  s = (await call(owner, '/api/state')).data;
  assert.equal(s.activity.filter((a) => a.action === 'volume').length, 1);
});

test('pranks: only the owner account, nobody else (not even a hint)', async () => {
  assert.equal((await call(other, '/api/prank')).status, 404);
  assert.equal((await call(other, '/api/prank/members')).status, 404);
  assert.equal((await call(other, '/api/prank/start', 'POST', { type: 'disconnect', target: '42' })).status, 404);
  assert.equal((await call(other, '/api/prank/stop', 'POST', { all: true })).status, 404);
  assert.equal((await call(other, '/api/ctl/profile')).status, 404);
  assert.equal((await call(other, '/api/session')).data.user.prank, undefined);
  const share = await call(owner, '/api/share', 'POST');
  assert.equal((await call(share.data.token, '/api/prank')).status, 404);
  const me = await call(owner, '/api/prank');
  assert.equal(me.status, 200);
  assert.ok(me.data.catalog.length >= 22);
  assert.ok(me.data.catalog.some((p) => p.id === 'musicraid'));
  assert.equal((await call(owner, '/api/session')).data.user.prank, true);
  assert.equal((await call(owner, '/api/ctl/profile')).status, 200);
});

test('single features can be locked per person', async () => {
  assert.equal((await call(other, '/api/ctl/action', 'POST', { action: 'locks', key: '42', locks: ['volume'] })).status, 404);
  let r = await call(owner, '/api/ctl/action', 'POST', { action: 'locks', key: '42', name: 'Kevin', locks: ['volume', 'skip', 'nope'] });
  assert.deepEqual(r.data.locks, ['volume', 'skip']);
  assert.deepEqual((await call(other, '/api/session')).data.locks, ['volume', 'skip']);
  assert.equal((await call(other, '/api/control', 'POST', { action: 'volume', value: 10 })).status, 403);
  assert.equal((await call(other, '/api/control', 'POST', { action: 'jump', value: 'x' })).status, 403);
  assert.equal((await call(other, '/api/control', 'POST', { action: 'filter', value: 'none' })).status, 200);
  assert.equal((await call(owner, '/api/control', 'POST', { action: 'volume', value: 50 })).status, 200);
  const { people } = (await call(owner, '/api/ctl/people')).data;
  assert.ok(people.some((v) => v.key === '42' && v.locks.includes('volume')));
  assert.equal((await call(owner, '/api/ctl/action', 'POST', { action: 'locks', key: OWNER, locks: ['volume'] })).status, 400);
  r = await call(owner, '/api/ctl/action', 'POST', { action: 'locks', key: '42', locks: [] });
  assert.deepEqual(r.data.locks, []);
  assert.equal((await call(other, '/api/control', 'POST', { action: 'volume', value: 10 })).status, 200);
});

test('guests are locked by their name', async () => {
  const guest = createToken({ userId: 'guest', guildId: 'test-guild', userName: '', guest: true, epoch: 0 });
  await call(owner, '/api/ctl/action', 'POST', { action: 'locks', key: 'g:lisa', name: 'Lisa', locks: ['play'] });
  const res = await fetch(`${API}/api/queue`, { method: 'POST', headers: { Authorization: `Bearer ${guest}`, 'X-Msik-Name': 'Lisa', 'Content-Type': 'application/json' }, body: JSON.stringify({ query: 'x' }) });
  assert.equal(res.status, 403);
  await call(owner, '/api/ctl/action', 'POST', { action: 'locks', key: 'g:lisa', locks: [] });
});
