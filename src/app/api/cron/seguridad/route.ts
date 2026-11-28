import { cronAuthorized } from '@/lib/security/secrets';
import { adminClient } from '@/lib/supabase/admin';
import { createSecurityBackup } from '@/lib/security/backup';
import { cleanupStagedUploads } from '@/lib/security/upload-tickets';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 300;

/** Notificaciones ya leídas se conservan este tiempo; las no leídas, siempre. */
const NOTIFICACIONES_RETENCION_DIAS = 90;

export async function GET(req: Request) {
  if (!cronAuthorized(req)) return new Response('Unauthorized',{status:401});
  const client = adminClient();
  const { error: metricCleanupError } = await client.rpc('purge_public_metrics');
  if (metricCleanupError) return Response.json({ error:'No se pudo aplicar la retención de métricas públicas.' },{status:500});
  const { error } = await client.rpc('security_cleanup');
  if (error) return Response.json({ error:'No se pudo ejecutar el mantenimiento de seguridad.' },{status:500});
  let backup: Awaited<ReturnType<typeof createSecurityBackup>>;
  try {
    await cleanupStagedUploads();
    backup = await createSecurityBackup();
    const { error: logError } = await client.from('security_events').insert({ event:'backup_verified',operation:`tables:${backup.tables};rows:${backup.rows};files:${backup.files}` });
    if (logError) throw new Error('No se pudo registrar la verificación.');
  } catch { return Response.json({error:'El respaldo de seguridad no se completó.'},{status:500}); }
  // Va después del respaldo: un fallo aquí nunca impide respaldar, y se reporta
  // en vez de ocultarse.
  const limite = new Date(Date.now() - NOTIFICACIONES_RETENCION_DIAS * 86_400_000).toISOString();
  const { error: notiError, count } = await client
    .from('notificaciones').delete({ count: 'exact' })
    .eq('leida', true).lt('created_at', limite);
  if (notiError) return Response.json({ error:'Respaldo completado; no se pudo depurar notificaciones leídas.', ...backup },{status:500});
  return Response.json({ ok:true, ...backup, notificacionesDepuradas: count ?? 0 });
}
