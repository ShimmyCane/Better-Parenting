// js/family.js and BPApp.merge against a stand-in database (no network). Run: node tests/sync.test.js
'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ROOT = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

const reply = (status, body) => ({ status, ok: status < 300, text: async () => (typeof body === 'string' ? body : JSON.stringify(body)),
  json: async () => JSON.parse(typeof body === 'string' ? body : JSON.stringify(body)) });
const good = { access_token: 'new', refresh_token: 'r2', expires_in: 3600 };
const SESSION = { access_token: 'old', refresh_token: 'r1', expires_at: 0, email: 'a@example.test' };

// A page with family.js loaded. With app: true, js/app.js is loaded too (on do-nothing elements), for the real merge.
function page(fetch, opts = {}) {
  const store = Object.assign({ 'bp.session': JSON.stringify(SESSION) }, opts.store);
  const el = () => { const e = { dataset: {}, style: {}, classList: { toggle() {} }, children: [], value: '',
    appendChild() {}, setAttribute() {}, addEventListener() {}, querySelector: () => el(), querySelectorAll: () => [] }; return e; };
  const ctx = { console, setTimeout, clearTimeout, AbortController, fetch,
    localStorage: { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } },
    document: { getElementById: el, createElement: el, createTextNode: el, querySelector: el, querySelectorAll: () => [], addEventListener() {}, body: el() },
    addEventListener() {} };
  ctx.window = ctx;
  vm.createContext(ctx);
  if (opts.app) ['data/core.js', 'js/app.js'].forEach((f) => vm.runInContext(read(f), ctx, { filename: f }));
  vm.runInContext(read('js/family.js'), ctx, { filename: 'family.js' });
  ctx.store = store;
  return ctx;
}
const isToken = (u) => u.includes('/auth/v1/token');

const tests = {
  async 'a cleared practice record stays cleared and is removed from the database'() {
    const calls = [];
    const old = { id: 'p1', scenario_id: 's', rating: 2, reflection: '', practiced_at: '2026-01-01T00:00:00+00:00' };
    const mark = { id: 'cleared-1', scenario_id: '__cleared__', rating: 1, reflection: '', practiced_at: '2026-06-01T00:00:00+00:00' };
    let served = false;
    const c = page(async (u, o) => {
      calls.push([o.method, u, o.body]);
      if (o.method === 'GET' && u.includes('bp_practice') && !served) { served = true; return reply(200, [mark, old]); }
      return reply(200, []);
    }, { app: true, store: { 'bp.session': JSON.stringify({ ...SESSION, expires_at: Date.now() + 1e7 }),
      'bp.practice': JSON.stringify([{ id: 'p0', sid: 's', rating: 1, text: '', at: '2026-02-01T00:00:00Z' }]) } });
    await c.Family.sync();
    assert.strictEqual(c.BPApp.data().practice.length, 0);
    assert.ok(calls.some(([m, u]) => m === 'DELETE' && u.includes('practiced_at=lte.')));
    assert.ok(!calls.some(([m, u, b]) => m === 'POST' && u.includes('bp_practice') && /"id":"p[01]"/.test(b)));
  },
  async 'a failed refresh keeps the sign-in unless the token is rejected'() {
    for (const [status, body] of [[500, { msg: 'boom' }], [502, '<html>bad gateway</html>'], [429, { msg: 'slow down' }], [200, '<html>wifi login</html>'], [0, null]]) {
      const c = page(async (u) => { if (!isToken(u)) return reply(401, {}); if (!status) throw new TypeError('offline'); return reply(status, body); });
      c.BPApp = { setStatus() {}, data: () => ({ own: [], practice: [] }), merge() {} };
      await assert.rejects(c.Family.sync());
      assert.strictEqual(c.Family.signedIn(), true, 'signed out on ' + status);
      assert.strictEqual(JSON.parse(c.store['bp.session']).refresh_token, 'r1');
    }
  },
  async 'a rejected refresh token signs out'() {
    for (const status of [400, 401]) {
      const c = page(async (u) => (isToken(u) ? reply(status, { error_description: 'Invalid Refresh Token' }) : reply(401, {})));
      c.BPApp = { setStatus() {} };
      await assert.rejects(c.Family.sync(), /expired/);
      assert.strictEqual(c.Family.signedIn(), false);
    }
  },
  async 'two 401s at once use one refresh'() {
    let refreshes = 0;
    const c = page(async (u, o) => {
      if (isToken(u)) { refreshes++; await new Promise((r) => setTimeout(r, 10)); return refreshes === 1 ? reply(200, good) : reply(400, {}); }
      return o.headers.Authorization === 'Bearer new' ? reply(201, '') : reply(401, {});
    });
    await Promise.all([c.Family.pushNotes([{ id: 'a' }]), c.Family.pushPractice([{ id: 'b' }])]);
    assert.strictEqual(refreshes, 1);
    assert.strictEqual(c.Family.signedIn(), true);
  },
  async 'a token already refreshed by another tab is used, not refreshed again'() {
    let refreshes = 0;
    const c = page(async (u, o) => {
      if (isToken(u)) { refreshes++; return reply(400, {}); }
      return o.headers.Authorization === 'Bearer new' ? reply(201, '') : reply(401, {});
    });
    c.store['bp.session'] = JSON.stringify(Object.assign({}, SESSION, { access_token: 'new', refresh_token: 'r2' }));
    await c.Family.pushNotes([{ id: 'a' }]);
    assert.strictEqual(refreshes, 0);
    assert.strictEqual(c.Family.signedIn(), true);
  },
  async 'pulls page past the 1000-row limit'() {
    const rows = Array.from({ length: 2300 }, (_, i) => ({ id: 'p' + i, scenario_id: 's', rating: 2, reflection: '', practiced_at: '2026-01-01T00:00:00+00:00' }));
    let merged;
    const c = page(async (u, o) => {
      if (o.method !== 'GET') return reply(201, '');
      const q = new URL(u).searchParams;
      const all = u.includes('bp_practice') ? rows : [];
      const from = +q.get('offset') || 0;
      return reply(200, all.slice(from, from + Math.min(+q.get('limit'), 1000)));
    });
    c.BPApp = { setStatus() {}, merge: (o, p) => { merged = p; }, data: () => ({ own: [], practice: [] }) };
    await c.Family.sync();
    assert.strictEqual(merged.length, 2300);
  },
  async 'own scenarios: the newer copy wins, and a delete does not come back'() {
    const sc = (id, updated, extra) => Object.assign({ id, own: true, t: id, s: '', b: ['K'], topic: 'feel', now: [], skills: [], updated }, extra);
    const local = [
      sc('gone-here', '2026-03-02T00:00:00.000Z', { deleted: true }),
      sc('gone-there', '2026-03-01T00:00:00.000Z'),
      sc('edited-here', '2026-03-02T00:00:00.000Z', { t: 'local edit' }),
      sc('same', '2026-03-01T00:00:00.000Z'),
      sc('local-only', '2026-03-01T00:00:00.000Z'),
    ];
    const remote = [
      ['gone-here', '2026-03-01T00:00:00+00:00', false],
      ['gone-there', '2026-03-02T00:00:00+00:00', true],
      ['edited-here', '2026-03-01T00:00:00+00:00', false],
      ['same', '2026-03-01T00:00:00+00:00', false],
    ].map(([id, at, deleted]) => ({ id, deleted, updated_at: at, data: sc(id, at, { deleted }) }));
    const sent = [];
    const c = page(async (u, o) => {
      if (o.method === 'POST') { if (u.includes('bp_scenarios')) sent.push(...JSON.parse(o.body)); return reply(201, ''); }
      return reply(200, u.includes('bp_scenarios') && !+new URL(u).searchParams.get('offset') ? remote : []);
    }, { app: true, store: { 'bp.own': JSON.stringify(local) } });
    await c.Family.sync();
    const own = Object.fromEntries(c.BPApp.data().own.map((o) => [o.id, o]));
    assert.strictEqual(own['gone-here'].deleted, true);
    assert.strictEqual(own['gone-there'].deleted, true);
    assert.strictEqual(own['edited-here'].t, 'local edit');
    assert.deepStrictEqual(sent.map((r) => r.id).sort(), ['edited-here', 'gone-here', 'local-only'], 'only newer or new rows are sent');
    assert.strictEqual(sent.find((r) => r.id === 'gone-here').deleted, true);
  },
};

(async () => {
  let bad = 0;
  for (const [name, fn] of Object.entries(tests)) {
    try { await fn(); console.log('ok   ' + name); } catch (e) { bad++; console.log('FAIL ' + name + ': ' + e.message.split('\n')[0]); }
  }
  process.exit(bad ? 1 : 0);
})();
