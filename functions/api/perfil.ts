// Links personalizados por @usuario (10-dic-2026, pedido del usuario en el chat: «que sea tipo armatuagente.cl/?@alvarovillenap…
// incluso "Hola Nombre"»). GET /api/perfil?u=<usuario>&k=<clave> → { nombre, rubro, empresa? } o 404 {}.
//
// Privacidad (obligatorio):
//   - Los datos viven en functions/_data/perfiles.json, que va DENTRO del bundle de esta Function (Pages no lo sirve como
//     estático) y está en el .gitignore (el repo es público). Lo genera ~/.claude/embudo-villelab/perfiles-links.mjs.
//   - El archivo está indexado por sha256("usuario~clave"): no trae los @ en claro ni las claves; quien vea el bundle no saca
//     links válidos. Solo primer nombre, rubro y empresa: nada de correos, teléfonos ni notas.
//   - Sin clave, con clave errada o con un @ que no está: la MISMA respuesta (404 {}), así no se puede saber quién está en la base.
//   - Nada se lista: solo se responde a la pareja exacta usuario + clave. Límite de intentos fallidos por IP (best effort).
// Si falta perfiles.json, el deploy de Functions falla: correr `node ~/.claude/embudo-villelab/perfiles-links.mjs build` antes.
import datos from '../_data/perfiles.json';

type Ctx = { request: Request };

interface Perfil {
  nombre: string;
  rubro: string;
  empresa?: string;
}

const PERFILES = (datos as unknown as { perfiles: Record<string, Perfil> }).perfiles ?? {};

const USUARIO_OK = /^[a-z0-9._]{1,30}$/;
const CLAVE_OK = /^[a-z0-9]{5}$/;
const RUBROS = new Set(['generica', 'retail', 'servicios', 'educacion', 'salud', 'tech']);

// Intentos fallidos por IP dentro del mismo isolate (best effort, igual que evento.ts).
const VENTANA_MS = 10 * 60 * 1000;
const MAX_FALLOS = 30;
const fallos = new Map<string, { n: number; desde: number }>();

function responder(cuerpo: unknown, estado: number): Response {
  return new Response(JSON.stringify(cuerpo), {
    status: estado,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      // Caché corta y solo en el navegador de la persona (nunca en un CDN compartido).
      'cache-control': 'private, max-age=300',
      'x-robots-tag': 'noindex, nofollow',
      'x-content-type-options': 'nosniff',
    },
  });
}

async function sha256(texto: string): Promise<string> {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto));
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

const corto = (v: unknown, max: number) =>
  String(v ?? '')
    .replace(/[\u0000-\u001f\u007f<>{}[\]"`\\]/g, '')
    .trim()
    .slice(0, max);

export const onRequestGet = async ({ request }: Ctx): Promise<Response> => {
  const url = new URL(request.url);
  const u = (url.searchParams.get('u') ?? '').trim().replace(/^@/, '').toLowerCase();
  const k = (url.searchParams.get('k') ?? '').trim().toLowerCase();
  const ip = request.headers.get('cf-connecting-ip') ?? 'sin-ip';

  const ahora = Date.now();
  const f = fallos.get(ip);
  if (f && ahora - f.desde < VENTANA_MS && f.n >= MAX_FALLOS) return responder({}, 429);

  const p = USUARIO_OK.test(u) && CLAVE_OK.test(k) ? PERFILES[await sha256(`${u}~${k}`)] : undefined;
  if (!p) {
    if (!f || ahora - f.desde >= VENTANA_MS) fallos.set(ip, { n: 1, desde: ahora });
    else f.n++;
    if (fallos.size > 5000) fallos.clear();
    return responder({}, 404);
  }

  const nombre = corto(p.nombre, 20);
  const rubro = RUBROS.has(p.rubro) ? p.rubro : 'generica';
  const empresa = corto(p.empresa, 28);
  return responder({ nombre, rubro, ...(empresa ? { empresa } : {}) }, 200);
};
