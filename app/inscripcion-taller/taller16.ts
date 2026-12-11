// Taller en vivo «Paso 0: arma tu agente» del miércoles 16-dic-2026, 17:00 de Chile, 45 min, por YouTube Live, sin costo.
// Página de inscripción nueva (borrador 5-dic-2026, pedido de Álvaro por WhatsApp a las 19:45; textos:
// ~/.claude/marca-alvaro/planes/landing-taller-16dic.md). Registra el MISMO producto que /live («live-16dic»), así que cuenta
// como inscrito al live en Fidelidapp, en el aviso de Slack «Nuevo registro en live-16dic» y en el script del funnel.

/** Enlace «agregar a Google Calendar»: 16-dic-2026 de 17:00 a 17:45 en America/Santiago (Google aplica el huso con `ctz`). */
export const CALENDARIO_TALLER = `https://calendar.google.com/calendar/render?${new URLSearchParams({
  action: 'TEMPLATE',
  text: 'Taller en vivo · Paso 0: arma tu agente (Álvaro Villena IA)',
  dates: '20261216T170000/20261216T174500',
  ctz: 'America/Santiago',
  details:
    'Por YouTube Live, sin costo. Antes del taller te escribo a tu correo con el link. Llega desde tu computador, con Claude instalado y la mente abierta para probar algo nuevo.',
  location: 'YouTube Live',
}).toString()}`;

/** Deja un WhatsApp chileno en formato +569XXXXXXXX cuando se puede; si no, sus dígitos (con + si lo traía). '' si no sirve. */
export function normalizarWhatsapp(entrada: string): string {
  const crudo = entrada.trim();
  if (!crudo) return '';
  const digitos = crudo.replace(/\D/g, '');
  if (digitos.length < 8 || digitos.length > 15) return '';
  if (/^9\d{8}$/.test(digitos)) return `+56${digitos}`;
  if (/^56\d{9}$/.test(digitos)) return `+${digitos}`;
  return crudo.startsWith('+') ? `+${digitos}` : digitos;
}

// Pixel art de la página (v2, 5-dic-2026, pedido de Álvaro por WhatsApp a las 20:21: «más pixel art, más diagramas tipo
// infografía»). PNG a tamaño nativo en public/taller16/, generados con el motor de los cómics (avatar de Álvaro + robot asistente):
// ~/Dev/alvaro-reels/out/trabajos/landing-taller-16dic/src/pixel-landing.mjs. Se muestran a 1×, 1,5× o 2× CSS con
// image-rendering: pixelated (en un celular de densidad 2 quedan a 2×, 3× o 4×: siempre píxeles enteros, nítidos).
export const PIXEL = {
  antes: [112, 80],
  despues: [112, 80],
  gracias: [200, 104],
  hero: [236, 156],
  'ico-agente': [52, 44],
  'ico-alvaro': [36, 30],
  'ico-app': [36, 36],
  'ico-asistente': [48, 38],
  'ico-cansado': [36, 30],
  'ico-carpeta': [36, 36],
  'ico-celular': [36, 36],
  'ico-chat': [36, 36],
  'ico-compu': [48, 38],
  'ico-contexto': [36, 36],
  'ico-curso': [36, 36],
  'ico-equipo': [36, 36],
  'ico-grafico': [36, 36],
  'ico-herramientas': [36, 36],
  'ico-idea': [36, 36],
  'ico-listo': [36, 36],
  'ico-mapa': [36, 36],
  'ico-mensajes': [36, 36],
  'ico-pregunta': [36, 36],
  'ico-pyme': [36, 36],
  'ico-reglas': [36, 36],
  'ico-reloj': [36, 36],
  'ico-repetir': [36, 36],
  'ico-robot': [40, 46],
  'ico-sincodigo': [36, 36],
  'ico-tarea': [36, 36],
  'ico-visto': [36, 36],
} as const satisfies Record<string, readonly [number, number]>;

export type NombrePixel = keyof typeof PIXEL;
