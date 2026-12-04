// Live del miércoles 16 de diciembre de 2026, 17:00 hora de Chile, por YouTube Live, sin costo (Funnel v1.1, peldaño «venta en el live»).
// Inscripción: villelab.com/live (link público: armatuagente.cl/live). 3-dic-2026, auditoría del Funnel v1.1 (sitio-2 y correo-3).
// Reglas: sin precio ni oferta (no están decididos), sin agenda detallada y sin testimonios.

export const LIVE = {
  /** Producto del registro: etiqueta «producto:live-16dic» en Fidelidapp y aviso «Nuevo registro en live-16dic» en Slack. */
  producto: 'live-16dic',
  url: 'https://armatuagente.cl/live',
  urlCorta: 'armatuagente.cl/live',
  /** Línea que se suma al mensaje de éxito de /taller y de la puerta de correo de /armatuagente (va seguida del link). */
  linea: 'El miércoles 16 de diciembre a las 17:00 lo armamos en vivo:',
} as const;

// Fin del live: 17:00 + 60 minutos, hora de Chile (en diciembre, UTC−3). Pasada esa hora la línea del live deja de mostrarse.
const FIN = Date.parse('2026-12-16T18:00:00-03:00');
export const liveVigente = (): boolean => Date.now() < FIN;

/** Enlace «agregar a Google Calendar»: 16-dic-2026 de 17:00 a 18:00 en America/Santiago (Google aplica el huso con `ctz`). */
export const CALENDARIO_LIVE = `https://calendar.google.com/calendar/render?${new URLSearchParams({
  action: 'TEMPLATE',
  text: 'Live: armo en vivo un agente IA de prospección (Álvaro Villena IA)',
  dates: '20261216T170000/20261216T180000',
  ctz: 'America/Santiago',
  details: 'Por YouTube Live, sin costo. El link llega a tu correo antes del live. Inscripción: https://armatuagente.cl/live',
  location: 'YouTube Live',
}).toString()}`;
