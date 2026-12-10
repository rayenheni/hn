import { test } from 'node:test';
import assert from 'node:assert/strict';
import { onRequest } from '../functions/api/[[path]].js';

function db() {
  const messages = new Map(); let content = null;
  return { prepare(sql) { let args = []; return { bind(...v) { args = v; return this; }, async first() { if (sql.startsWith('SELECT data FROM content')) return content && { data: content }; if (sql.startsWith('SELECT data FROM messages')) return messages.get(args[0]); }, async all() { return { results: [...messages.values()] }; }, async run() { if (sql.startsWith('INSERT INTO messages')) messages.set(args[0], { data: args[1] }); if (sql.startsWith('INSERT INTO content')) content = args[0]; if (sql.startsWith('DELETE FROM messages')) messages.delete(args[0]); } }; } };
}
const call = (database, path, method = 'GET', body, extra = {}) => onRequest({ request: new Request(`https://site.example/api/${path}`, { method, headers: { ...(method !== 'GET' ? { Origin: 'https://site.example', 'Content-Type': 'application/json' } : {}), ...extra }, ...(body !== undefined ? { body: JSON.stringify(body) } : {}) }), env: { DB: database }, params: { path: path.split('/') } });

test('public content is empty initially and admin APIs reject missing Access configuration', async () => {
  const database = db();
  assert.equal(await (await call(database, 'content')).json(), null);
  assert.equal((await call(database, 'admin/messages')).status, 401);
  assert.equal((await call(database, 'admin/content', 'PUT', {})).status, 401);
});

test('public messages are validated and stored; cross-origin writes are rejected', async () => {
  const database = db();
  const message = { name: 'Test', email: 'a@example.com', phone: '', domain: 'Contact', message: 'Bonjour' };
  assert.equal((await call(database, 'messages', 'POST', { ...message, email: 'bad' })).status, 400);
  assert.equal((await call(database, 'messages', 'POST', message, { Origin: 'https://evil.example' })).status, 403);
  assert.equal((await call(database, 'messages', 'POST', message)).status, 201);
  assert.equal((await call(database, 'messages')).status, 404);
});
