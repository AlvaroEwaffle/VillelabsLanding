// Modo «apertura» de /lista (25-nov-2026): el jueves 26-nov a las 19:00 de Chile abren las inscripciones al taller en vivo del
// mié 2-dic 17:00. Desde esa hora la primera pantalla deja de invitar al grupo («lista de espera») y lleva el botón de compra de
// la preventa en Hotmart. Se puede desplegar antes: hasta la hora, la página se ve igual que hoy.
//
// Cómo se activa (lo decide el script en línea SCRIPT_APERTURA, antes de pintar, y deja data-apertura en <html>):
//   1) APERTURA_FORZADA ('preventa' | 'normal') manda sobre la fecha. null = por fecha (lo normal).
//   2) Por fecha, con el reloj del visitante: desde APERTURA_DESDE → 'preventa'; desde PREVENTA_HASTA → 'normal' (USD 37);
//      desde CIERRE_VENTAS → 'cerrado' (sin precio ni botón: «Las inscripciones de este taller cerraron», queda el formulario).
//   3) QA: ?apertura=preventa | normal | cerrado | no fuerza el modo en esa carga, sin guardar nada.
// Sin JS se ve la página de hoy (el modo apertura nace oculto).
//
// Textos y precios: ~/.claude/marca-alvaro/embudo-2dic/4-carrito/preventa-y-bono.md (versión SIN bono, [HORA] = 19:00) y
// hotmart-link.md (USD 19 preventa off=6iqgw92a · USD 37 desde el dom 29-nov 19:00 off=aggzufeu; extendida desde el sáb 28). Sin garantía ni impuestos en
// la página: Álvaro aún no los confirma. Sin contador, cupos ni precio tachado.
//
// Ojo: Hotmart no desactiva la oferta de USD 19 sola. El dom 29 a las 19:00 la página pasa sola al link de USD 37, pero la oferta
// 6iqgw92a hay que desactivarla a mano en Hotmart (hotmart-link.md).

export type ModoApertura = 'preventa' | 'normal' | 'cerrado';
export type ModoVenta = Exclude<ModoApertura, 'cerrado'>;

/** Constante simple para encender sin esperar la fecha. null = se activa por fecha. */
export const APERTURA_FORZADA: ModoApertura | null = null;

/** Jue 26-nov-2026 19:00 de Chile (UTC-3). */
export const APERTURA_DESDE = Date.parse('2026-11-26T19:00:00-03:00');
/** Dom 29-nov-2026 19:00 de Chile (UTC-3): cierra la preventa. Extendida desde el sáb 28 (usuario en el chat de Claude, 27-nov 14:05). */
export const PREVENTA_HASTA = Date.parse('2026-11-29T19:00:00-03:00');
/** Mié 2-dic-2026 17:00 de Chile: empieza el taller y se dejan de vender cupos. La hora final la decide Álvaro (bandeja). */
export const CIERRE_VENTAS = Date.parse('2026-12-02T17:00:00-03:00');

export const HOTMART_TALLER = {
  preventa: 'https://pay.hotmart.com/W108661224N?off=6iqgw92a',
  normal: 'https://pay.hotmart.com/W108661224N?off=aggzufeu',
} as const;

export const ATRIBUTO_APERTURA = 'data-apertura';

export const SCRIPT_APERTURA = `(function(){var m=${APERTURA_FORZADA ? `'${APERTURA_FORZADA}'` : "''"},d=Date.now();try{var q=(new URLSearchParams(location.search).get('apertura')||'').toLowerCase();if(q==='preventa'||q==='normal'||q==='cerrado'||q==='no')m=q}catch(e){}if(!m){m=d>=${CIERRE_VENTAS}?'cerrado':d>=${PREVENTA_HASTA}?'normal':d>=${APERTURA_DESDE}?'preventa':''}if(m&&m!=='no')document.documentElement.setAttribute('${ATRIBUTO_APERTURA}',m)})();`;

// En apertura se esconden la pantalla 1 de hoy, la de EXP-26 B y la cola (botones al grupo y textos de «el jueves 26 abro»).
// .ap-pre / .ap-nor / .ap-cer: lo que se ve en preventa, con precio normal y con las ventas cerradas. .ap-venta: precio y botón
// (preventa y normal, no en cerrado).
export const CSS_APERTURA = [
  '.ap{display:none}',
  'html[data-apertura] .ap{display:block}',
  'html[data-apertura] .pantalla-hoy,html[data-apertura] .p26-b,html[data-apertura] .cola-b{display:none!important}',
  'html:not([data-apertura="preventa"]) .ap-pre{display:none!important}',
  'html:not([data-apertura="normal"]) .ap-nor{display:none!important}',
  'html:not([data-apertura="cerrado"]) .ap-cer{display:none!important}',
  'html[data-apertura="cerrado"] .ap-venta{display:none!important}',
].join('');

/** Modo vigente en esta carga (lo puso el script en línea). null = aún no abre. Solo en el cliente. */
export function modoApertura(): ModoApertura | null {
  try {
    const m = document.documentElement.getAttribute(ATRIBUTO_APERTURA);
    return m === 'preventa' || m === 'normal' || m === 'cerrado' ? m : null;
  } catch {
    return null;
  }
}

/** Link de checkout del modo, con `src` de la visita (srcLista, «directo» si no trae) para leer la venta por origen en Hotmart. */
export function linkCompra(modo: ModoVenta, src: string): string {
  try {
    const url = new URL(HOTMART_TALLER[modo]);
    url.searchParams.set('src', src);
    return url.toString();
  } catch {
    return HOTMART_TALLER[modo];
  }
}
