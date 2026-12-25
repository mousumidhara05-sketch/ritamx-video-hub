export async function onRequestGet({ env }) {
  const { results } = await env.DB.prepare('SELECT id, title, youtube_id, created_at FROM videos ORDER BY created_at DESC').all();
  return Response.json(results || [], { headers: { 'Cache-Control': 'no-store' } });
}
export async function onRequestPost({ request, env }) {
  const password = request.headers.get('x-admin-password') || '';
  if (!env.ADMIN_PASSWORD || password !== env.ADMIN_PASSWORD) return Response.json({ error: 'Incorrect admin password' }, { status: 401 });
  let data; try { data = await request.json(); } catch { return Response.json({ error: 'Invalid JSON' }, { status: 400 }); }
  if (data.action === 'check') return Response.json({ ok: true });
  const title = String(data.title || '').trim().slice(0, 120);
  const youtubeId = String(data.youtube_id || '').trim();
  if (!title || !/^[A-Za-z0-9_-]{6,20}$/.test(youtubeId)) return Response.json({ error: 'Enter a valid title and YouTube video ID' }, { status: 400 });
  const result = await env.DB.prepare('INSERT INTO videos (title, youtube_id, created_at) VALUES (?, ?, ?)').bind(title, youtubeId, new Date().toISOString()).run();
  return Response.json({ ok: true, id: result.meta.last_row_id });
}
