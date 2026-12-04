export const SALUDO =
  'Hola, soy el asistente de Álvaro (una IA). En 3 pasos armamos la base de tu propio asistente y te la llevas en un archivo. Partamos: ¿cuál es la tarea que más tiempo te quita hoy?';

export const CURSO = `¡Felicidades! 🎉

Ya diste el primer paso: tu asistente tiene su tarea, sus reglas y sus límites por escrito.

Si te interesa seguir mejorándolo, tengo un curso por email: son 5 días, una lección corta cada día 🚀

Al terminar vas a tener:
✅ La tarea que más repites, elegida desde tus propios mensajes
✅ Una hoja con lo que tu asistente sabe y lo que nunca promete, para que no invente
✅ Tus reglas claras: qué decides siempre tú
✅ Tu asistente probado con preguntas trampa, antes que tus clientes
✅ Un plan para ir soltándole tareas de a poco

Solo déjame tu mail y te lo enviamos 👇`;

export const CORREO_LISTO =
  'Listo, ya estás dentro. Revisa tu correo (y Promociones o Spam): te llega la bienvenida y después una lección al día.';

// Ruta «aprender» (1-dic): para quien llega sin un negocio ni una tarea de trabajo.
export const PREG = '¿Qué te interesaría aprender sobre IA?';
export const VUELTA = 'Perfecto, entonces armemos tu asistente. ';
export const CURSO_APRENDER = `¡Felicidades! 🎉

Ya diste el primer paso: tienes tres mensajes para empezar a usar la IA hoy.

Si te interesa seguir aprendiendo, tengo un curso por email: son 5 días, una lección corta cada día 🚀

Al terminar vas a tener:
✅ Claro cómo pedirle las cosas a una IA
✅ Una hoja con lo que tu asistente sabe, para que no invente
✅ Tus reglas: qué decides siempre tú
✅ Un asistente probado con preguntas trampa

Los ejemplos son de negocios chicos, y sirven para cualquier tarea que repites.

Solo déjame tu mail y te lo enviamos 👇`;

// Ruta «reuniones» (1-dic): se entra por ?tema=reuniones. TEXTO_R es lo que reconoce el motor (reuniones.mjs): no cambiar uno sin el otro.
export const SALUDO_R =
  'Hola, soy el asistente de Álvaro (una IA). En pocas preguntas armamos un asistente para tus reuniones y te llevas el archivo para usarlo. ¿Partimos?';
export const TEXTO_R = 'Quiero un asistente para mis reuniones';
export const CURSO_REUNIONES = `¡Felicidades! 🎉

Ya tienes tu asistente de reuniones por escrito. Pruébalo con la reunión inventada que viene al final.

Si quieres seguir, tengo un curso por email: son 5 días, una lección corta cada día 🚀

Al terminar vas a tener:
✅ La tarea que más repites, elegida desde tus propios mensajes
✅ Una hoja con lo que tu asistente sabe, para que no invente
✅ Tus reglas: qué decides siempre tú
✅ Tu asistente probado con preguntas trampa

Solo déjame tu mail y te lo enviamos 👇`;

// Rutas del curso por correo v2 (días 1, 2, 4 y 5): se entra por ?tema=marketing|leads|propuestas|facturas (prospeccion = leads).
// Mismo patrón que reuniones: «texto» es lo que reconoce el motor (~/.claude/embudo-villelab/temas.mjs, TEMAS[k].texto): no cambiar uno sin el otro.
const SAL_T = (x: string) =>
  `Hola, soy el asistente de Álvaro (una IA). Con tres preguntas armamos ${x} y te llevas el archivo para usarlo. ¿Partimos?`;
const CURSO_T = (x: string) => `¡Felicidades! 🎉

${x}

Si quieres seguir, tengo un curso por email: son 5 días, una lección corta cada día 🚀

Al terminar vas a tener:
✅ La tarea que más repites, elegida desde tus propios mensajes
✅ Una hoja con lo que tu asistente sabe, para que no invente
✅ Tus reglas: qué decides siempre tú
✅ Tu asistente probado con preguntas trampa

Solo déjame tu mail y te lo enviamos 👇`;

export type Tema = { saludo: string; texto: string; pasos: string[]; cierre: string };
export const TEMAS: Record<string, Tema> = {
  reuniones: { saludo: SALUDO_R, texto: TEXTO_R, pasos: ['1 · Tu equipo', '2 · Cómo grabarla', '3 · Tu prioridad'], cierre: CURSO_REUNIONES },
  marketing: {
    saludo: SAL_T('tu asistente de marketing'),
    texto: 'Quiero un asistente para mi marketing',
    pasos: ['1 · Tu negocio', '2 · Dónde publicas', '3 · Tu tono'],
    cierre: CURSO_T(
      'Ya tienes tu asistente de marketing por escrito. Tú pones la idea, él arma el borrador, tú corriges y recién ahí se publica. Pruébalo con la idea inventada que viene al final.',
    ),
  },
  leads: {
    saludo: SAL_T('tu asistente de leads'),
    texto: 'Quiero un asistente para buscar leads',
    pasos: ['1 · Qué vendes', '2 · Tu cliente ideal', '3 · Cómo contactas'],
    cierre: CURSO_T(
      'Ya tienes tu asistente de leads por escrito: tu cliente ideal, desde dónde buscar y cómo escribir cada mensaje. Pruébalo con el perfil inventado que viene al final y después parte con 30 contactos.',
    ),
  },
  propuestas: {
    saludo: SAL_T('tu asistente de propuestas'),
    texto: 'Quiero un asistente para mis propuestas',
    pasos: ['1 · Tu servicio', '2 · Cómo las mandas', '3 · Lo que demora'],
    cierre: CURSO_T(
      'Ya tienes tu asistente de propuestas por escrito, con un formato fijo. Él arma el borrador; el precio lo pones tú. Pruébalo con la reunión inventada que viene al final.',
    ),
  },
  facturas: {
    saludo: SAL_T('tu asistente de facturas'),
    texto: 'Quiero un asistente para mis facturas',
    pasos: ['1 · Qué controlas', '2 · Cómo las tienes', '3 · Tus avisos'],
    cierre: CURSO_T(
      'Ya tienes tu asistente de facturas por escrito. Él ordena y te deja listo el mensaje para cobrar; tú revisas y tú envías. Pruébalo con las facturas inventadas que vienen al final.',
    ),
  },
};
/** Tema de la URL (?tema=…), o undefined si no hay o no existe. */
export const temaDeUrl = (q: string | null): string | undefined => {
  const k = q === 'prospeccion' ? 'leads' : (q ?? '');
  return Object.prototype.hasOwnProperty.call(TEMAS, k) ? k : undefined;
};

// 3-dic-2026 (Funnel v1.1, brazo A de la prueba del lead magnet): en la ruta de prospección (?tema=prospeccion|leads) el archivo
// se entrega por correo. Antes de mostrar el texto y la descarga se pide el correo; se registra como «lm-armatuagente» y la
// secuencia «armatuagente» de ~/.claude/marca-alvaro/secuencias/correos.mjs le manda el archivo (día 0) y después el curso por correo.
export const PIDE_CORREO_LM = `¡Listo! 🎉 Tu asistente de prospección ya está por escrito: tu cliente ideal, desde dónde buscar y cómo escribir cada mensaje.

¿A qué correo te lo mando? Te llega el archivo y, desde mañana, un curso corto por correo: una lección al día, con una tarea de 15 minutos.`;
export const LISTO_LM =
  'Te lo mandé a tu correo: llega en menos de media hora (si es de noche, a primera hora de la mañana). Revisa Promociones o Spam. Mientras, aquí lo puedes copiar o descargar.';
export const USO_LM = 'Uso tu correo para mandarte tu asistente y el curso, y después casos y ejemplos. Cada correo trae cómo darte de baja.';
