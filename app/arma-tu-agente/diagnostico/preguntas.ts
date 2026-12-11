// Diagnóstico «Arma tu agente» (borrador 8-dic-2026, pedido de Álvaro por WhatsApp a las 10:52). Preguntas, puntajes y resultado.
//
// Sale de dos documentos de ~/.claude/marca-alvaro/planes/:
//   - funnel-2.0-programa-arma-tu-agente.md: el módulo 0 es Tecnología (el Paso 0, se regala) y después vienen Marketing, Ventas,
//     Operación (implementación y atención a clientes; en la hoja de Álvaro, «Customer Success») y Finanzas. El assessment dice por
//     cuál partir.
//   - sesion-arma-tu-agente-90min.md: el checklist de 19 ítems (aquí, 5 preguntas, una por grupo) y la matriz
//     dolor × frecuencia × facilidad (aquí, dolor × frecuencia por área; ver ELEGIR).
// Las áreas se nombran con los 5 nombres canónicos de la ontología (sección 2): Tecnología, Marketing, Ventas, Operación, Finanzas.

import type { NombrePixel } from '../../inscripcion-taller/taller16';

export type Area = 'marketing' | 'ventas' | 'operacion' | 'finanzas';
export type Bloque = 'negocio' | 'tecnologia' | Area;
/** Ícono pixel: un PNG de public/taller16/ o «plata» (billete dibujado en SVG, ver pixel.tsx). */
export type Icono = NombrePixel | 'plata';

export interface Pregunta {
  bloque: Bloque;
  /** dolor y frecuencia: solo en las áreas. */
  /** perfil: no suma puntaje (tipo de negocio, para la etiqueta del lead). */
  tipo: 'perfil' | 'preparacion' | 'dolor' | 'frecuencia';
  icono: Icono;
  texto: string;
  ayuda?: string;
  /** Alternativas en orden; el valor es el puntaje (preparación: 2/1/0; dolor y frecuencia: 1/2/3). */
  /** escribir: al elegirla aparece un campo para escribir (el «Otro» del tipo de negocio). */
  opciones: { t: string; v: number; escribir?: boolean }[];
  /** Solo preparación: el ítem del checklist que se marca ✅ (2) o queda como tarea (1 o 0). */
  item?: string;
  /**
   * Recomendaciones que gatilla cada alternativa (índice de la opción → ids de RECOMENDACIONES). Álvaro, chat 8-dic 21:48:
   * «Tu paso siguiente» pasa a ser una recomendación de 5 a 8 puntos sacados de SUS respuestas. Ver recomendaciones().
   */
  recomienda?: Record<number, string[]>;
}

export const BLOQUES: Record<Bloque, { nombre: string; icono: Icono; bajada: string }> = {
  negocio: {
    nombre: 'Tu negocio',
    icono: 'ico-pyme',
    bajada: 'Para hablarte en tu idioma',
  },
  tecnologia: {
    nombre: 'Tecnología',
    icono: 'ico-compu',
    bajada: 'Tu agente, tu carpeta y tus reglas',
  },
  marketing: {
    nombre: 'Marketing',
    icono: 'ico-mensajes',
    bajada: 'Redes, contenido y mensajes',
  },
  ventas: {
    nombre: 'Ventas',
    icono: 'ico-grafico',
    bajada: 'Prospección, cotizaciones y seguimiento',
  },
  operacion: {
    nombre: 'Operaciones',
    icono: 'ico-equipo',
    bajada: 'Implementación, entregas y soporte a clientes',
  },
  finanzas: {
    nombre: 'Finanzas',
    icono: 'plata',
    bajada: 'Facturas, cobros y caja',
  },
};

export const AREAS: Area[] = ['marketing', 'ventas', 'operacion', 'finanzas'];

const FRECUENCIA = [
  { t: 'Una vez al mes', v: 1 },
  { t: 'Cada semana', v: 2 },
  { t: 'Todos los días', v: 3 },
];

export const PREGUNTAS: Pregunta[] = [
  // ── Tu negocio (Álvaro, 8-dic): no suma puntaje; queda como etiqueta del lead ──
  {
    bloque: 'negocio',
    tipo: 'perfil',
    icono: 'ico-pyme',
    texto: '¿Qué tipo de negocio manejas?',
    opciones: [
      // Álvaro, 8-dic. Acortadas tras el QA visual del 8-dic (la pregunta 1 no cabía en 390×667); la idea es la misma.
      { t: 'Servicios profesionales (agencia, consultoría, legal, diseño…)', v: 0 },
      { t: 'Consulta o atención (salud, terapias, gimnasio…)', v: 0 },
      { t: 'Comercio o tienda (local o e‑commerce)', v: 0 },
      { t: 'Servicio digital (SaaS, app…)', v: 0 },
      { t: 'Educación o capacitación', v: 0 },
      { t: 'Otro (escríbelo)', v: 0, escribir: true },
    ],
  },
  // ── Tecnología: preparación (cuentas, herramientas, documentos, procesos escritos y quién revisa) ──
  {
    bloque: 'tecnologia',
    tipo: 'preparacion',
    icono: 'ico-app',
    // Álvaro, 8-dic: no tan Claude-céntrico: cualquier asistente de IA y dónde lo usa.
    texto: '¿Cómo usas hoy tu asistente de IA? (Claude, ChatGPT, Gemini…)',
    opciones: [
      { t: 'En el navegador, sin pagar', v: 0 },
      { t: 'En el navegador, pagando', v: 1 },
      { t: 'En la app, con plan pago', v: 1 },
      { t: 'En la terminal, con un agente en mi computador', v: 2 },
    ],
    item: 'Un asistente de IA con plan pago, en tu computador',
    recomienda: { 0: ['ia-pago'], 1: ['ia-computador'], 2: ['ia-computador'] },
  },
  {
    bloque: 'tecnologia',
    tipo: 'preparacion',
    icono: 'ico-contexto',
    texto: '¿Dónde tienes a tus clientes?',
    opciones: [
      { t: 'En una planilla o un sistema', v: 2 },
      { t: 'Repartidos: WhatsApp, correo, cuaderno', v: 1 },
      { t: 'En mi teléfono y en mi cabeza', v: 0 },
    ],
    item: 'Tus clientes en un solo lugar',
    recomienda: { 1: ['clientes'], 2: ['clientes'] },
  },
  {
    bloque: 'tecnologia',
    tipo: 'preparacion',
    icono: 'ico-carpeta',
    // Álvaro, 8-dic: preguntar si su oferta está estandarizada, no si hay archivos.
    texto: '¿Tus precios, productos y servicios están estandarizados?',
    opciones: [
      { t: 'Sí, tengo una lista de precios y servicios', v: 2 },
      { t: 'Algunos sí, otros los veo caso a caso', v: 1 },
      { t: 'No, lo veo cliente a cliente', v: 0 },
    ],
    item: 'Precios y servicios estandarizados',
    recomienda: { 1: ['precios'], 2: ['precios'] },
  },
  {
    bloque: 'tecnologia',
    tipo: 'preparacion',
    icono: 'ico-reglas',
    texto: '¿Tienes algún proceso escrito paso a paso?',
    ayuda: 'Cómo cotizas, cómo cobras o cómo haces seguimiento.',
    opciones: [
      { t: 'Sí, al menos uno', v: 2 },
      { t: 'Lo sé hacer, pero no está escrito', v: 1 },
      { t: 'No', v: 0 },
    ],
    item: 'Un proceso escrito',
    recomienda: { 1: ['proceso'], 2: ['proceso'] },
  },
  {
    bloque: 'tecnologia',
    tipo: 'preparacion',
    icono: 'ico-visto',
    texto: 'Antes de que algo le llegue a un cliente, ¿quién lo revisa?',
    opciones: [
      // Álvaro, 8-dic. Puntaje: tener a alguien definido es lo que prepara al agente (él prepara, alguien da el visto);
      // «yo reviso todo» suma, pero menos, porque el dueño es el cuello de botella.
      { t: 'Hay un encargado por área', v: 2 },
      { t: 'Yo reviso todo', v: 1 },
      { t: 'No está definido', v: 0 },
    ],
    item: 'Quién revisa antes de enviar',
    recomienda: { 1: ['revisa-reparte'], 2: ['revisa'] },
  },

  // ── Marketing ──
  {
    bloque: 'marketing',
    tipo: 'dolor',
    icono: 'ico-mensajes',
    texto: '¿Cómo te va con las redes y los mensajes a tus clientes?',
    opciones: [
      { t: 'Lo hago sin problema', v: 1 },
      { t: 'Me cuesta y me toma tiempo', v: 2 },
      { t: 'Casi no lo hago', v: 3 },
    ],
    recomienda: { 1: ['mk-dia-fijo'], 2: ['mk-preguntas', 'mk-dia-fijo'] },
  },
  {
    bloque: 'marketing',
    tipo: 'frecuencia',
    icono: 'ico-reloj',
    texto: '¿Cada cuánto te toca publicar o escribirles?',
    // Álvaro, 8-dic: + «No estoy publicando activamente» (vale como la frecuencia más baja, para no dejar Marketing en cero).
    opciones: [{ t: 'No estoy publicando activamente', v: 1 }, ...FRECUENCIA],
    recomienda: { 0: ['mk-preguntas', 'mk-dia-fijo'] },
  },

  // ── Ventas ──
  {
    bloque: 'ventas',
    tipo: 'dolor',
    icono: 'ico-grafico',
    texto: '¿Cómo te va cotizando y haciendo seguimiento?',
    opciones: [
      { t: 'Cotizo el mismo día y sigo cada una', v: 1 },
      { t: 'Cotizo tarde o el seguimiento queda a la suerte', v: 2 },
      { t: 'Pierdo ventas por eso', v: 3 },
    ],
    recomienda: { 1: ['ve-seguimiento', 've-plantilla'], 2: ['ve-seguimiento', 've-plantilla'] },
  },
  {
    bloque: 'ventas',
    tipo: 'frecuencia',
    icono: 'ico-reloj',
    texto: '¿Cada cuánto cotizas o le escribes a un posible cliente?',
    opciones: FRECUENCIA,
  },

  // ── Operación (implementación y atención a clientes) ──
  {
    bloque: 'operacion',
    tipo: 'dolor',
    icono: 'ico-equipo',
    texto: '¿Cómo te va atendiendo a tus clientes actuales?',
    ayuda: 'Preguntas, reuniones y entregas.',
    opciones: [
      // Álvaro, 8-dic: en su orden (de más dolor a menos).
      { t: 'Todo pasa por mí y se me escapan cosas', v: 3 },
      {
        t: 'Tengo un equipo que se encarga, pero quisiera más visibilidad',
        v: 2,
      },
      { t: 'Va bien: no se me van clientes y están satisfechos', v: 1 },
    ],
    recomienda: { 0: ['op-respuestas'], 1: ['op-resumen'] },
  },
  {
    bloque: 'operacion',
    tipo: 'frecuencia',
    icono: 'ico-reloj',
    // Álvaro, 8-dic: en tiempo que se va, no en «cada cuánto». Mismo puntaje que la frecuencia (3/2/1).
    texto: '¿Cuánto tiempo se te va preparando, asistiendo y siguiendo los pendientes de las reuniones?',
    opciones: [
      { t: 'Todo mi día se me va en esto', v: 3 },
      { t: 'Pierdo varias horas al día y se me escapan cosas', v: 2 },
      { t: 'Un par de horas a la semana; lo tengo bajo control', v: 1 },
    ],
    recomienda: { 0: ['op-reuniones'], 1: ['op-reuniones'] },
  },

  // ── Finanzas ──
  {
    bloque: 'finanzas',
    tipo: 'dolor',
    icono: 'plata',
    texto: '¿Cómo te va con los cobros y la caja?',
    opciones: [
      { t: 'Lo tengo claro', v: 1 },
      { t: 'Me cuesta armarlo', v: 2 },
      { t: 'No sé bien quién me debe', v: 3 },
    ],
    recomienda: { 1: ['fi-caja'], 2: ['fi-deudores', 'fi-caja'] },
  },
  {
    bloque: 'finanzas',
    tipo: 'frecuencia',
    icono: 'ico-reloj',
    texto: '¿Cada cuánto facturas, cobras o revisas la caja?',
    opciones: FRECUENCIA,
  },
];

/** La primera skill que aprende TU agente en esa área (1 agente, 5 áreas — Álvaro 8-dic) (columna «Primera skill posible» de la matriz de la sesión de 90 min). */
export const PRIMERA_SKILL: Record<Area, { titulo: string; hace: string; icono: Icono }> = {
  marketing: {
    titulo: 'Tu contenido de la semana',
    hace: 'Te deja el post de la semana y el mensaje a los clientes que no vuelven, listos para tu visto.',
    icono: 'ico-mensajes',
  },
  ventas: {
    titulo: 'Tus cotizaciones y seguimientos',
    hace: 'Arma la cotización desde tus notas y te recuerda el seguimiento de cada propuesta.',
    icono: 'ico-tarea',
  },
  operacion: {
    titulo: 'Tus respuestas y minutas',
    hace: 'Prepara las respuestas a las preguntas de siempre y la minuta de cada reunión.',
    icono: 'ico-chat',
  },
  finanzas: {
    titulo: 'Tu lista de cobranza',
    hace: 'Cada lunes te deja la lista de quién te debe, con los recordatorios en borrador.',
    icono: 'ico-listo',
  },
};

export type Semaforo = 'listo' | 'casi' | 'por-preparar';

export const SEMAFORO: Record<Semaforo, { nombre: string; texto: string; color: string }> = {
  listo: {
    nombre: 'Listo',
    texto: 'Tienes la base. Puedes armar tu agente ya.',
    color: '#5FB2DD',
  },
  casi: {
    nombre: 'Casi',
    texto: 'Te faltan un par de cosas. Las ordenas en el Paso 0.',
    color: '#FFC850',
  },
  'por-preparar': {
    nombre: 'Por preparar',
    texto: 'Primero, la base. El Paso 0 te deja listo.',
    color: '#FF3D8B',
  },
};

export interface Resultado {
  /** 0 a 10 (5 preguntas × 2). */
  preparacion: number;
  semaforo: Semaforo;
  /** Ítems del checklist: ok = respondió la alternativa de 2 puntos. */
  checklist: { item: string; ok: boolean }[];
  /** dolor × frecuencia, de 1 a 9, por área. */
  puntajes: Record<Area, number>;
  /** Áreas de mayor a menor (el orden sugerido después del módulo 0). */
  orden: Area[];
  empieza: Area;
}

// Desempate: si dos áreas suman lo mismo, gana la de más dolor; si siguen iguales, este orden (Ventas primero porque su
// material, precios y cotizaciones, suele estar más a mano y da el triunfo más rápido; es el módulo del curso del 22-dic).
// En la sesión en persona el desempate es la facilidad; aquí no se pregunta por área para no pasar de 14 preguntas.
const PREFERENCIA: Area[] = ['ventas', 'operacion', 'marketing', 'finanzas'];

/** Arma el resultado. Con respuestas incompletas cuenta lo que hay (una pregunta sin responder vale 0 o 1). */
export function calcular(respuestas: (number | null)[]): Resultado {
  let preparacion = 0;
  const checklist: Resultado['checklist'] = [];
  const dolor: Record<Area, number> = {
    marketing: 1,
    ventas: 1,
    operacion: 1,
    finanzas: 1,
  };
  const frecuencia: Record<Area, number> = {
    marketing: 1,
    ventas: 1,
    operacion: 1,
    finanzas: 1,
  };

  PREGUNTAS.forEach((p, i) => {
    const r = respuestas[i];
    const v = r === null || r === undefined ? null : (p.opciones[r]?.v ?? null);
    if (p.tipo === 'perfil') return;
    if (p.tipo === 'preparacion') {
      preparacion += v ?? 0;
      checklist.push({ item: p.item ?? p.texto, ok: v === 2 });
    } else if (v !== null) {
      const a = p.bloque as Area;
      if (p.tipo === 'dolor') dolor[a] = v;
      else frecuencia[a] = v;
    }
  });

  const puntajes = Object.fromEntries(AREAS.map((a) => [a, dolor[a] * frecuencia[a]])) as Record<Area, number>;
  const orden = [...AREAS].sort((a, b) => puntajes[b] - puntajes[a] || dolor[b] - dolor[a] || PREFERENCIA.indexOf(a) - PREFERENCIA.indexOf(b));
  // Semáforo con los mismos cortes que el checklist de 19 ítems (15+ listo ≈ 80 %, 10–14 casi ≈ 50 %).
  const semaforo: Semaforo = preparacion >= 8 ? 'listo' : preparacion >= 5 ? 'casi' : 'por-preparar';
  return {
    preparacion,
    semaforo,
    checklist,
    puntajes,
    orden,
    empieza: orden[0],
  };
}

/* ------------------------------------------------------------------ */
/*  Ficha de personaje y análisis del resultado (Álvaro, 8-dic 12:51)   */
/* ------------------------------------------------------------------ */

/** Las 5 skills de la ficha, en el orden que pidió Álvaro. */
export const SKILLS: ('tecnologia' | Area)[] = ['tecnologia', 'marketing', 'ventas', 'operacion', 'finanzas'];

/**
 * % de cada skill: qué tan resuelta está (más alto = más resuelto).
 * Tecnología = preparación ÷ 10 × 100. Cada área = 100 − (dolor × frecuencia − 1) ÷ 8 × 100 (el puntaje va de 1 a 9).
 * Así el área más baja es la que más le conviene entrenar primero (es la misma que `empieza`).
 */
export function porcentajes(r: Resultado): Record<'tecnologia' | Area, number> {
  const area = (a: Area) => Math.round(100 - ((r.puntajes[a] - 1) / 8) * 100);
  return {
    tecnologia: Math.round((r.preparacion / 10) * 100),
    marketing: area('marketing'),
    ventas: area('ventas'),
    operacion: area('operacion'),
    finanzas: area('finanzas'),
  };
}

/** Por qué esa área es la más débil, en palabras de sus respuestas: [dolor 1, dolor 2, dolor 3]. */
const MOTIVO: Record<Area, [string, string, string]> = {
  marketing: [
    'lo haces bien, pero te toca seguido',
    'publicar y escribirles te cuesta y te toma tiempo',
    'casi no estás publicando ni escribiéndoles',
  ],
  ventas: [
    'cotizas bien, pero te toca seguido',
    'cotizas tarde o el seguimiento queda a la suerte',
    'estás perdiendo ventas por cotizar tarde o no hacer seguimiento',
  ],
  operacion: [
    'tus clientes están bien, pero las reuniones te quitan tiempo',
    'tu equipo atiende, pero te falta visibilidad',
    'todo pasa por ti y se te escapan cosas',
  ],
  finanzas: ['lo tienes claro, pero te toca seguido', 'armar los cobros y la caja te cuesta', 'no sabes bien quién te debe'],
};

/** 2 a 3 frases armadas solo desde las respuestas (plantilla por semáforo + plantilla por área). */
export function analisis(r: Resultado, respuestas: (number | null)[]): string[] {
  const n = r.preparacion;
  const base =
    r.semaforo === 'listo'
      ? `Tu base de Tecnología está lista (${n}\u00a0de\u00a010).`
      : r.semaforo === 'casi'
        ? `Tu base de Tecnología está casi lista (${n}\u00a0de\u00a010).`
        : `Tu base de Tecnología está por armar (${n}\u00a0de\u00a010): ahí parte todo.`;
  const a = r.empieza;
  const nombre = BLOQUES[a].nombre;
  if (r.puntajes[a] <= 1) {
    return [base, 'Tus 4 áreas están bien resueltas.', `Igual tu agente parte por ${nombre}, justo después de la base.`];
  }
  // Respuesta de dolor del área (1, 2 o 3) y, en Marketing, si marcó «No estoy publicando activamente».
  const iDolor = PREGUNTAS.findIndex((p) => p.bloque === a && p.tipo === 'dolor');
  const iFrec = PREGUNTAS.findIndex((p) => p.bloque === a && p.tipo === 'frecuencia');
  const vDolor = PREGUNTAS[iDolor].opciones[respuestas[iDolor] ?? -1]?.v ?? 2;
  const noPublica = a === 'marketing' && respuestas[iFrec] === 0;
  const motivo = noPublica ? 'no estás publicando activamente' : MOTIVO[a][Math.min(3, Math.max(1, vDolor)) - 1];
  return [base, `Tu punto más débil es ${nombre}: ${motivo}.`, 'Por eso tu agente parte por ahí.'];
}

/** Portada, tabla «1 agente para 5 áreas» (Álvaro, 8-dic 12:52): se vende el resultado, no la acción. */
export const QUE_LOGRAS: Record<'tecnologia' | Area, { agente: string; cuando: string; logras: string }> = {
  tecnologia: {
    agente: 'Aprende tu negocio: tu carpeta, tus reglas y tus ejemplos',
    cuando: 'Una vez',
    logras: 'Un asistente que trabaja como tú desde el primer día',
  },
  marketing: {
    agente: 'Prepara el post y los mensajes de la semana',
    cuando: 'Cada lunes',
    logras: 'Publicas todas las semanas sin sentarte a escribir',
  },
  ventas: {
    agente: 'Arma la cotización y te recuerda cada seguimiento',
    cuando: 'Cada día',
    logras: 'Cotizas el mismo día y no se te escapa ningún cliente',
  },
  operacion: {
    agente: 'Deja la minuta, las respuestas y los pendientes de cada cliente',
    cuando: 'Después de cada reunión',
    logras: 'Tus clientes atendidos a tiempo, sin que todo pase por ti',
  },
  finanzas: {
    agente: 'Te deja quién te debe y los cobros en borrador',
    cuando: 'Cada lunes',
    logras: 'Cobras a tiempo sin revolver papeles',
  },
};

/* ------------------------------------------------------------------ */
/*  Tarjeta de la base y recomendación (Álvaro, chat 8-dic 21:48)       */
/* ------------------------------------------------------------------ */

/**
 * Título con la conclusión de la tarjeta «Tecnología: tu base», con los mismos cortes del semáforo (calcular: 8+ listo, 5–7 casi,
 * 0–4 por preparar). Deja claro que, aunque parta por otra área, la base también hay que reforzarla.
 */
export const TITULO_BASE: Record<Semaforo, { titulo: string; texto: (area: string, faltan: number) => string }> = {
  listo: {
    titulo: 'Tu base está lista',
    texto: (area, faltan) =>
      faltan > 0 ? `Tu agente puede partir por ${area} ya. Lo que falta lo afinas en el camino.` : `Tu agente puede partir por ${area} sin esperar.`,
  },
  casi: {
    titulo: 'Ojo: hay que fortalecer tu tecnología también',
    texto: (area, faltan) =>
      `Aunque partas por ${area}, tu agente necesita esta base para trabajar bien. Te ${faltan === 1 ? 'falta 1 cosa' : `faltan ${faltan} cosas`}.`,
  },
  'por-preparar': {
    titulo: 'Primero, ordena tu base',
    texto: (area, faltan) => `Antes de que tu agente aprenda ${area}, necesita esta base. Hoy te faltan ${faltan} de 5.`,
  },
};

export interface Recomendacion {
  /** Qué hacer, en una frase (imperativo, tuteo chileno). */
  titulo: string;
  /** Cómo o por qué, en una línea. */
  como: string;
  /** De qué parte sale: la base (Tecnología) o un área. */
  de: 'tecnologia' | Area;
  /** true = buena práctica de relleno (sus respuestas no la gatillaron). Solo en lo que devuelve recomendaciones(). */
  relleno?: boolean;
}

/** «Escribe tu proceso … en una página»: el proceso del área por la que parte. */
const PROCESO: Record<Area, string> = {
  marketing: 'para publicar',
  ventas: 'de venta',
  operacion: 'de atención a clientes',
  finanzas: 'de cobranza',
};

/** Catálogo de recomendaciones. Lenguaje llano, para dueños de pyme; nada de cifras de casos ni promesas. */
export const RECOMENDACIONES: Record<string, Recomendacion> = {
  // ── La base (Tecnología) ──
  'ia-pago': {
    titulo: 'Pasa tu asistente de IA a un plan pago',
    como: 'Te da más uso y te deja instalarlo en tu computador.',
    de: 'tecnologia',
  },
  'ia-computador': {
    titulo: 'Instala tu asistente en tu computador',
    como: 'Así trabaja con tus carpetas y archivos, no solo con lo que le pegas en el chat.',
    de: 'tecnologia',
  },
  clientes: {
    titulo: 'Ordena tus clientes en un solo lugar',
    como: 'Una planilla simple basta: nombre, contacto, qué te compró y cuándo.',
    de: 'tecnologia',
  },
  precios: {
    titulo: 'Estandariza tus precios y servicios',
    como: 'Una lista con cada servicio, qué incluye y cuánto cuesta. Con eso tu agente puede cotizar.',
    de: 'tecnologia',
  },
  proceso: {
    titulo: 'Escribe tu proceso {proceso} en una página',
    como: 'Paso a paso, como se lo explicarías a alguien nuevo. Tu agente lo va a seguir igual.',
    de: 'tecnologia',
  },
  revisa: {
    titulo: 'Define quién revisa antes de que algo salga',
    como: 'Tu agente prepara; una persona da el visto antes de que le llegue al cliente.',
    de: 'tecnologia',
  },
  'revisa-reparte': {
    titulo: 'Decide qué revisas tú y qué puede revisar otro',
    como: 'Si todo espera tu visto, todo se atrasa.',
    de: 'tecnologia',
  },
  carpeta: {
    titulo: 'Junta en una carpeta lo que tu agente debe saber',
    como: 'Tus precios, tus procesos y ejemplos de trabajos bien hechos.',
    de: 'tecnologia',
  },
  // ── Marketing ──
  'mk-preguntas': {
    titulo: 'Anota las 5 preguntas que más te hacen tus clientes',
    como: 'Cada una es una publicación lista. Tu agente las convierte en contenido.',
    de: 'marketing',
  },
  'mk-dia-fijo': {
    titulo: 'Elige un día fijo para publicar',
    como: 'Una publicación a la semana, siempre el mismo día. Pesa más la constancia que la cantidad.',
    de: 'marketing',
  },
  'mk-ejemplos': {
    titulo: 'Guarda 3 publicaciones tuyas que te gustaron',
    como: 'Le sirven a tu agente de ejemplo para escribir como tú.',
    de: 'marketing',
  },
  'mk-vuelven': {
    titulo: 'Escribe un mensaje para los clientes que no vuelven',
    como: 'Corto y cercano. Tu agente lo prepara cada semana para tu visto.',
    de: 'marketing',
  },
  // ── Ventas ──
  've-plantilla': {
    titulo: 'Arma una plantilla de cotización',
    como: 'Con tus servicios y precios ya puestos, cotizar te toma minutos.',
    de: 'ventas',
  },
  've-seguimiento': {
    titulo: 'Anota cuándo le haces seguimiento a cada propuesta',
    como: 'Si no te responden en 3 días, les escribes. Tu agente te lo recuerda.',
    de: 'ventas',
  },
  've-ejemplos': {
    titulo: 'Guarda tus 3 mejores cotizaciones como ejemplo',
    como: 'De ahí tu agente aprende cómo cotizas tú.',
    de: 'ventas',
  },
  've-objecion': {
    titulo: 'Escribe qué respondes cuando te dicen «está caro»',
    como: 'Una respuesta lista para la objeción que más se repite.',
    de: 'ventas',
  },
  // ── Operaciones ──
  'op-respuestas': {
    titulo: 'Escribe las respuestas a las preguntas de siempre',
    como: 'Así tu equipo, o tu agente, responde sin tener que preguntarte.',
    de: 'operacion',
  },
  'op-resumen': {
    titulo: 'Pide un resumen semanal por cliente',
    como: 'Una línea por cliente: en qué está y qué falta. Ves todo sin perseguir a nadie.',
    de: 'operacion',
  },
  'op-reuniones': {
    titulo: 'Cierra cada reunión con pendientes y responsables',
    como: 'Tres líneas: qué se acordó, quién lo hace y para cuándo.',
    de: 'operacion',
  },
  'op-checklist': {
    titulo: 'Arma una lista de chequeo para cada entrega',
    como: 'Lo que siempre tiene que estar antes de entregar, en una sola lista.',
    de: 'operacion',
  },
  // ── Finanzas ──
  'fi-deudores': {
    titulo: 'Haz una lista de quién te debe',
    como: 'Cliente, monto y desde cuándo. Es lo primero que tu agente necesita para ayudarte a cobrar.',
    de: 'finanzas',
  },
  'fi-caja': {
    titulo: 'Revisa tu caja el mismo día cada semana',
    como: 'Media hora fija: qué entró, qué salió y quién te debe.',
    de: 'finanzas',
  },
  'fi-mensaje': {
    titulo: 'Escribe un mensaje de cobro amable para reutilizar',
    como: 'Uno corto y cordial. Tu agente lo deja en borrador para cada cliente.',
    de: 'finanzas',
  },
  'fi-separa': {
    titulo: 'Separa la cuenta del negocio de la personal',
    como: 'Así sabes de verdad cuánto entra y cuánto sale.',
    de: 'finanzas',
  },
};

/** Buenas prácticas por área, para completar hasta 5 cuando sus respuestas no dan para tanto. */
const BUENAS_PRACTICAS: Record<Area, string[]> = {
  marketing: ['mk-preguntas', 'mk-dia-fijo', 'mk-ejemplos', 'mk-vuelven'],
  ventas: ['ve-plantilla', 've-seguimiento', 've-ejemplos', 've-objecion'],
  operacion: ['op-respuestas', 'op-reuniones', 'op-checklist', 'op-resumen'],
  finanzas: ['fi-deudores', 'fi-caja', 'fi-mensaje', 'fi-separa'],
};

export const MIN_RECOMENDACIONES = 5;
export const MAX_RECOMENDACIONES = 8;

/**
 * Recomendación de 5 a 8 puntos, sacada de sus respuestas. Orden de prioridad:
 *   1. lo que gatillaron sus respuestas del área por la que parte;
 *   2. lo que gatillaron sus respuestas de la base (Tecnología);
 *   3. lo que gatillaron sus respuestas de las otras áreas, en el orden de su ruta;
 *   4. si no llega a 5, buenas prácticas del área por la que parte y, al final, la carpeta de la base.
 * Solo se muestra lo que corresponde: sin repetidos y con tope de 8.
 */
export function recomendaciones(r: Resultado, respuestas: (number | null)[]): Recomendacion[] {
  const gatilladas = (bloque: Bloque) =>
    PREGUNTAS.flatMap((p, i) => {
      if (p.bloque !== bloque) return [];
      const o = respuestas[i];
      return o === null || o === undefined ? [] : (p.recomienda?.[o] ?? []);
    });
  const ids = [
    ...gatilladas(r.empieza),
    ...gatilladas('tecnologia'),
    ...r.orden.filter((a) => a !== r.empieza).flatMap((a) => gatilladas(a)),
  ];
  const gatilladasSet = new Set(ids);
  for (const id of [...BUENAS_PRACTICAS[r.empieza], 'carpeta']) {
    if (new Set(ids).size >= MIN_RECOMENDACIONES) break;
    ids.push(id);
  }
  return [...new Set(ids)].slice(0, MAX_RECOMENDACIONES).map((id) => {
    const rec = RECOMENDACIONES[id];
    return { ...rec, titulo: rec.titulo.replace('{proceso}', PROCESO[r.empieza]), relleno: !gatilladasSet.has(id) };
  });
}
