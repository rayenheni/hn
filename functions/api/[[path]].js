// Cloudflare Pages Function. Administrative requests require a verified Access JWT.
const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });
const decode = value => Uint8Array.from(atob(value.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));

async function authorized(request, env) {
  if (!env.ACCESS_TEAM_DOMAIN || !env.ACCESS_AUD) return false;
  const token = request.headers.get('Cf-Access-Jwt-Assertion');
  if (!token) return false;
  try {
    const [header, payload, signature, extra] = token.split('.');
    if (!header || !payload || !signature || extra) return false;
    const h = JSON.parse(new TextDecoder().decode(decode(header)));
    const p = JSON.parse(new TextDecoder().decode(decode(payload)));
    const issuer = `https://${env.ACCESS_TEAM_DOMAIN}`;
    if (h.alg !== 'RS256' || p.iss !== issuer || !Array.isArray(p.aud) || !p.aud.includes(env.ACCESS_AUD) || !p.exp || p.exp <= Date.now() / 1000 || (p.nbf && p.nbf > Date.now() / 1000)) return false;
    const response = await fetch(`${issuer}/cdn-cgi/access/certs`);
    if (!response.ok) return false;
    const keys = (await response.json()).keys;
    const jwk = keys.find(key => key.kid === h.kid && key.kty === 'RSA');
    if (!jwk) return false;
    const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
    return crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, decode(signature), new TextEncoder().encode(`${header}.${payload}`));
  } catch { return false; }
}

export async function onRequest({ request, env, params }) {
  const path = (params.path || []).join('/');
  const method = request.method;
  if (!env.DB) return json({ error: 'Database not configured' }, 503);
  // Reject cross-origin writes, including form submissions from third-party sites.
  if (!['GET', 'HEAD'].includes(method) && request.headers.get('Origin') !== new URL(request.url).origin) return json({ error: 'Invalid origin' }, 403);
  try {
    if (path === 'content' && method === 'GET') {
      const row = await env.DB.prepare('SELECT data FROM content WHERE id = 1').first();
      if (!row) return json(null);
      const content = JSON.parse(row.data);
      content.articles = content.articles.filter(article => article.status !== 'draft');
      return json(content);
    }
    if (path === 'messages' && method === 'POST') {
      if (!request.headers.get('content-type')?.includes('application/json')) return json({ error: 'Invalid content type' }, 415);
      const raw = await request.text();
      if (raw.length > 12000) return json({ error: 'Message too large' }, 413);
      const input = JSON.parse(raw);
      for (const [key, max] of [['name', 200], ['email', 254], ['phone', 100], ['domain', 200], ['message', 8000]]) {
        if (typeof input[key] !== 'string' || input[key].length > max || (key !== 'phone' && !input[key].trim())) return json({ error: 'Invalid message' }, 400);
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) return json({ error: 'Invalid email' }, 400);
      const item = { id: crypto.randomUUID(), name: input.name, email: input.email, phone: input.phone, domain: input.domain, message: input.message, createdAt: new Date().toISOString(), read: false };
      await env.DB.prepare('INSERT INTO messages (id, data, created_at) VALUES (?, ?, ?)').bind(item.id, JSON.stringify(item), item.createdAt).run();
      return json({ ok: true }, 201);
    }
    if (!path.startsWith('admin/')) return json({ error: 'Not found' }, 404);
    if (!await authorized(request, env)) return json({ error: 'Unauthorized' }, 401);
    if (path === 'admin/session' && method === 'GET') return json({ ok: true });
    if (path === 'admin/content' && method === 'GET') {
      const row = await env.DB.prepare('SELECT data FROM content WHERE id = 1').first();
      return json(row ? JSON.parse(row.data) : null);
    }
    if (path === 'admin/content' && method === 'PUT') {
      const raw = await request.text();
      if (raw.length > 2000000) return json({ error: 'Content too large' }, 413);
      const data = JSON.parse(raw);
      if (!data || typeof data.site !== 'object' || !['articles', 'services', 'faqs', 'steps', 'values', 'timeline'].every(k => Array.isArray(data[k]))) return json({ error: 'Invalid content' }, 400);
      await env.DB.prepare('INSERT INTO content (id, data) VALUES (1, ?) ON CONFLICT(id) DO UPDATE SET data = excluded.data').bind(JSON.stringify(data)).run();
      return json({ ok: true });
    }
    if (path === 'admin/messages' && method === 'GET') {
      const rows = await env.DB.prepare('SELECT data FROM messages ORDER BY created_at DESC').all();
      return json(rows.results.map(row => JSON.parse(row.data)));
    }
    const match = path.match(/^admin\/messages\/([\w-]+)$/);
    if (match && method === 'DELETE') { await env.DB.prepare('DELETE FROM messages WHERE id = ?').bind(match[1]).run(); return json({ ok: true }); }
    if (match && method === 'PATCH') {
      const input = await request.json();
      if (typeof input.read !== 'boolean') return json({ error: 'Invalid request' }, 400);
      const row = await env.DB.prepare('SELECT data FROM messages WHERE id = ?').bind(match[1]).first();
      if (!row) return json({ error: 'Not found' }, 404);
      const item = JSON.parse(row.data); item.read = input.read;
      await env.DB.prepare('UPDATE messages SET data = ? WHERE id = ?').bind(JSON.stringify(item), match[1]).run();
      return json({ ok: true });
    }
    return json({ error: 'Not found' }, 404);
  } catch (error) { console.error('API failure', error); return json({ error: 'Request failed' }, 500); }
}
