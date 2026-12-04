// Conversación de /armatuagente (1-dic-2026, Álvaro: «sería con un haiku monitoreando como lo hacemos», sin API).
// Mismo camino que /api/chat: Slack (#revenue-villelab) es el almacenamiento y el Haiku del Mac responde en el hilo
// (~/.claude/embudo-villelab/arma.mjs, dentro de responder-rapido.mjs). Metadata propia (villelab_arma*) para que el
// chat del sitio no responda estos hilos.
//   POST {k,sid,t?,texto,ruta}      → {ok,t,ts}
//   GET ?t=&k=&desde=               → {ok,respuestas:[{ts,...payload}]}
interface Env {
  SLACK_BOT_TOKEN?: string;
  SLACK_CANAL_PRODUCTOS?: string;
}
type Ctx = { request: Request; env: Env };
type Payload = Record<string, unknown>;
type MsgSlack = { ts: string; metadata?: { event_type?: string; event_payload?: Payload } };

const CANAL_POR_DEFECTO = 'C0AMNEGL8BX';
const ORIGEN_OK = /^https:\/\/((www\.)?villelab\.com|[a-z0-9-]+\.villelabs\.pages\.dev)$/;
const TS_OK = /^\d{10}\.\d{6}$/;
const K_OK = /^[a-z0-9]{16,40}$/i;
const SID_OK = /^[a-z0-9-]{8,40}$/i;
const MAX_VISITAS = 25;
const conteo = new Map<string, number>();

const limpio = (v: unknown, max: number): string =>
  String(v ?? '')
    .replace(/[<>]/g, '')
    .replace(/&/g, 'y')
    .replace(/@(channel|here|everyone)/gi, '$1')
    .replace(/[\r\t]+/g, ' ')
    .trim()
    .slice(0, max);

const json = (cuerpo: unknown, estado = 200): Response =>
  new Response(JSON.stringify(cuerpo), {
    status: estado,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });

async function publicar(env: Env, cuerpo: Payload) {
  const r = await fetch('https://slack.com/api/chat.postMessage', {
    method: 'POST',
    headers: { authorization: `Bearer ${env.SLACK_BOT_TOKEN}`, 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ unfurl_links: false, unfurl_media: false, ...cuerpo }),
  });
  return (await r.json()) as { ok: boolean; ts?: string };
}

/** Mensajes del hilo, solo si es una conversación de aquí y la clave coincide. */
async function hilo(env: Env, canal: string, t: string, k: string): Promise<MsgSlack[] | null | 'slack'> {
  const u = new URL('https://slack.com/api/conversations.replies');
  u.searchParams.set('channel', canal);
  u.searchParams.set('ts', t);
  u.searchParams.set('limit', '200');
  u.searchParams.set('include_all_metadata', 'true');
  const r = await fetch(u, { headers: { authorization: `Bearer ${env.SLACK_BOT_TOKEN}` } });
  if (r.status === 429) return 'slack';
  const j = (await r.json()) as { ok: boolean; messages?: MsgSlack[]; error?: string };
  if (!j.ok) return j.error === 'thread_not_found' ? null : 'slack';
  const m = j.messages ?? [];
  return m[0]?.metadata?.event_type === 'villelab_arma' && m[0].metadata.event_payload?.k === k ? m : null;
}

export const onRequestGet = async ({ request, env }: Ctx): Promise<Response> => {
  if (!env.SLACK_BOT_TOKEN) return json({ ok: false }, 503);
  const q = new URL(request.url).searchParams;
  const t = q.get('t') ?? '';
  const k = q.get('k') ?? '';
  const desde = q.get('desde') ?? '';
  if (!TS_OK.test(t) || !K_OK.test(k) || (desde && !TS_OK.test(desde))) return json({ ok: false }, 400);
  const m = await hilo(env, env.SLACK_CANAL_PRODUCTOS || CANAL_POR_DEFECTO, t, k);
  if (m === 'slack') return json({ ok: false, error: 'slack' }, 503);
  if (!m) return json({ ok: false }, 404);
  return json({
    ok: true,
    respuestas: m
      .filter((x) => x.metadata?.event_type === 'villelab_arma_resp' && (!desde || Number(x.ts) > Number(desde)))
      .map((x) => ({ ts: x.ts, ...x.metadata?.event_payload })),
  });
};

export const onRequestPost = async ({ request, env }: Ctx): Promise<Response> => {
  if (!ORIGEN_OK.test(request.headers.get('origin') ?? '')) return json({ ok: false }, 403);
  if (!env.SLACK_BOT_TOKEN) return json({ ok: false }, 503);
  const crudo = await request.text();
  if (crudo.length > 12_000) return json({ ok: false }, 413);
  let d: Payload;
  try {
    d = JSON.parse(crudo) as Payload;
  } catch {
    return json({ ok: false }, 400);
  }
  const sid = String(d.sid ?? '');
  const k = String(d.k ?? '');
  const texto = limpio(d.texto, 1500);
  if (!SID_OK.test(sid) || !K_OK.test(k) || !texto) return json({ ok: false }, 400);
  const ua = request.headers.get('user-agent') ?? '';
  if (/bot|crawl|spider|slurp|preview|lighthouse/i.test(ua)) return json({ ok: false, omitido: 'bot' });
  const ip = request.headers.get('cf-connecting-ip') ?? sid;
  const n = (conteo.get(ip) ?? 0) + 1;
  if (conteo.size > 5000) conteo.clear();
  conteo.set(ip, n);
  if (n > 120) return json({ ok: false, error: 'limite' }, 429);

  const canal = env.SLACK_CANAL_PRODUCTOS || CANAL_POR_DEFECTO;
  let t = TS_OK.test(String(d.t ?? '')) ? String(d.t) : '';
  if (t) {
    const m = await hilo(env, canal, t, k);
    if (m === 'slack') return json({ ok: false, error: 'slack' }, 503);
    if (!m) return json({ ok: false, error: 'hilo' }, 404);
    if (m.filter((x) => x.metadata?.event_type === 'villelab_arma_visita').length >= MAX_VISITAS)
      return json({ ok: false, error: 'limite' }, 429);
  } else {
    const src = limpio(d.src, 40).replace(/\n/g, ' ');
    const disp = /iphone|android|mobile/i.test(ua) ? 'celular' : 'computador';
    const raiz = await publicar(env, {
      channel: canal,
      text: `🧩 *armatuagente* · ${disp}${src ? ` · ${src}` : ''} — responde el asistente en el hilo`,
      metadata: { event_type: 'villelab_arma', event_payload: { k, sid } },
    });
    if (!raiz.ok || !raiz.ts) return json({ ok: false, error: 'slack' }, 502);
    t = raiz.ts;
  }
  const r = await publicar(env, {
    channel: canal,
    thread_ts: t,
    text: `🗣 ${texto}`,
    metadata: { event_type: 'villelab_arma_visita', event_payload: { texto } },
  });
  if (!r.ok) return json({ ok: false, error: 'slack' }, 502);
  return json({ ok: true, t, ts: r.ts });
};
