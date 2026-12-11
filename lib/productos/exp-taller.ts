// EXP-TALLER (10-dic-2026) · A/B 50/50 de la inscripción al Taller en vivo del 16-dic. Pedido del usuario en el chat, 10-dic:
// «hacer un AB testing y ver cuál le va mejor, la gamificada o la tradicional». BORRADOR LOCAL: el deploy lo hace el coordinador.
//
//   A = tradicional: /armatuagente y /inscripcion-taller (app/inscripcion-taller). Es donde llegan armatuagente.cl y los anuncios.
//   B = gamificada:  /inscripcion-taller-juego (app/inscripcion-taller-juego).
//
// Mecánica (la de lib/productos/experimento.ts, con tres diferencias porque B es otra URL y no otro hero):
//   - Quien entra a A queda asignado al azar 50/50 y la letra se guarda en localStorage `vl_exp_taller` (misma variante si vuelve).
//     Si sale B, un script en línea lo pasa a /inscripcion-taller-juego ANTES de pintar, con TODA la query (utm_*, fbclid, src,
//     @usuario~clave, tema) y el #ancla, y esconde la página mientras tanto (fondo de la marca, sin parpadeo blanco).
//   - Quien entra directo a /inscripcion-taller-juego queda como B (y si no tenía letra, se le guarda B).
//   - ?v=A / ?v=B fuerzan la variante sin guardarla. ?qa no cuenta: no reparte, no guarda y no marca la visita (sin «[EXP-TALLER X]»).
//   - Bots y navegadores automatizados (navigator.webdriver, crawlers, vistas previas de WhatsApp/Meta): ni reparto ni marca; ven A.
//     Con ?v=B igual se van a B (para el QA con Chrome headless), pero sin marca.
//   - La marca es el atributo data-exptaller="A|B" en <html>: lib/productos/eventos.ts lo manda en cada evento y
//     functions/api/evento.ts lo pone al inicio del mensaje de Slack («[EXP-TALLER A] 👀 Nueva visita…», «[EXP-TALLER B] 🎯 Nuevo
//     registro…»). Cada registro lleva además el detalle `exp: taller-ab-A|B` (etiqueta `exp:taller-ab-a|b` en Fidelidapp).
//   - Al redirigir: window.__vlReparto = true (Rastreo, el píxel de Meta y GTM no cuentan la página A que se está yendo),
//     window.__ijSaltar = true (la intro LOADING de A no se marca como vista, así B la muestra) y el referrer original queda en
//     sessionStorage `vl_ref_reparto` para que la visita de B diga «desde Instagram» y no «desde el mismo sitio».
// Regla de decisión y cómo leerlo: ~/.claude/marca-alvaro/planes/ab-landing-taller-2026-12-10.md
// Lectura: ~/.claude/embudo-villelab/visitas-tiempo.py <desde> [hasta] (sección «A/B TALLER»).

import { crearExperimento, type Variante } from './experimento';

export const CLAVE_EXP_TALLER = 'vl_exp_taller';
export const RUTA_TALLER_B = '/inscripcion-taller-juego';
/** sessionStorage: referrer con que se llegó a A antes de pasar a B. */
export const CLAVE_REF_REPARTO = 'vl_ref_reparto';

/** id 'TALLER' → atributo data-exptaller (HTML no distingue mayúsculas) y «[EXP-TALLER X]» en Slack. */
export const EXP_TALLER = crearExperimento('TALLER', CLAVE_EXP_TALLER, { A: 'A', B: 'B' }, 'AB');

/** Valor del detalle `exp` del registro: «taller-ab-A» / «taller-ab-B». */
export const detalleExpTaller = (v: 'A' | 'B') => `taller-ab-${v}`;

const ATRIBUTO = 'data-exptaller';
// Lo mismo que functions/api/evento.ts (dispositivo → bot) más las vistas previas de redes y mensajería.
const BOT = 'bot|crawl|spider|slurp|preview|lighthouse|headless|pagespeed|facebookexternalhit|facebookcatalog|meta-externalagent|whatsapp|telegram|skype|slack|discord|linkedin|twitter|pinterest|pingdom|uptime';
const RUTAS_A = /^\/(armatuagente|inscripcion-taller)\/?$/;

// ---------------------------------------------------------------------------------------------------------------------------
// Scripts en línea (export estático: no hay servidor que elija). Van al principio del <main> de cada página, antes de la intro.
// Mantener en paralelo con repartir()/marcarB() de abajo, que cubren la llegada navegando dentro del sitio (ahí el script no corre).
// ---------------------------------------------------------------------------------------------------------------------------

/** Página A (/armatuagente, /inscripcion-taller): reparte y, si sale B, redirige antes de pintar. */
export const SCRIPT_REPARTO_TALLER = `(function(){try{var w=window,d=document,L=location,q=new URLSearchParams(L.search),K='${CLAVE_EXP_TALLER}';
if((q.get('tema')||'').toLowerCase().replace(/\\/+$/,'')==='taller')return;
var bot=!!navigator.webdriver||/${BOT}/i.test(navigator.userAgent||''),qa=q.has('qa');
var f=(q.get('v')||'').toUpperCase(),v='A';
if(f==='A'||f==='B'){v=f}else if(!bot){var s=null;try{s=localStorage.getItem(K)}catch(e){}
if(s==='A'||s==='B'){v=s}else if(!qa){var r=Math.random()<0.5?'A':'B';try{localStorage.setItem(K,r);if(localStorage.getItem(K)===r)v=r}catch(e){}}}
if(!bot&&!qa)d.documentElement.setAttribute('${ATRIBUTO}',v);
if(v!=='B')return;
w.__vlReparto=true;w.__ijSaltar=true;
var st=d.createElement('style');st.textContent='html{background:#070B18!important}body{visibility:hidden!important}';d.head.appendChild(st);
try{sessionStorage.setItem('${CLAVE_REF_REPARTO}',d.referrer||'')}catch(e){}
L.replace('${RUTA_TALLER_B}'+L.search+L.hash);}catch(e){}})();`;

/** Página B (/inscripcion-taller-juego): marca la visita como B y, si no tenía letra, le guarda B. */
export const SCRIPT_MARCA_TALLER_B = `(function(){try{var q=new URLSearchParams(location.search),K='${CLAVE_EXP_TALLER}';
if(navigator.webdriver||/${BOT}/i.test(navigator.userAgent||'')||q.has('qa'))return;
document.documentElement.setAttribute('${ATRIBUTO}','B');
try{var s=localStorage.getItem(K);if(s!=='A'&&s!=='B')localStorage.setItem(K,'B')}catch(e){}}catch(e){}})();`;

// ---------------------------------------------------------------------------------------------------------------------------
// Lo mismo desde React (components de las dos páginas). Nunca lanza.
// ---------------------------------------------------------------------------------------------------------------------------

type Ventana = Window & { __vlReparto?: boolean; __ijSaltar?: boolean };

function esBotOQa(): { bot: boolean; qa: boolean } {
  const bot = Boolean((navigator as Navigator & { webdriver?: boolean }).webdriver) || new RegExp(BOT, 'i').test(navigator.userAgent || '');
  return { bot, qa: new URLSearchParams(location.search).has('qa') };
}

/**
 * Página A. Si el script en línea ya corrió, no hace nada (ya marcó o ya está redirigiendo). Si se llegó navegando dentro del
 * sitio (el script no corre), reparte igual y, si sale B, pasa a /inscripcion-taller-juego con la query y el ancla.
 */
export function repartirTaller(): void {
  try {
    const w = window as Ventana;
    if (w.__vlReparto || !RUTAS_A.test(location.pathname)) return;
    const q = new URLSearchParams(location.search);
    if ((q.get('tema') || '').toLowerCase().replace(/\/+$/, '') === 'taller') return;
    const { bot, qa } = esBotOQa();
    const html = document.documentElement;
    let v: Variante = 'A';
    const forzada = (q.get('v') || '').toUpperCase();
    const marcada = html.getAttribute(ATRIBUTO);
    if (forzada === 'A' || forzada === 'B') v = forzada;
    else if (marcada === 'A' || marcada === 'B') v = marcada;
    else if (!bot) {
      let s: string | null = null;
      try {
        s = localStorage.getItem(CLAVE_EXP_TALLER);
      } catch {
        /* sin almacenamiento: A */
      }
      if (s === 'A' || s === 'B') v = s;
      else if (!qa) {
        const r: Variante = Math.random() < 0.5 ? 'A' : 'B';
        try {
          localStorage.setItem(CLAVE_EXP_TALLER, r);
          if (localStorage.getItem(CLAVE_EXP_TALLER) === r) v = r;
        } catch {
          /* sin almacenamiento: A */
        }
      }
    }
    if (!bot && !qa) {
      html.setAttribute(ATRIBUTO, v);
      if (v === 'A') EXP_TALLER.avisar('A');
    }
    if (v !== 'B') return;
    w.__vlReparto = true;
    try {
      sessionStorage.setItem(CLAVE_REF_REPARTO, document.referrer || '');
    } catch {
      /* sin almacenamiento */
    }
    location.replace(RUTA_TALLER_B + location.search + location.hash);
  } catch {
    /* nunca rompe la página */
  }
}

/** Página B: marca B (si el script en línea no corrió) y avisa al dataLayer. */
export function marcarTallerB(): void {
  try {
    const { bot, qa } = esBotOQa();
    if (bot || qa) return;
    document.documentElement.setAttribute(ATRIBUTO, 'B');
    try {
      const s = localStorage.getItem(CLAVE_EXP_TALLER);
      if (s !== 'A' && s !== 'B') localStorage.setItem(CLAVE_EXP_TALLER, 'B');
    } catch {
      /* sin almacenamiento */
    }
    EXP_TALLER.avisar('B');
  } catch {
    /* nunca rompe la página */
  }
}

/** ¿La página actual se está yendo a B? (Rastreo, píxel). */
export function redirigiendoAB(): boolean {
  return typeof window !== 'undefined' && Boolean((window as Ventana).__vlReparto);
}

/**
 * Referrer real de la visita: si se llegó a B por el reparto, el que traía A (guardado antes de redirigir); si no, el del
 * documento. Se lee una vez y se borra. Solo se usa cuando el referrer actual es la página A de este mismo sitio.
 */
export function referrerVisita(): string {
  const actual = typeof document !== 'undefined' ? document.referrer : '';
  try {
    const guardado = sessionStorage.getItem(CLAVE_REF_REPARTO);
    if (guardado === null) return actual;
    sessionStorage.removeItem(CLAVE_REF_REPARTO);
    if (!location.pathname.startsWith(RUTA_TALLER_B)) return actual;
    // Sin referrer (política estricta) o con la página A de este sitio como referrer: vino del reparto.
    if (!actual) return guardado;
    const u = new URL(actual);
    return u.host === location.host && RUTAS_A.test(u.pathname) ? guardado : actual;
  } catch {
    return actual;
  }
}
