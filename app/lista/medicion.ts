// Medición de /lista con EXP-24 (19-nov-2026). Mismo canal de siempre: Slack vía /api/evento (tipo «paso», 🧭) + GA4 directo
// a G-8KYM943L8X. Todo lleva la versión y viaja con la etiqueta «[EXP-24 A|B]» en Slack.
//
//   - Carga  → «lista · v=A · src=X»                 + GA4 lista_click  { src, v }
//   - Toque  → «lista · v=B · botón 2 · src=X»       + GA4 lista_boton  { src, v, boton }   (sendBeacon, sin esperar)
//              (la barra fija inferior de B es «botón fijo»)
//   - Scroll → «lista · v=B · scroll 50 % · src=X»   + GA4 lista_scroll { src, v, pct }     (25/50/75 una vez; todas las versiones
//              desde el 22-nov, antes solo el largo)
//   - Tiempo → «lista · v=26A · tiempo 10 s · src=X» + GA4 lista_tiempo { src, v, s }      (10 y 30 s con la pestaña visible, una
//              vez cada uno, todas las versiones; 22-nov-2026: en las cortas es la señal de visita interesada)
//   - FAQ    → «lista · v=B · faq 2 «¿…?» · src=X»  + GA4 lista_faq    { src, v, pregunta } (cada pregunta, la 1.ª vez)
//   - Correo → «lista · v=A · correo abierto|enviado · src=X» + GA4 lista_correo_abierto|enviado { src, v, lugar }
//              (el registro mismo además sale como «🎯 Nuevo registro en lista-taller» por lib/productos/leads.ts)
// EXP-25 encendido (interruptor EXP25_SOBRE en sorteo.ts): los mismos textos con v=25A | v=25B («lista · v=25B · botón 1 · src=X»)
// y la etiqueta «[EXP-25 A|B]» en Slack; GA4 recibe v=25A|25B. Solo en 25B: «lista · v=25B · hoja · src=X» (+ GA4 lista_hoja) al tocar
// el link a /esqueleto de la pantalla de gracias del correo. El registro por correo queda con version:25a|25b.
// EXP-26 encendido (interruptor EXP26_SOBRE en sorteo.ts): los mismos textos con v=26A | v=26B («lista · v=26B · botón 1 · src=X»)
// y la etiqueta «[EXP-26 A|B]» en Slack; GA4 recibe v=26A|26B. El botón de la pantalla nueva (26B) se mide como «botón 1», igual que
// el de la pantalla de hoy: la comparación es botón 1 contra botón 1. El registro por correo queda con version:26a|26b.
//   - Compra → «lista · v=26A · compra preventa|normal · src=X» + GA4 lista_compra { src, v, modo } (modo apertura, apertura.ts)
// Pruebas: ?src=qa…, ?qa o navigator.webdriver no mandan nada (ni Slack ni GA4). En localhost eventos.ts no manda a Slack.
// Lector: ~/.claude/embudo-villelab/lista-boton.mjs (lee el formato viejo «lista · src=» y el nuevo, por versión y botón).

import { eventosActivos, registrarEvento, sid } from '@/lib/productos/eventos';
import { srcLista } from '@/lib/productos/taller';
import { asignarVersionMedida, EXP25_SOBRE, EXP26_SOBRE, type VersionMedida } from './sorteo';

const MEDICION_GA4 = 'G-8KYM943L8X';
// Misma clave que usa lib/productos/eventos.ts para el hilo de Slack de la visita.
const CLAVE_HILO = 'vl_hilo';

type VentanaGtag = typeof window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  google_tag_manager?: Record<string, unknown>;
};

export interface VisitaLista {
  src: string;
  prueba: boolean;
  /** A|B de EXP-24, o 25A|25B con EXP-25 encendido (ver sorteo.ts). */
  v: VersionMedida;
  /** ¿Ve la cola (el largo)? Apagado EXP-25: v === 'B'. Encendido: si la ganadora de EXP-24 fue B. */
  larga: boolean;
}

let visita: VisitaLista | null = null;

/** src, si es prueba y versión de esta carga. Solo en el cliente, después de montar. */
export function visitaLista(): VisitaLista {
  if (visita) return visita;
  let src = 'directo';
  let prueba = false;
  try {
    const q = new URLSearchParams(window.location.search);
    src = srcLista(q.get('src'));
    prueba = Boolean((navigator as Navigator & { webdriver?: boolean }).webdriver) || /^qa/i.test(q.get('src') ?? '') || q.has('qa');
  } catch {
    /* src directo, no prueba */
  }
  visita = { src, prueba, ...asignarVersionMedida() };
  return visita;
}

function conGtag(): VentanaGtag {
  const w = window as VentanaGtag;
  w.dataLayer = w.dataLayer ?? [];
  w.gtag =
    w.gtag ??
    function gtag() {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments);
    };
  return w;
}

/** GA4 apenas el contenedor tenga la medición cargada (máx. 15 s esperando); nunca lanza. */
function ga4(evento: string, params: Record<string, unknown>) {
  try {
    const w = conGtag();
    const enviar = () => w.gtag!('event', evento, { ...params, send_to: MEDICION_GA4 });
    if (w.google_tag_manager?.[MEDICION_GA4]) return enviar();
    let n = 0;
    const sondeo = setInterval(() => {
      n += 1;
      if (w.google_tag_manager?.[MEDICION_GA4]) {
        clearInterval(sondeo);
        enviar();
      } else if (n > 150) clearInterval(sondeo);
    }, 100);
  } catch {
    /* sin GA4 la página sigue */
  }
}

// Etiqueta de Slack: «[EXP-24 A|B]», con EXP-25 encendido «[EXP-25 A|B]», con EXP-26 encendido «[EXP-26 A|B]»
// (functions/api/evento.ts solo acepta A|B|C|C2 como variante y dos dígitos como exp).
function etiqueta(v: VersionMedida): { exp: string; variante: string } {
  if (EXP26_SOBRE) return { exp: '26', variante: v.replace('26', '') };
  return EXP25_SOBRE ? { exp: '25', variante: v.replace('25', '') } : { exp: '24', variante: v };
}

function slack(detalle: string, v: VersionMedida) {
  try {
    registrarEvento('paso', { detalle, ...etiqueta(v) });
  } catch {
    /* sin Slack la página sigue */
  }
}

let cargaMedida = false;

export function medirCarga() {
  const { src, prueba, v } = visitaLista();
  if (prueba || cargaMedida) return;
  cargaMedida = true;
  slack(`lista · v=${v} · src=${src}`, v);
  ga4('lista_click', { src, v });
}

export function medirScroll(pct: 25 | 50 | 75) {
  const { src, prueba, v } = visitaLista();
  if (prueba) return;
  slack(`lista · v=${v} · scroll ${pct} % · src=${src}`, v);
  ga4('lista_scroll', { src, v, pct });
}

/** Segundos con la pestaña visible (10 y 30). «lista · v=26A · tiempo 10 s · src=X». */
export function medirTiempo(s: 10 | 30) {
  const { src, prueba, v } = visitaLista();
  if (prueba) return;
  slack(`lista · v=${v} · tiempo ${s} s · src=${src}`, v);
  ga4('lista_tiempo', { src, v, s });
}

export function medirPregunta(n: number, pregunta: string) {
  const { src, prueba, v } = visitaLista();
  if (prueba) return;
  slack(`lista · v=${v} · faq ${n} «${pregunta}» · src=${src}`, v);
  ga4('lista_faq', { src, v, pregunta: n });
}

/** Segundo camino (19-nov-2026, Álvaro): abrió el bloque «avísame por correo» o lo envió. Nunca lleva el correo. */
export function medirCorreo(paso: 'abierto' | 'enviado', lugar: 1 | 2) {
  const { src, prueba, v } = visitaLista();
  if (prueba) return;
  slack(`lista · v=${v} · correo ${paso} · src=${src}`, v);
  ga4(paso === 'abierto' ? 'lista_correo_abierto' : 'lista_correo_enviado', { src, v, lugar });
}

/** Aviso a Slack en el mismo toque (sendBeacon o fetch keepalive), sin esperar la cola: la página puede irse enseguida. */
function avisoInmediato(detalle: string, v: VersionMedida) {
  if (!eventosActivos()) return;
  let hilo: string | undefined;
  try {
    hilo = sessionStorage.getItem(CLAVE_HILO) ?? undefined;
  } catch {
    /* sin almacenamiento: va como mensaje propio */
  }
  const cuerpo = JSON.stringify({ tipo: 'paso', sid: sid(), hilo, ruta: location.pathname, ...etiqueta(v), detalle });
  let enviado = false;
  try {
    enviado = Boolean(navigator.sendBeacon?.('/api/evento', new Blob([cuerpo], { type: 'text/plain' })));
  } catch {
    /* cae al fetch */
  }
  if (!enviado) {
    try {
      void fetch('/api/evento', { method: 'POST', headers: { 'content-type': 'text/plain' }, body: cuerpo, keepalive: true }).catch(
        () => {},
      );
    } catch {
      /* se pierde este aviso y listo */
    }
  }
}

/**
 * Toque de un botón al grupo. Sale en el mismo toque con sendBeacon (o fetch keepalive) y sin preventDefault: la
 * navegación al grupo no espera a nada. No pasa por la cola de eventos (que espera la respuesta de la carga).
 */
export function medirToque(boton: 1 | 2 | 3 | 'fijo') {
  const { src, prueba, v } = visitaLista();
  if (prueba) return;
  avisoInmediato(`lista · v=${v} · botón ${boton} · src=${src}`, v);
  try {
    conGtag().gtag!('event', 'lista_boton', { src, v, boton, send_to: MEDICION_GA4, transport_type: 'beacon' });
  } catch {
    /* sin GA4 igual navega */
  }
}

/**
 * Modo apertura (25-nov-2026, app/lista/apertura.ts): toque del botón de compra de Hotmart. Sale en el mismo toque, sin esperar.
 * «lista · v=26A · compra preventa · src=X» + GA4 lista_compra { src, v, modo }. No cuenta como «botón N» (eso es el grupo).
 */
export function medirCompra(modo: 'preventa' | 'normal') {
  const { src, prueba, v } = visitaLista();
  if (prueba) return;
  avisoInmediato(`lista · v=${v} · compra ${modo} · src=${src}`, v);
  try {
    conGtag().gtag!('event', 'lista_compra', { src, v, modo, send_to: MEDICION_GA4, transport_type: 'beacon' });
  } catch {
    /* sin GA4 igual navega */
  }
}

/** EXP-25 B: tocó el link a la hoja (/esqueleto) en la pantalla de gracias del correo. «lista · v=25B · hoja · src=X». */
export function medirHoja() {
  const { src, prueba, v } = visitaLista();
  if (prueba) return;
  avisoInmediato(`lista · v=${v} · hoja · src=${src}`, v);
  try {
    conGtag().gtag!('event', 'lista_hoja', { src, v, send_to: MEDICION_GA4, transport_type: 'beacon' });
  } catch {
    /* sin GA4 igual navega */
  }
}

// ─── Calificación y grupo después del correo (23-nov-2026, sí de Álvaro por WhatsApp 16:17) ───
// Después de enviar nombre y correo (el registro ya quedó): 3 preguntas de un toque y luego el botón al grupo.
//   - Calificación → «lista · v=A · calificación completa|parcial|saltada · negocio=X · tarea=Y · freno=Z · src=S»
//                    + GA4 lista_calificacion { src, v, estado, negocio, tarea, freno }
//     (sale en el hilo de la visita, el mismo del «🎯 Nuevo registro en lista-taller»: así queda unida al correo)
//   - Grupo        → «lista · v=A · grupo tras correo · src=S» + GA4 lista_grupo_correo { src, v }
//   - Copiar link  → «lista · v=A · copiar link · src=S»       + GA4 lista_copiar_link { src, v }
// No cuentan como «botón N»: los toques de EXP-26 (botón 1 contra botón 1) quedan igual.

export type Respuestas = { negocio?: string; tarea?: string; freno?: string };

export function medirCalificacion(estado: 'completa' | 'parcial' | 'saltada', r: Respuestas) {
  const { src, prueba, v } = visitaLista();
  if (prueba) return;
  const partes = (['negocio', 'tarea', 'freno'] as const).filter((k) => r[k]).map((k) => `${k}=${r[k]}`);
  slack(`lista · v=${v} · calificación ${estado}${partes.map((p) => ` · ${p}`).join('')} · src=${src}`, v);
  ga4('lista_calificacion', { src, v, estado, negocio: r.negocio ?? '', tarea: r.tarea ?? '', freno: r.freno ?? '' });
}

/** Toque al grupo o al botón de copiar el link, en el paso final después del correo. Sale en el mismo toque. */
export function medirGrupoCorreo(accion: 'grupo' | 'copiar') {
  const { src, prueba, v } = visitaLista();
  if (prueba) return;
  avisoInmediato(`lista · v=${v} · ${accion === 'grupo' ? 'grupo tras correo' : 'copiar link'} · src=${src}`, v);
  try {
    conGtag().gtag!('event', accion === 'grupo' ? 'lista_grupo_correo' : 'lista_copiar_link', {
      src,
      v,
      send_to: MEDICION_GA4,
      transport_type: 'beacon',
    });
  } catch {
    /* sin GA4 igual navega */
  }
}
