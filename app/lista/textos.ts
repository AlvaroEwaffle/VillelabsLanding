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
