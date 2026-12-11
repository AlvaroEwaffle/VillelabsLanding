// Textos de /arma-tu-agente/empresas (Taller Enterprise «Arma tu agente», borrador 9-dic-2026, sin desplegar).
// ESTE ES EL ARCHIVO PARA EDITAR: variantes por rubro, banners de resultados y datos de autoridad. La página (Landing.tsx) solo
// los dibuja.
//
// Personalización por rubro (Landing.tsx → elegirVariante):
//   1. ?rubro=<id o alias>                         → manda siempre (ej. ?rubro=retail, ?rubro=clinica).
//   2. si no viene, busca un alias dentro de ?src=, utm_campaign, utm_content, utm_term y utm_source
//      (ej. ?src=li-retail-dic o utm_campaign=cto-saas → retail / tech).
//   3. si nada calza → «generica».
//   ?empresa=<nombre> agrega «con el equipo de <nombre>» bajo el título (se limpia y se corta a 28 caracteres; React lo escapa).
// Cada variante cambia: subtítulo, el bullet 2 del hero, los 3 «esto es para ti» y el ORDEN de los banners (el 1.º es el que
// va después del hero). Para agregar un rubro: copia un bloque de VARIANTES, cambia id/alias/textos y listo.
//
// Reglas de contenido (pedido del 9-dic): lenguaje llano, tuteo chileno, vende el resultado, nunca «gratis» (sin costo), sin
// precio, sin testimonios inventados. Banners: SOLO resultados reales y autorizados, con su fuente al lado. Nunca ACHS ni
// Rubbermix. Kimberly-Clark: solo «experiencia corporativa / programas de transformación», sin detalles internos.

import type { NombrePixel } from '../../inscripcion-taller/taller16';

export type IdRubro = 'generica' | 'retail' | 'servicios' | 'educacion' | 'salud' | 'tech';
export type IdBanner = 'lavado' | 'propuestas' | 'buffalo' | 'capsula' | 'respuesta14';

export interface Item {
  n: NombrePixel;
  t: string;
}

export interface Variante {
  id: IdRubro;
  /** Palabras que, dentro de ?rubro=, ?src= o utm_*, activan esta variante (sin tildes, en minúscula). */
  alias: string[];
  subtitulo: string;
  /** Reemplaza el bullet 2 del hero. */
  bullet: Item;
  paraTi: [Item, Item, Item];
  /** Orden de los 3 banners entre secciones. */
  banners: [IdBanner, IdBanner, IdBanner];
}

// ---------- Hero: bullets fijos (el 2.º lo pone la variante) ----------
export const BULLET_1: Item = { n: 'ico-agente', t: 'Sales con un agente orquestador funcionando' };
export const BULLET_3: Item = { n: 'ico-reloj', t: 'Un mes de seguimiento para que llegue a la operación' };

// ---------- Variantes por rubro ----------
export const VARIANTES: Record<IdRubro, Variante> = {
  generica: {
    id: 'generica',
    alias: [],
    subtitulo: 'Cada equipo prueba IA por su lado. En un día lo juntamos en un agente que coordina todas las áreas.',
    bullet: { n: 'ico-visto', t: 'Lo repetitivo de cada área sale solo; tu equipo decide' },
    paraTi: [
      { n: 'ico-equipo', t: 'Tus equipos prueban IA cada uno por su lado, sin orquestación' },
      { n: 'ico-tarea', t: 'Tienes pilotos de IA que no pasan a producción' },
      { n: 'ico-carpeta', t: 'Lo que aprende un área no llega a las demás' },
    ],
    banners: ['lavado', 'propuestas', 'buffalo'],
  },
  retail: {
    id: 'retail',
    alias: ['retail', 'consumo', 'consumo-masivo', 'cpg', 'comercio', 'tiendas', 'supermercado'],
    subtitulo: 'Ventas, trade y operación prueban IA por separado. En un día lo juntamos en un agente que coordina todo.',
    bullet: { n: 'ico-grafico', t: 'Reportes y seguimientos de venta que se arman solos' },
    paraTi: [
      { n: 'ico-equipo', t: 'Ventas, trade y operación usan IA, pero nadie la coordina' },
      { n: 'ico-repetir', t: 'Tus equipos arman a mano los mismos reportes cada semana' },
      { n: 'ico-tarea', t: 'Tus pilotos de IA no llegan a la operación diaria' },
    ],
    banners: ['lavado', 'buffalo', 'propuestas'],
  },
  servicios: {
    id: 'servicios',
    alias: ['servicios', 'consultoria', 'consultora', 'legal', 'abogados', 'contable', 'auditoria', 'profesionales', 'agencia'],
    subtitulo: 'Cada persona usa la IA con su propio prompt. En un día lo juntamos en un agente con tus reglas y tu formato.',
    bullet: { n: 'ico-mensajes', t: 'Propuestas e informes en minutos, con tu formato' },
    paraTi: [
      { n: 'ico-reglas', t: 'Cada consultor usa la IA a su manera y la calidad varía' },
      { n: 'ico-reloj', t: 'Las propuestas se comen las horas de tus mejores personas' },
      { n: 'ico-carpeta', t: 'Lo que sabe tu empresa vive en la cabeza de unos pocos' },
    ],
    banners: ['propuestas', 'lavado', 'buffalo'],
  },
  educacion: {
    id: 'educacion',
    alias: ['educacion', 'capacitacion', 'universidad', 'instituto', 'edtech', 'formacion', 'otec', 'elearning'],
    subtitulo: 'Docentes y equipos prueban IA por su lado. En un día lo juntamos en un agente que produce con tu estándar.',
    bullet: { n: 'ico-listo', t: 'Material de cursos con tu estándar, sin partir de cero' },
    paraTi: [
      { n: 'ico-app', t: 'Producir un curso depende de proveedores caros y lentos' },
      { n: 'ico-equipo', t: 'Cada docente o diseñador usa la IA a su manera' },
      { n: 'ico-tarea', t: 'Probaron herramientas de IA y ninguna quedó en el proceso' },
    ],
    banners: ['capsula', 'buffalo', 'propuestas'],
  },
  salud: {
    id: 'salud',
    alias: ['salud', 'clinica', 'clinicas', 'centro-medico', 'health', 'dental', 'laboratorio'],
    subtitulo: 'Clínica y administración prueban IA por separado. En un día lo juntamos en un agente con reglas claras.',
    bullet: { n: 'ico-chat', t: 'Agenda y dudas frecuentes, resueltas con reglas claras' },
    paraTi: [
      { n: 'ico-chat', t: 'Tu equipo responde a mano las mismas preguntas todos los días' },
      { n: 'ico-reglas', t: 'Necesitas reglas claras de qué hace la IA y qué no' },
      { n: 'ico-tarea', t: 'Los pilotos de IA no salen del área que los probó' },
    ],
    banners: ['lavado', 'respuesta14', 'propuestas'],
  },
  tech: {
    id: 'tech',
    alias: ['tech', 'tecnologia', 'saas', 'software', 'startup', 'fintech'],
    subtitulo: 'Cada equipo usa su copiloto y su stack. En un día los juntamos en un orquestador con reglas compartidas.',
    bullet: { n: 'ico-herramientas', t: 'Skills, reglas y herramientas compartidas entre equipos' },
    paraTi: [
      { n: 'ico-herramientas', t: 'Cada equipo tiene su copiloto, sus prompts y su stack' },
      { n: 'ico-reglas', t: 'No hay un estándar de qué puede ejecutar un agente solo' },
      { n: 'ico-tarea', t: 'Los pilotos de IA no pasan de la demo a producción' },
    ],
    banners: ['propuestas', 'respuesta14', 'buffalo'],
  },
};

// ---------- «Esto no es para ti» (igual en todas las variantes) ----------
export const NO_PARA_TI: Item[] = [
  { n: 'ico-idea', t: 'Buscas una charla inspiradora: aquí tu equipo trabaja y sale con algo funcionando' },
  { n: 'ico-reloj', t: 'Tu equipo no puede hacer el trabajo previo ni dedicar el día' },
  { n: 'ico-visto', t: 'Quieres que la IA decida sola: aquí el agente prepara y tu equipo decide' },
];

// ---------- Agenda del día (pedido del 9-dic; la agenda hora a hora completa la decide Álvaro) ----------
export const AGENDA: { h: string; n: NombrePixel; t: string; d: string }[] = [
  { h: '08:15', n: 'ico-equipo', t: 'Kick-off', d: 'con gerentes y líderes' },
  { h: '2 h', n: 'ico-tarea', t: 'Un taller por equipo', d: 'presenta su trabajo previo y armamos su esqueleto y su ontología' },
  { h: 'Cierre', n: 'ico-robot', t: 'Agente orquestador', d: 'coordinando las skills de cada área' },
];

// ---------- Banners de resultados (reales y autorizados; la fuente va en `pie`) ----------
export interface Banner {
  etiqueta: string;
  grande: string;
  frase: string;
  datos?: { v: string; t: string }[];
  pie: string;
  n: NombrePixel;
  enlace?: { href: string; texto: string };
}

export const BANNERS: Record<IdBanner, Banner> = {
  // Deck del Taller 16-dic (public/workshop/16-dic, L8): Fidelidapp versión gestionada, últimos 30 días al 3-dic. Decir «responde y
  // agenda», nunca «el asistente agendó 135 citas».
  lavado: {
    etiqueta: 'Resultado real · Fidelidapp',
    grande: '84 %',
    frase: 'de los chats los responde su asistente, sin que nadie escriba a mano',
    datos: [
      { v: '135', t: 'lavados agendados en un mes' },
      { v: '+1.400', t: 'mensajes atendidos' },
    ],
    pie: 'Un lavado de autos, cliente de Fidelidapp · el asistente responde y agenda · últimos 30 días',
    n: 'ico-chat',
  },
  // Deck del Taller 16-dic (L12): la historia de Álvaro en Ewaffle.
  propuestas: {
    etiqueta: 'Resultado real · Ewaffle',
    grande: '2 h → 20 min',
    frase: 'por propuesta comercial: escribí mi formato y mis precios una sola vez',
    pie: 'Ewaffle, mi agencia de capacitación digital',
    n: 'ico-mensajes',
  },
  // Deck del Taller 16-dic (L14, caso autorizado) y nota del blog «Ewaffle 6 años» (ejemplos en ewaffle.cl/catalogo).
  buffalo: {
    etiqueta: 'Caso real · Buffalo Waffles',
    grande: '1 esqueleto',
    frase: 'y de ahí salieron muchos productos: video de bienvenida, sus 4 pilares, un simulador y un role-play',
    pie: 'Buffalo Waffles, cliente de Ewaffle',
    n: 'ico-carpeta',
    enlace: { href: 'https://ewaffle.cl/catalogo', texto: 'Mira ejemplos en ewaffle.cl/catalogo' },
  },
  // Nota del blog «Ewaffle 6 años» (lib/blog-nota-ewaffle-6-anos.ts, publicada): cápsula de USD 400–800 → cerca del 1 %.
  capsula: {
    etiqueta: 'Resultado real · Ewaffle',
    grande: '~1 %',
    frase: 'de lo que nos costaba una cápsula de capacitación, que antes subcontratábamos por USD 400 a 800',
    pie: 'Ewaffle, 6 años · hoy la produce el agente con nuestro estándar',
    n: 'ico-app',
    enlace: { href: 'https://ewaffle.cl/catalogo', texto: 'Mira ejemplos en ewaffle.cl/catalogo' },
  },
  // Deck del Taller 16-dic (L19): el mismo lavado de autos, 30 días.
  respuesta14: {
    etiqueta: 'Resultado real · Fidelidapp',
    grande: '14 s',
    frase: 'en dar la primera respuesta, solo con lo que le enseñaron',
    datos: [{ v: '16 %', t: 'de las conversaciones pasó a una persona: lo importante se escala' }],
    pie: 'Un lavado de autos, cliente de Fidelidapp · últimos 30 días',
    n: 'ico-reloj',
  },
};

// ---------- Autoridad (fuentes: ~/.claude/marca-alvaro/Ontologia_Marca_Alvaro_Villena_IA.md §1b y su actualización del 7-dic,
// ~/Dev/Vilo/ONTOLOGIA.md, villelab.com/sobre-mi). Datos confirmados por Álvaro por WA el 10-dic-2026 14:08 (UdeC, OBS 2022–2023, PepsiCo 2024–2025, KC 2026). ----------
export const CORPORATIVO = {
  titulo: 'Programas de IA y transformación',
  empresas: ['PepsiCo (2024–2025)', 'Kimberly-Clark (2026)'],
  nota: 'Vía Toptal, la red del top 3 %',
};

export const FOUNDER: { a: string; nombre: string; t: string }[] = [
  { a: '2014', nombre: 'Innapel', t: 'biocombustibles' },
  { a: '2020', nombre: 'Ewaffle', t: 'capacitación digital' },
  { a: '2024', nombre: 'Fidelidapp', t: 'fidelización y WhatsApp' },
];

export const TITULOS: string[] = [
  'Ingeniero civil industrial, U. de Concepción',
  'Magíster en Ing. de Sistemas, U. de Concepción',
  'Master en Innovación y Emprendimiento, OBS Business School (Barcelona), 2022–2023',
];

// ---------- Enlaces ----------
/** Placeholder: la guía interactiva la está armando otro agente (9-dic). */
export const URL_GUIA = '/arma-tu-agente/empresas/guia/';
/** Agenda de Álvaro (memoria reference_alvaro_booking_link + reference_ewaffle_agendar_link: ?ref=<origen>). */
export const URL_AGENDA = 'https://ewaffle.cl/agendar/?ref=enterprise-landing';

// ---------- Elegir variante y limpiar ?empresa= ----------
const normalizar = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();

function buscarRubro(texto: string): IdRubro | null {
  const t = normalizar(texto);
  if (!t) return null;
  for (const v of Object.values(VARIANTES)) {
    if (v.id === t || v.alias.includes(t)) return v.id;
  }
  // alias como palabra dentro de src/utm (separadores - _ . espacio)
  const palabras = t.split(/[^a-z0-9]+/).filter(Boolean);
  const junto = palabras.join('-');
  for (const v of Object.values(VARIANTES)) {
    for (const a of [v.id, ...v.alias]) {
      if (v.id === 'generica') continue;
      if (a.includes('-') ? junto.includes(a) : palabras.includes(a)) return v.id;
    }
  }
  return null;
}

export function elegirVariante(q: URLSearchParams): Variante {
  const directo = buscarRubro(q.get('rubro') ?? '');
  if (directo) return VARIANTES[directo];
  for (const k of ['src', 'utm_campaign', 'utm_content', 'utm_term', 'utm_source']) {
    const r = buscarRubro((q.get(k) ?? '').slice(0, 80));
    if (r) return VARIANTES[r];
  }
  return VARIANTES.generica;
}

/** Largo máximo de ?empresa= en pantalla (más largo no cabe en el hero a 360 px). */
export const MAX_EMPRESA = 28;

/** Nombre de empresa seguro para mostrar: sin etiquetas ni caracteres de control, espacios colapsados, máximo MAX_EMPRESA caracteres. */
export function limpiarEmpresa(crudo: string | null): string {
  if (!crudo) return '';
  const limpio = crudo
    .replace(/<[^>]*>?/g, '')
    .replace(/[\u0000-\u001f\u007f<>{}[\]"`\\]/g, '')
    .replace(/https?:\/\/\S*/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (limpio.length < 2) return '';
  return limpio.length > MAX_EMPRESA ? `${limpio.slice(0, MAX_EMPRESA - 1).trim()}…` : limpio;
}
