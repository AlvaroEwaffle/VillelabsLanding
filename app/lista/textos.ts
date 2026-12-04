// Textos de /lista que dependen de cómo está configurado el grupo (19-nov-2026).
// Revisor 19-nov: «solo escribo yo» sale hasta que Álvaro confirme el ajuste del grupo (solo admins). Cuando lo confirme,
// basta cambiar esta línea por: 'Es un grupo de avisos: solo escribo yo. Sales cuando quieras.'
// Se usa bajo los botones 1 y 3 y en la pregunta «¿Me van a llenar de mensajes?». Nunca decir nada sobre si se ve el número.
export const NOTA_GRUPO = 'Es un grupo de avisos. Sales cuando quieras.';

// EXP-25 (20-nov-2026, receta 2): textos de la versión B «entrar al grupo entrega la hoja». Solo se usan con el interruptor
// EXP25_SOBRE de sorteo.ts encendido. Sin precio, sin «automático», sin fechas nuevas (solo el jueves 26 ya publicado).
// Entrega real antes de encender: Álvaro fija en el grupo un mensaje con villelab.com/esqueleto?src=grupo.
// Revisor 20-nov (PASA CON CAMBIOS). Si Álvaro no confirma que el fijado se ve al entrar con un segundo número, «fijado»
// pasa a «en la descripción del grupo».
export const EXP25_RECUADRO =
  'Al entrar encuentras fijado el link a la hoja de tu asistente: la armas gratis en unos 15 minutos y es la tarea previa del taller. El jueves 26 aviso ahí primero.';
export const EXP25_BOTON = 'Entrar y recibir la hoja';
// Línea bajo los botones 1 y 3, solo en 25B (25A sigue con NOTA_GRUPO): el botón ya no dice WhatsApp, lo dice aquí.
export const EXP25_NOTA = 'Te lleva a un grupo de WhatsApp de avisos. Sales cuando quieras.';
// Pantalla de gracias del camino por correo (versión B): la hoja va en pantalla, no se promete por correo.
// Revisor 20-nov: UTM y no src, porque /esqueleto no registra src y el UTM sí (va en la visita y en el lead).
export const EXP25_HOJA_HREF = '/esqueleto?utm_source=lista&utm_medium=correo';
export const EXP25_HOJA_TEXTO = 'villelab.com/esqueleto';
export const EXP25_GRACIAS_HOJA = 'Mientras, arma la hoja de tu asistente: gratis, en unos 15 minutos. Es la tarea previa del taller.';

// ─── EXP-26 (21-nov-2026, audio de Álvaro 00:31): primera pantalla de preventa. Solo se usan con EXP26_SOBRE encendido. ───
// Urgencia solo con hechos: las inscripciones abren el jueves 26 (ya publicado) y la preventa dura 48 horas (audio de Álvaro:
// «esto va a ser real, solo 48 horas»). Sin precio, sin «cupos limitados», sin contador y sin hora de apertura hasta que Álvaro
// los fije. Si las 48 horas no se confirman, poner PREVENTA_48H = false: la pantalla usa el texto de respaldo, sin plazo.
export const PREVENTA_48H = true;
export const EXP26_OFERTA_TITULO = 'Sé de los primeros en enterarte';
export const EXP26_OFERTA = PREVENTA_48H
  ? 'El jueves 26 abro las inscripciones y aviso primero en el grupo. La preventa dura solo 48 horas.'
  : 'Abro las inscripciones el jueves 26 y aviso primero en la lista.';
export const EXP26_BOTON = 'Únete a la lista de espera en WhatsApp';
export const EXP26_NOTA = 'Grupo solo de avisos. Sales cuando quieras.';
// Resultado real: 5 negocios con el asistente de Fidelidapp, versión gestionada, en 30 días. 26-nov-2026 (Álvaro: «siempre % y
// múltiplos», sin números absolutos): el 75 % de las conversaciones por WhatsApp las gestionó el asistente (dato de Álvaro).
// Antes: 581 conversaciones y 35 reservas (ESTRATEGIA-2DIC §3). Sin nombres.
// Revisor 21-nov (PASA CON CAMBIOS): antetítulo y nota para que la cifra no se lea como promesa del taller.
export const EXP26_PRUEBA_ANTETITULO = 'En el WhatsApp de 5 negocios';
export const EXP26_PRUEBA_VALOR = '68\u00a0%';
export const EXP26_PRUEBA_TEXTO = 'de los chats los atendió el asistente, sin que nadie escribiera a mano';
export const EXP26_PRUEBA_NOTA = 'Fidelidapp, versión gestionada, 30 días al 17 de noviembre. No es lo que armas en el taller.';
