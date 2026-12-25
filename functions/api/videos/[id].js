export async function onRequestDelete({ request, env, params }) {
  const password = request.headers.get('x-admin-password') || '';
  if (!env.ADMIN_PASSWORD || password !== env.ADMIN_PASSWORD) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  const id = Number(params.id);
  if (!Number.isInteger(id) || id < 1) return Response.json({ error: 'Invalid ID' }, { status: 400 });
  await env.DB.prepare('DELETE FROM videos WHERE id = ?').bind(id).run();
  return Response.json({ ok: true });
}
