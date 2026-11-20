// EXP-24 /lista (19-nov-2026): sorteo 50/50 propio de /lista, A = solo la pantalla 1, B = pantalla 1 + la cola.
//
// No usa lib/productos/experimento.ts (compartido con /curso y /esqueleto): ese, si el almacenamiento falla, deja a todos
// en A (EXP-22 salió 4–0). Aquí:
//   - ?v=A|B fuerza la versión para QA y no se guarda.
//   - Si no, se lee la cookie `vl_exp24`; si no está, localStorage; si tampoco, se sortea 50/50 y se guarda en ambos.
//   - Si guardar falla, la versión sorteada se usa igual en esta carga (sorteo por carga, nunca «A por defecto»).
// El script en línea corre antes de que se pinte la cola: pone data-exp24 en <html> y el CSS de app/lista/page.tsx
// muestra la cola solo con data-exp24="B". Sin parpadeo: la cola nace oculta y en A nunca se muestra.

export type VersionLista = 'A' | 'B';

// ─── EXP-25 · «entrar al grupo entrega la hoja» (20-nov-2026, receta 2 de ~/.claude/marca-alvaro/recetas/2026-11-20.md) ───
// INTERRUPTOR. null = apagado: /lista queda idéntica a producción y EXP-24 sigue con su sorteo.
// Para encenderlo al corte de EXP-24, poner aquí la versión ganadora de EXP-24 ('A' = corta, 'B' = larga). Con eso:
//   - todos ven el largo ganador de EXP-24 (data-exp24 fijo, sin sorteo de EXP-24);
//   - se sortea EXP-25 50/50 (cookie `vl_exp25`): A = la ganadora tal cual · B = la misma con la promesa de la hoja
//     (recuadro azul, texto de los botones al grupo y link a /esqueleto en la pantalla de gracias del correo);
//   - la medición marca v=25A / v=25B y viaja a Slack como «[EXP-25 A|B]». ?v=A|B fuerza la versión de EXP-25 sin guardar.
export const EXP25_SOBRE: VersionLista | null = null;

/** Versión que se mide: la de EXP-24 (A|B) o, con EXP-25 encendido, 25A|25B. */
export type VersionMedida = VersionLista | '25A' | '25B';

export const CLAVE_EXP25 = 'vl_exp25';
export const ATRIBUTO_EXP25 = 'data-exp25';

export const CLAVE_EXP24 = 'vl_exp24';
export const ATRIBUTO_EXP24 = 'data-exp24';

// Mismo algoritmo que asignarVersion(), en ES5 para el <script> en línea.
export const SCRIPT_EXP24 = `(function(){var K='${CLAVE_EXP24}',v='',ok=/^[AB]$/;try{var q=(new URLSearchParams(location.search).get('v')||'').toUpperCase();if(ok.test(q))v=q}catch(e){}if(!v){var c='',l='';try{var m=document.cookie.match(/(?:^|; )${CLAVE_EXP24}=([AB])(?:;|$)/);if(m)c=m[1]}catch(e){}try{var s=localStorage.getItem(K);if(s&&ok.test(s))l=s}catch(e){}v=c||l||(Math.random()<0.5?'A':'B');if(!c){try{document.cookie=K+'='+v+'; path=/; max-age=2592000; samesite=lax'+(location.protocol==='https:'?'; secure':'')}catch(e){}}if(!l){try{localStorage.setItem(K,v)}catch(e){}}}document.documentElement.setAttribute('${ATRIBUTO_EXP24}',v)})();`;

// EXP-25 encendido: el mismo algoritmo con su propia clave, más data-exp24 fijo en la ganadora (la cola se muestra si ganó B).
export const SCRIPT_EXP25 = EXP25_SOBRE
  ? `(function(){document.documentElement.setAttribute('${ATRIBUTO_EXP24}','${EXP25_SOBRE}');var K='${CLAVE_EXP25}',v='',ok=/^[AB]$/;try{var q=(new URLSearchParams(location.search).get('v')||'').toUpperCase();if(ok.test(q))v=q}catch(e){}if(!v){var c='',l='';try{var m=document.cookie.match(/(?:^|; )${CLAVE_EXP25}=([AB])(?:;|$)/);if(m)c=m[1]}catch(e){}try{var s=localStorage.getItem(K);if(s&&ok.test(s))l=s}catch(e){}v=c||l||(Math.random()<0.5?'A':'B');if(!c){try{document.cookie=K+'='+v+'; path=/; max-age=2592000; samesite=lax'+(location.protocol==='https:'?'; secure':'')}catch(e){}}if(!l){try{localStorage.setItem(K,v)}catch(e){}}}document.documentElement.setAttribute('${ATRIBUTO_EXP25}',v)})();`
  : '';

/** El script en línea que corre antes de pintar: el de EXP-25 si está encendido, si no el de EXP-24 (producción). */
export const SCRIPT_SORTEO = EXP25_SOBRE ? SCRIPT_EXP25 : SCRIPT_EXP24;

const OK = /^[AB]$/;

/** Sorteo 50/50 con la clave y el atributo dados (mismo algoritmo que los scripts en línea). */
function sortear(clave: string, atributo: string): VersionLista {
  const html = document.documentElement;
  const actual = html.getAttribute(atributo);
  if (actual && OK.test(actual)) return actual as VersionLista;
  let v = '';
  try {
    const q = (new URLSearchParams(location.search).get('v') || '').toUpperCase();
    if (OK.test(q)) v = q;
  } catch {
    /* sin URL legible: se sortea */
  }
  if (!v) {
    let c = '';
    let l = '';
    try {
      c = document.cookie.match(new RegExp(`(?:^|; )${clave}=([AB])(?:;|$)`))?.[1] ?? '';
    } catch {
      /* sin cookies */
    }
    try {
      const s = localStorage.getItem(clave);
      if (s && OK.test(s)) l = s;
    } catch {
      /* sin localStorage */
    }
    v = c || l || (Math.random() < 0.5 ? 'A' : 'B');
    if (!c) {
      try {
        document.cookie = `${clave}=${v}; path=/; max-age=2592000; samesite=lax${location.protocol === 'https:' ? '; secure' : ''}`;
      } catch {
        /* se usa igual en esta carga */
      }
    }
    if (!l) {
      try {
        localStorage.setItem(clave, v);
      } catch {
        /* se usa igual en esta carga */
      }
    }
  }
  html.setAttribute(atributo, v);
  return v as VersionLista;
}

/**
 * Versión vigente de EXP-24. Normalmente ya la puso el script en línea; si se llegó navegando dentro del sitio (el script en
 * línea no corre en una navegación de React), se asigna aquí con el mismo algoritmo y se marca <html>.
 */
export function asignarVersion(): VersionLista {
  return sortear(CLAVE_EXP24, ATRIBUTO_EXP24);
}

/**
 * Versión que se mide en esta carga. Apagado EXP-25: la de EXP-24 (igual que producción). Encendido: el largo queda fijo en
 * la ganadora de EXP-24 y se sortea EXP-25 → 25A | 25B.
 */
export function asignarVersionMedida(): { v: VersionMedida; larga: boolean } {
  if (!EXP25_SOBRE) {
    const v = asignarVersion();
    return { v, larga: v === 'B' };
  }
  document.documentElement.setAttribute(ATRIBUTO_EXP24, EXP25_SOBRE);
  const v25 = sortear(CLAVE_EXP25, ATRIBUTO_EXP25);
  return { v: v25 === 'B' ? '25B' : '25A', larga: EXP25_SOBRE === 'B' };
}

/** ¿Esta carga ve la promesa de la hoja? (EXP-25 encendido y versión B). */
export function conHoja(v: VersionMedida): boolean {
  return v === '25B';
}
