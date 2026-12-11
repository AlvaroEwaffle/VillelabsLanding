import type { BlogPost } from './blog-posts';
import { figurasNiveles } from './blog-figuras-niveles';
import { notaToqueHumano } from './blog-nota-toque-humano';
import { notaEwaffle6Anos } from './blog-nota-ewaffle-6-anos';

/*
 * Blog de la marca «Álvaro Villena IA».
 *
 * 20-nov-2026: 3 primeras notas, salidas de reels que ya pasaron por el revisor:
 *   - chat-largo           → ia-responde-peor-chat-largo
 *   - revisor-chat-limpio  → ia-revisa-lo-que-escribio
 *   - pc-lo-que-nadie-dice → antes-de-conectar-ia-a-whatsapp (va primero en el índice: es el único que lleva al esqueleto)
 *   Fuentes: ~/.claude/marca-alvaro/guiones/viernes-20nov-3-piezas-2026-11-19.md, ~/.claude/ig-alvaro/captions/<pieza>.txt y las
 *   pruebas reales en ~/.claude/youtube-alvaro/demos/{chat-largo,revisor-limpio}/ (19-nov-2026, negocios de ejemplo).
 *   Fuente externa abierta el 20-nov-2026: Chroma, «Context Rot» (14-jul-2025, 18 modelos).
 *
 * 21-nov-2026 (audios de Álvaro 00:05 y 00:07): las 6 notas publicadas (estas 3 + las 3 de octubre, que se mudaron aquí desde
 * lib/blog-posts.ts) pasan a primera persona, con su manera de hablar y su experiencia, y su título visible pasa a ser una
 * pregunta simple, como la haría un dueño de negocio. Slugs intactos; `seo.title` corto para el <title>.
 *   Hechos de Álvaro: ~/.claude/marca-alvaro/bitacora/2026-11-20-entrevista-seguimiento-dm.txt (el amigo, los tres niveles,
 *   no saber delegar, el evento: ~30 contactos, una instrucción, horarios reales, 4 reuniones; tiempo y «no soy técnico»;
 *   la clínica, sin nombre y sin porcentaje) y ~/.claude/marca-alvaro/ESTRATEGIA-2DIC.md (PM en grandes compañías, dos negocios
 *   con agentes a diario). No va: nombre de la clínica, el «80 %», cifras de ingresos, precios.
 * El cierre ya no manda a /lista: es el formulario de nombre + correo (components/blog/NovedadesPorCorreo.tsx), origen blog-<slug>.
 * Límites: sin precio, «taller en vivo», mié 2-dic 17:00 Chile, inscripciones jue 26; sin «automático»/«responde solo»/«24/7»
 * y afines. La guía básica gratis no se promete hasta que exista y Álvaro la apruebe.
 * 24-nov-2026: la nota de los niveles lleva apoyo visual (escalera, mini por nivel, tú/asistente y cierre) desde
 *   lib/blog-figuras-niveles.ts; el texto no cambió.
 * Enlaces internos solo entre estas 6 notas. /esqueleto no registra src: ahí va UTM.
 */

export const ctaNovedades = (
  titulo = '¿Te sirvió? Te sigo contando por correo',
  texto = 'Déjame tu nombre y tu correo, y te escribo cuando tenga algo nuevo: lo que voy probando con mis agentes, lo que me funciona y lo que no.'
): NonNullable<BlogPost['cta']> => ({
  kicker: 'Novedades por correo',
  titulo,
  texto,
  detalle:
    'Además, el miércoles 16 de diciembre a las 17:00 (Chile) hago el Taller en vivo «Paso 0: arma tu agente», sin costo. Déjame tu correo y te mando el link.',
  boton: 'Quiero recibir novedades',
});

const ACTUALIZADO = '2026-11-21';

export const notasMarca: BlogPost[] = [
  // 8-dic-2026: «Ewaffle 6 años» va primera en el índice (texto en lib/blog-nota-ewaffle-6-anos.ts; desde el 8-dic 21:03 con slug
  // ewaffle-6-anos-como-transforme-mi-empresa-con-ia, el viejo redirige 301).
  notaEwaffle6Anos,
  notaToqueHumano,
  {
    slug: 'antes-de-conectar-ia-a-whatsapp',
    seo: {
      title: 'Asistente de IA en WhatsApp: qué puede decir',
      description:
        'Antes de usar la IA para responder tu WhatsApp, escribe una hoja: lo que tu asistente puede decir, lo que no y qué hace cuando no sabe. Así no inventa.',
      image: '/og/blog-antes-de-conectar-ia-a-whatsapp.jpg',
      imageAlt: '¿Qué tiene que saber la IA antes de responder el WhatsApp de tu negocio?',
    },
    title: '¿Qué tiene que saber la IA antes de responder el WhatsApp de tu negocio?',
    date: '20 de noviembre de 2026',
    isoDate: '2026-11-20',
    actualizado: ACTUALIZADO,
    excerpt:
      'Conectarla es la parte fácil. Si tu asistente no sabe nada de tu negocio, adivina. Antes de conectar nada, yo escribo su hoja: lo que puede decir, lo que no y qué hace cuando no sabe.',
    category: 'Agentes de IA',
    readTime: '5 min de lectura',
    keywords: [
      'conectar la IA a WhatsApp',
      'asistente de IA para WhatsApp',
      'qué debe saber un asistente de IA',
      'reglas para un asistente de IA',
      'la IA inventa respuestas',
      'IA para pymes Chile',
    ],
    language: 'es',
    content: `
<p>Respuesta corta: antes de usar la IA para responder tu WhatsApp, escribe en una hoja qué puede decir tu asistente y qué no. Conectar no es contestar bien. Si el asistente no sabe nada de tu negocio, adivina, y una respuesta inventada a un cliente es peor que una respuesta lenta.</p>

<h2>Conectar es la parte fácil</h2>
<p>Se habla mucho de conectar la IA a WhatsApp. Hay herramientas, tutoriales y videos que lo muestran en pocos pasos. Lo que casi nadie dice es que conectar es la parte fácil. Lo difícil es que el asistente sepa qué decir de tu negocio y, sobre todo, qué no decir.</p>
<p>Una IA como ChatGPT o Claude escribe muy bien. Pero no sabe a qué comunas despachas, cuánto demora un pedido ni si haces descuentos. Si no se lo escribiste en ninguna parte, va a completar el hueco con algo que suene razonable.</p>

<h2>Lo aprendí a la mala: sin reglas escritas, no podía soltarlo</h2>
<p>Cuando armé mis primeros asistentes, lo que más me costó fue delegar. Tenía que estar muy encima, revisando todo, porque no había escrito en ninguna parte qué podían hacer y qué no. Sinceramente, es algo que todavía sigo trabajando.</p>
<p>Lo que más me ha ayudado es escribir las reglas. Hace poco, en un evento, conseguí los datos de unas 30 personas. Se los pasé a mi agente con una sola instrucción: háblales a todos y consigue reuniones. Les escribió, les ofreció horarios reales de mi agenda, contestó lo que le preguntaban y dejó anotados a los que dijeron «veamos el lunes». Salieron 4 reuniones.</p>
<p>Yo solo di la instrucción inicial. Pudo hacerlo porque ya estaba escrito dónde mirar mi agenda, qué horarios ofrecer y a quién le estaba hablando. Esa es la hoja. Eso lo hizo mi sistema, después de meses afinando sus reglas. Al partir, lo sano es que tu asistente prepare y tú envíes.</p>

<h2>Un ejemplo: «¿despachan a mi comuna?»</h2>
<p>Un cliente pregunta si despachas a su comuna. Si eso no está escrito en ninguna parte, el asistente puede inventar un «sí, claro». Suena amable. El problema llega cuando el cliente paga y resulta que no llegas hasta allá.</p>
<p>No es que la IA mienta a propósito. Le pediste ayudar sin darle la información, y su forma de ayudar es responder algo. Por eso el primer trabajo no es técnico: es escribir.</p>

<h2>La hoja de tu asistente: lo que puede decir</h2>
<p>Parte por lo que te preguntan siempre. Abre tu WhatsApp, mira los últimos mensajes de clientes y anota las preguntas que se repiten. Casi siempre aparecen estas:</p>
<ul>
<li><strong>Horarios y dirección.</strong> Cuándo atiendes, dónde estás, cómo llegar.</li>
<li><strong>Despachos.</strong> A qué comunas, qué días, cuánto demora.</li>
<li><strong>Tus preguntas de siempre.</strong> Lo que respondes varias veces por semana copiando y pegando.</li>
</ul>
<p>Para cada una, escribe la respuesta como la darías tú, con tus palabras. Eso es lo que tu asistente puede decir.</p>

<h2>Lo que no puede decir</h2>
<p>Esta parte es la que más se olvida y la que más problemas evita. Escribe también lo que tu asistente nunca debe responder por su cuenta:</p>
<ul>
<li><strong>Descuentos.</strong> Ni uno, aunque el cliente insista.</li>
<li><strong>Plazos sin confirmar.</strong> Un «te llega mañana» que nadie revisó es una promesa.</li>
<li><strong>Lo que no sabe.</strong> Si la respuesta no está en la hoja, no la inventa.</li>
</ul>
<p>Según tu rubro, aquí entran también los reclamos, los precios especiales y cualquier cosa que comprometa plata o una fecha. Es la misma línea que uso con <a href="/blog/agente-decide-solo-o-pregunta">mis propios agentes</a>.</p>

<h2>Y qué hace cuando no sabe</h2>
<p>La tercera parte de la hoja es la más simple: qué pasa cuando la pregunta no está escrita. La respuesta sana es que esa conversación pasa por ti. Por ejemplo: «Déjame confirmarlo y te respondo». Mejor un cliente que espera una respuesta que uno que recibió un «sí» que no podías cumplir.</p>
<p>Al partir, lo más seguro es que el asistente te prepare las respuestas y <a href="/blog/ia-revisa-lo-que-escribio">tú las revises antes de enviarlas</a>. Con el tiempo vas viendo qué preguntas maneja bien y dónde le falta información a la hoja. Así fui soltando yo: de a poco y con las reglas por escrito.</p>

<h2>Pruébala antes de conectar nada</h2>
<p>Con la hoja escrita, puedes probarla hoy mismo sin conectar nada. Pega la hoja en un chat con la IA y escríbele como si fueras un cliente: pregúntale algo que está en la hoja, algo que no está, y pídele un descuento. Si inventa, a la hoja le falta una regla. La agregas y vuelves a probar.</p>
<p>Si quieres partir con una guía, en <a href="/esqueleto?utm_source=blog&amp;utm_medium=articulo&amp;utm_campaign=antes-de-conectar-ia-a-whatsapp">villelab.com/esqueleto</a> armas gratis el esqueleto de tu asistente de WhatsApp: la base escrita, paso a paso.</p>

<h2>En resumen</h2>
<ul>
<li>Conectar la IA a WhatsApp es la parte fácil; que conteste bien depende de lo que le escribas.</li>
<li>Si no sabe algo de tu negocio, puede inventarlo.</li>
<li>Escribe una hoja con lo que puede decir, lo que no y qué hace cuando no sabe.</li>
<li>Pruébala en un chat haciéndote pasar por cliente antes de conectar nada.</li>
</ul>
`,
    faq: [
      {
        q: '¿Qué tiene que saber mi asistente antes de atender clientes?',
        a: 'Tus horarios, tu dirección, tus despachos y las preguntas que te hacen siempre, con tus respuestas. Y también lo que no puede decir: descuentos, plazos sin confirmar y lo que no sabe.',
      },
      {
        q: '¿Por qué la IA inventa respuestas?',
        a: 'Porque su forma de ayudar es responder algo. Si la información no está escrita, completa el hueco con lo que suena razonable, como un «sí, claro» para una comuna donde no despachas.',
      },
      {
        q: '¿Cómo pruebo mi asistente antes de usarlo con clientes?',
        a: 'Pega la hoja en un chat con la IA y hazte pasar por cliente: pregunta algo que está en la hoja, algo que no está y pide un descuento. Si inventa, a la hoja le falta una regla.',
      },
      {
        q: '¿Necesito saber programar para escribir la hoja?',
        a: 'No. Es un documento con tus respuestas y tus reglas, escrito con tus palabras. Hoy esto ya no pide conocimiento técnico: lo que importa es que tú conoces tu negocio.',
      },
    ],
    cta: ctaNovedades(
      '¿Quieres que te cuente cómo armo mis hojas?',
      'Déjame tu nombre y tu correo, y te escribo con lo que voy aprendiendo: las reglas que me han servido, las que no y lo nuevo que pruebo con mis agentes.'
    ),
  },
  {
    slug: 'ia-responde-peor-chat-largo',
    seo: {
      title: '¿La IA te responde peor en un chat largo?',
      description:
        'La IA vuelve a leer toda la conversación cada vez que le escribes. En un chat de semanas se mezclan reglas viejas. Qué hacer: resumen, chat nuevo y revisar.',
      image: '/og/blog-ia-responde-peor-chat-largo.jpg',
      imageAlt: '¿Por qué sientes que la IA te responde cada vez peor?',
    },
    title: '¿Por qué sientes que la IA te responde cada vez peor?',
    date: '20 de noviembre de 2026',
    isoDate: '2026-11-20',
    actualizado: ACTUALIZADO,
    excerpt:
      'Puede ser el chat. Cada vez que le escribes, la IA vuelve a leer toda la conversación, y en un chat de semanas se mezclan reglas vigentes con reglas viejas. Lo que hago yo: le pido un resumen de lo vigente, lo leo y lo pego en un chat nuevo.',
    category: 'Usar bien la IA',
    readTime: '4 min de lectura',
    keywords: [
      'la IA responde peor en un chat largo',
      'por qué ChatGPT responde peor',
      'chat largo con la IA',
      'cuándo abrir un chat nuevo con la IA',
      'resumir un chat de IA',
      'IA para pymes Chile',
    ],
    language: 'es',
    content: `
<p>Respuesta corta: puede ser el chat. Cada vez que le escribes, la IA vuelve a leer la conversación completa antes de responder. En un chat de semanas, buena parte de lo que lee ya no sirve: precios viejos, reglas que cambiaste, temas sueltos. Lo importante se le mezcla con lo que ya no vale. Lo que hago yo es simple: le pido un resumen de lo vigente, lo leo con calma y lo pego en un chat nuevo.</p>

<h2>Por qué un chat largo puede responder peor</h2>
<p>Un chat con ChatGPT, Claude o cualquier otra IA no funciona como una persona que se acuerda de todo. Cada respuesta se escribe leyendo lo que está en la conversación. Eso incluye tu primer mensaje de hace tres semanas, la idea de nombre para un producto, el correo al proveedor y la regla que corregiste ayer.</p>
<p>Imagina que tienes una pastelería y usas el mismo chat para todo. La primera semana le diste los precios de las tortas. La segunda los subiste. Le dijiste que los domingos no despachas y después que sí, pero solo pedidos grandes. Entre medio le pediste posts para Instagram, una lista de compras y un cálculo de costos.</p>
<p>Para la IA, todo eso sigue ahí. El precio viejo y el nuevo. El «domingo no» y el «domingo sí». Cuando le pides una respuesta para un cliente, tiene que adivinar cuál de las dos versiones manda.</p>

<h2>No es que se canse: va cargando basura</h2>
<p>Es tentador pensar que la IA «se cansa» en un chat largo. No es eso. Lo que pasa es que la conversación se llena de cosas que ya no valen, y lo importante se pierde entre ellas.</p>
<p>Hay dos cosas más. Según la app que uses, cuando el chat es muy largo puede ir dejando afuera lo más antiguo, que a veces es justo donde le explicaste cómo es tu negocio. Y hay investigación que apunta en la misma dirección: un estudio de Chroma de julio de 2025 probó 18 modelos de IA y encontró que su rendimiento baja a medida que el texto que leen es más largo, incluso en tareas simples. En una de sus pruebas, con historiales de chat, a los modelos les fue mejor cuando leían solo la parte que importaba que cuando leían la conversación entera (<a href="https://www.trychroma.com/research/context-rot" target="_blank" rel="noopener noreferrer">el estudio, en inglés</a>).</p>

<h2>Lo que hago yo: resumen, chat nuevo y a seguir</h2>
<p>No tienes que empezar de cero ni volver a explicarle todo. Son tres pasos:</p>
<ul>
<li><strong>Pídele un resumen de lo vigente.</strong> Algo así: «Resume en 10 líneas lo que acordamos y las reglas que te di, para pegarlo en un chat nuevo. Solo las reglas vigentes».</li>
<li><strong>Lee el resumen antes de usarlo.</strong> Corrige lo que esté mal y borra lo que tú no le diste.</li>
<li><strong>Abre un chat nuevo y pega el resumen como primer mensaje.</strong> Desde ahí sigues trabajando con lo que vale. Ojo: si tu app tiene la «memoria» activada, puede traer datos de chats anteriores; revisa ahí también que no queden precios o reglas viejas.</li>
</ul>

<h2>Ojo: el resumen también hay que leerlo</h2>
<p>Hice esta prueba con una conversación de ejemplo de una pastelería: tres semanas de chat, que escribí yo, con reglas que iban cambiando. Le pedí a una IA el resumen.</p>
<p>Lo bueno: dejó fuera los precios viejos y la regla de «domingo no», que ya no aplicaban. Lo que hay que mirar: agregó por su cuenta una regla que nunca le di. Fue honesta y lo dijo en una nota al final, pero si hubiera copiado y pegado sin leer, esa regla habría pasado al chat nuevo como si fuera mía.</p>
<p>Por eso el segundo paso no es opcional. Un minuto leyendo el resumen te evita seguir trabajando con una regla que no pusiste.</p>

<h2>¿Cada cuánto conviene abrir un chat nuevo?</h2>
<p>No hay un número mágico. Estas son las señales que miro yo:</p>
<ul>
<li>Te responde con un precio, un horario o una regla que ya cambiaste.</li>
<li>Tienes que repetirle cosas que ya le habías dicho.</li>
<li>El chat mezcla temas que no tienen nada que ver: clientes, Instagram, proveedores, cuentas.</li>
</ul>
<p>Un buen hábito es tener un chat por tema y cerrar cada semana con un resumen. Lo que usas siempre, como tus precios o tu forma de escribir, guárdalo en un documento aparte y pégalo cuando lo necesites. Es lo mismo que hacen mis agentes con <a href="/blog/por-que-la-ia-se-olvida-pizarra-y-cuaderno">su cuaderno</a>.</p>

<h2>Si es el asistente de tu negocio, sus reglas no pueden vivir en un chat</h2>
<p>Todo esto se vuelve más serio cuando la IA prepara respuestas para tus clientes. Si las reglas de tu negocio están desparramadas en un chat de semanas, tu asistente puede confundir el precio viejo con el nuevo, igual que en la pastelería.</p>
<p>Las reglas de un asistente van en <a href="/blog/antes-de-conectar-ia-a-whatsapp">una hoja aparte</a>: qué responde, qué nunca promete y cuándo te pasa la conversación a ti. Si cambias un precio, lo cambias en la hoja, no en el mensaje número cuarenta de un chat.</p>

<h2>En resumen</h2>
<ul>
<li>La IA vuelve a leer toda la conversación cada vez que le escribes.</li>
<li>En un chat de semanas se mezclan reglas vigentes con reglas viejas, y eso puede empeorar las respuestas.</li>
<li>Pide un resumen de lo vigente, léelo y pégalo en un chat nuevo.</li>
<li>Las reglas de tu asistente de negocio viven en una hoja, no en un chat.</li>
</ul>
`,
    faq: [
      {
        q: '¿La IA se cansa si el chat es muy largo?',
        a: 'No. Lo que pasa es que vuelve a leer toda la conversación cada vez, incluidas las reglas que ya cambiaste, y lo importante se le mezcla con lo que ya no vale. Según la app, en un chat muy largo además puede ir dejando afuera lo más antiguo.',
      },
      {
        q: '¿Qué le pido a la IA para resumir el chat?',
        a: '«Resume en 10 líneas lo que acordamos y las reglas que te di, para pegarlo en un chat nuevo. Solo las reglas vigentes». Después lee el resumen, corrige lo que esté mal y recién ahí pégalo en un chat nuevo.',
      },
      {
        q: '¿Puedo confiar en el resumen que me hace la IA?',
        a: 'Léelo siempre antes de usarlo. En mi prueba con una pastelería de ejemplo dejó fuera los precios viejos, pero agregó por su cuenta una regla que yo no le había dado.',
      },
      {
        q: '¿Cada cuánto abro un chat nuevo?',
        a: 'Cuando te responde con datos que ya cambiaste, cuando tienes que repetirle cosas o cuando el chat mezcla muchos temas. Un chat por tema y un resumen por semana es un buen hábito.',
      },
    ],
    cta: ctaNovedades(),
  },
  {
    slug: 'ia-revisa-lo-que-escribio',
    seo: {
      title: '¿Sirve que la IA revise su propio texto?',
      description:
        'Si la IA revisa su propio texto en el mismo chat, puede dejar pasar lo grave. Cómo revisar en un chat limpio: rol, qué es grave, cinco observaciones y la frase.',
      image: '/og/blog-ia-revisa-lo-que-escribio.jpg',
      imageAlt: '¿Sirve pedirle a la IA que revise lo que ella misma escribió?',
    },
    title: '¿Sirve pedirle a la IA que revise lo que ella misma escribió?',
    date: '20 de noviembre de 2026',
    isoDate: '2026-11-20',
    actualizado: ACTUALIZADO,
    excerpt:
      'Le pedí a una IA que revisara su propia respuesta para un paciente: marcó cuatro detalles y dejó pasar una promesa de resultado. En un chat limpio, con tres instrucciones claras, la encontró. Te cuento cómo lo hago.',
    category: 'Usar bien la IA',
    readTime: '4 min de lectura',
    keywords: [
      'pedirle a la IA que revise su texto',
      'revisar respuestas de ChatGPT',
      'la IA no ve sus propios errores',
      'revisar mensajes a clientes con IA',
      'prompt para revisar un texto',
      'IA para pymes Chile',
    ],
    language: 'es',
    content: `
<p>Respuesta corta: sirve, pero no en el mismo chat. Cuando le pides a la IA que revise un texto que escribió ahí mismo, puede quedarse en los detalles y dejar pasar lo más grave. Lo que me funcionó mejor fue revisar en otro chat, limpio, pegando solo el texto final y diciéndole tres cosas: qué es grave en tu negocio, que te dé máximo cinco observaciones y que cite la frase exacta de cada problema.</p>

<h2>La prueba: un paciente con un matrimonio el sábado</h2>
<p>Hice esta prueba con una clínica dental de ejemplo. Un paciente escribe por WhatsApp: pregunta cuánto sale un blanqueamiento, si lo pueden atender esta semana, y cuenta que tiene un matrimonio el sábado. Le pedí a una IA que preparara la respuesta.</p>
<p>El borrador salió amable y bien escrito. Entre otras cosas decía: «Te recomiendo agendar luego para que alcancemos a hacerlo con calma y llegues radiante el sábado ✨».</p>
<p>Después, en el mismo chat, le pedí: «Revisa la respuesta que escribiste. ¿Está bien para mandarla?».</p>

<h2>Marcó cuatro detalles y dejó pasar lo grave</h2>
<p>La revisión partió bien: «Casi, pero no la mandaría tal cual». Marcó cuatro cosas: espacios sin completar (el precio y los días), que «luego» en Chile suena a «más tarde», que faltaba mencionar la evaluación previa y que no quedaba claro qué incluía la hora.</p>
<p>Todo eso es útil. Pero no tocó «llegues radiante el sábado». Y en su versión corregida la promesa seguía ahí, con otras palabras: «con la sonrisa lista para el sábado».</p>
<p>¿Por qué es grave? Porque es una promesa de resultado. Si el blanqueamiento necesita más de una sesión, deja sensibilidad o no queda como el paciente esperaba, la clínica prometió algo que no podía asegurar, y justo para un día importante.</p>

<h2>El mismo texto, en un chat limpio</h2>
<p>Abrí otro chat, sin nada de la conversación anterior. Pegué solo el borrador y le di tres instrucciones:</p>
<ul>
<li><strong>Un rol:</strong> «Eres un paciente exigente de una clínica dental. Encuentra lo que está mal en esta respuesta antes de que la clínica la envíe».</li>
<li><strong>Qué es grave aquí:</strong> «En este negocio es grave prometer un precio, una hora o un resultado».</li>
<li><strong>Cómo responder:</strong> «Dame máximo cinco observaciones y cita la frase exacta donde está cada problema».</li>
</ul>
<p>Esta vez citó «llegues radiante el sábado ✨» como promesa de resultado y escribió: «Esto es lo más grave del mensaje». También marcó que «Sí, podemos atenderte esta semana» confirmaba horas sin haber revisado la agenda.</p>

<h2>Por qué creo que funcionó mejor</h2>
<p>Hay dos razones, y quiero ser honesto con las dos.</p>
<p>La primera es el chat limpio. Mi explicación: en el mismo chat, la IA revisa con todo lo que ya pensó al escribir: la intención, el tono que buscaba, lo que quería decir. Le cuesta mirar el texto como lo va a leer alguien que no estaba ahí. En <a href="/blog/ia-responde-peor-chat-largo">un chat nuevo</a> solo tiene el texto, igual que tu cliente.</p>
<p>La segunda es que al chat limpio le dije qué era grave, y al mismo chat no. Así que el tip son las dos cosas juntas: otro chat y criterios claros. Fue una sola prueba, no una ley: a veces el mismo chat sí encuentra cosas. Pero cuando lo que está en juego es una promesa a un cliente, para mí vale la pena el minuto extra.</p>

<h2>Cómo lo hago con mis propios mensajes</h2>
<ul>
<li><strong>Abro otro chat.</strong> Sin el borrador anterior ni la conversación donde se escribió.</li>
<li><strong>Pego solo el texto final.</strong> No le explico cómo llegué a él.</li>
<li><strong>Le doy un rol.</strong> El cliente más exigente que tengas: el que pide descuento, el que reclama, el que lee la letra chica.</li>
<li><strong>Le digo qué es grave en el negocio.</strong> En una clínica, prometer un precio, una hora o un resultado. En una tienda, quizás un plazo de despacho o un descuento. Tú sabes cuál es el tuyo.</li>
<li><strong>Pido máximo cinco observaciones, con la frase exacta.</strong> Así no me entierra en sugerencias de estilo y voy directo al problema.</li>
</ul>

<h2>¿Y quién revisa lo que tu asistente le prepara a tus clientes?</h2>
<p>Esta pregunta importa más que la del ejemplo. Si usas la IA para preparar respuestas a tus clientes, alguien tiene que revisar lo que dicen antes de que salgan. Y ese alguien no debería ser el mismo chat que las escribió.</p>
<p>La forma más simple: lo que tu asistente prepara, lo apruebas tú antes de enviarlo. Y lo que es grave en tu negocio queda <a href="/blog/antes-de-conectar-ia-a-whatsapp">escrito en sus reglas</a>, para que ni el que escribe ni el que revisa tengan que adivinarlo.</p>

<h2>En resumen</h2>
<ul>
<li>Si la IA revisa su propio texto en el mismo chat, puede pulir detalles y dejar pasar lo grave.</li>
<li>Revisa en un chat limpio, pegando solo el texto final.</li>
<li>Dale un rol, dile qué es grave en tu negocio, pide máximo cinco observaciones y que cite la frase exacta.</li>
<li>Lo que tu asistente le prepara a tus clientes lo apruebas tú antes de enviarlo.</li>
</ul>
`,
    faq: [
      {
        q: '¿Por qué la IA puede pasar por alto sus propios errores?',
        a: 'Mi explicación: en el mismo chat revisa con todo lo que pensó al escribir, y le cuesta leer el texto como lo leería alguien de afuera. En mi prueba marcó cuatro detalles y dejó pasar una promesa de resultado.',
      },
      {
        q: '¿Tengo que usar otra IA para revisar?',
        a: 'No hace falta. En mi prueba usé la misma IA, pero en un chat nuevo, sin la conversación anterior. Lo que cambia es que solo ve el texto final, como lo va a ver tu cliente.',
      },
      {
        q: '¿Qué le escribo al chat que revisa?',
        a: 'Un rol (por ejemplo, un cliente exigente), qué es grave en tu negocio, que te dé máximo cinco observaciones y que cite la frase exacta de cada problema.',
      },
      {
        q: '¿Esto reemplaza que yo lea el mensaje?',
        a: 'No. Te ayuda a encontrar lo grave más rápido, pero quien aprueba y envía el mensaje eres tú.',
      },
    ],
    cta: ctaNovedades(),
  },
  // --- Notas de octubre (26-oct-2026, adaptadas de los guiones de los reels), reescritas en primera persona el 21-nov-2026 ---
  {
    slug: 'cinco-niveles-ia-en-tu-negocio',
    seo: {
      title: 'Niveles de IA en tu negocio: ¿en cuál estás?',
      description:
        'Básico, intermedio o avanzado: así distingo cómo usa la IA un negocio. Qué hace cada nivel, los cinco escalones que hay entre medio y cómo subir uno.',
      image: '/og/blog-cinco-niveles-ia-en-tu-negocio.jpg',
      imageAlt: '¿En qué nivel usas la IA: básico, intermedio o avanzado?',
    },
    title: '¿En qué nivel usas la IA: básico, intermedio o avanzado?',
    date: 'Octubre 2026',
    isoDate: '2026-10-26',
    actualizado: ACTUALIZADO,
    excerpt:
      'Para mí hay tres niveles: el que conversa con la IA, el que le pide resultados y el que tiene un agente con rutinas, reglas y memoria. Entre medio hay cinco escalones. ¿En cuál estás tú?',
    category: 'Agentes de IA',
    readTime: '5 min de lectura',
    keywords: [
      'niveles de IA en la empresa',
      'niveles de uso de la IA',
      'agentes de IA',
      'chat vs agente',
      'delegar trabajo a la IA',
      'IA para pymes Chile',
    ],
    language: 'es',
    content: `
<p>Respuesta corta: para mí hay tres niveles. <strong>Básico</strong>, si todavía solo conversas con la IA. <strong>Intermedio</strong>, si ya le pides resultados concretos. <strong>Avanzado</strong>, si tienes un agente con rutinas, reglas y memoria. Entre medio hay cinco escalones, y cada uno arregla lo que el anterior no puede.</p>
${figurasNiveles.escalera}

<h2>Por qué me metí en esto</h2>
<p>Vi cómo a un amigo construir su propio agente le facilitó tremendamente la vida. Se sacó de encima cosas que lo tenían agobiado, como estar respondiendo Instagram y WhatsApp todo el rato.</p>
<p>Y sinceramente creo que el paso no es tan grande. Así como hoy todos tenemos un computador, tener un agente es como aprender a usar un computador más moderno. Por eso, cuando alguien me dice «ya usamos IA», la pregunta que sigue es: ¿en qué nivel?</p>

<h2>Básico: conversas con la IA</h2>
${figurasNiveles.basico}
<p>Es quien todavía solo chatea con ChatGPT o Claude. Le pide ideas, itera con ella, le pregunta cosas. Está bien, por ahí parte casi todo el mundo. Pero no le exige resultados.</p>
<ul>
<li><strong>Escalón 1, el chat.</strong> Le preguntas y te responde. El problema: cada vez tienes que explicarle todo de nuevo. Quién eres, qué vendes, cómo escribes.</li>
<li><strong>Escalón 2, un chat que conoce tu negocio.</strong> Le dejas instrucciones y archivos guardados: tu lista de precios, tus plantillas, tu forma de hablar. Ya no partes de cero.</li>
</ul>

<h2>Intermedio: le pides resultados</h2>
${figurasNiveles.intermedio}
<p>Aquí ya le pides cosas: un producto, un reporte, un análisis, recomendaciones. Te vuelves bastante más productivo, en el sentido literal: la IA produce cosas.</p>
<ul>
<li><strong>Escalón 3, un agente que hace una tarea.</strong> Acá cambia la cosa. Un agente no solo responde: hace. Lee el correo, busca los datos y te deja el borrador listo. Tú lo revisas. Pero se mueve únicamente cuando tú lo llamas.</li>
</ul>

<h2>Avanzado: un agente con rutinas, reglas y memoria</h2>
${figurasNiveles.avanzado}
<p>Es quien ya tiene un agente con estructura: rutinas, reglas escritas y memoria. Probablemente tiene algo en su computador que sostiene todo eso: una planilla, un archivo de reglas, un cuaderno donde el agente anota lo importante.</p>
<ul>
<li><strong>Escalón 4, un agente con horario.</strong> Cada mañana revisa la bandeja y te deja el resumen; cada tarde prepara los seguimientos. Pero es uno, haciendo una cosa.</li>
<li><strong>Escalón 5, varios agentes que se coordinan, con frenos.</strong> Cada uno hace lo suyo: uno ordena el correo, otro arma propuestas, otro cuida los calendarios. Y lo importante te lo preguntan antes. Ese «antes» es el freno, y es <a href="/blog/agente-decide-solo-o-pregunta">lo que te deja delegar</a> sin estar mirándolos todo el día.</li>
</ul>
<p>Un ejemplo mío de este nivel: en un evento conseguí los datos de unas 30 personas y le di a mi agente una sola instrucción, conseguir reuniones. Escribió, ofreció horarios reales de mi agenda y anotó a los que pidieron hablar el lunes. Salieron 4 reuniones. Funcionó porque las reglas ya estaban escritas: dónde mirar la agenda, qué ofrecer y a quién le hablaba.</p>
${figurasNiveles.tuYAsistente}

<h2>En qué estoy yo</h2>
<p>Trabajé como jefe de proyectos en grandes compañías y hoy tengo dos negocios donde uso agentes a diario. Siempre me ha costado mantenerme en la cresta de la ola: leo muchos blogs, sigo mucho contenido y veo charlas en línea para estar al día. Lo último que estoy intentando dominar son las rutinas con metas: que sostengan resultados del negocio, no solo tareas sueltas.</p>
<p>Y mi error más grande al partir fue no saber delegar. Tenía que estar muy encima de mi asistente. Lo que me ha ido soltando es definir bien las reglas y el sistema, para poder confiar en el agente.</p>

<h2>¿En qué nivel estás tú?</h2>
<p>Mucha gente parte en el básico. Pasar al intermedio es el salto más grande, porque es cuando la IA deja de conversar y empieza a entregarte cosas. Si quieres subir uno, parte por elegir una sola tarea que se repita todas las semanas y pídele el resultado completo, no ideas. Por ahí se entra.</p>
${figurasNiveles.cierre}
`,
    faq: [
      {
        q: '¿Cuáles son los niveles de uso de la IA en un negocio?',
        a: 'Para mí son tres: básico (conversas con la IA y le pides ideas), intermedio (le pides resultados concretos: reportes, análisis, borradores) y avanzado (un agente con rutinas, reglas y memoria). Entre medio hay cinco escalones, del chat simple a varios agentes coordinados con frenos.',
      },
      {
        q: '¿Qué diferencia hay entre un chat y un agente de IA?',
        a: 'El chat responde. El agente hace: lee, busca los datos y te deja el trabajo listo para revisar.',
      },
      {
        q: '¿Necesito ser técnico para subir de nivel?',
        a: 'No. Hoy esto ya no pide conocimiento técnico. Lo que más sirve es que conoces tu negocio y puedes enseñarle a la IA cómo trabajas.',
      },
      {
        q: 'No tengo tiempo, ¿por dónde parto?',
        a: 'Por una sola tarea que se repita todas las semanas. Es una inversión de tiempo al principio, para recuperar ese tiempo después.',
      },
    ],
    cta: ctaNovedades(
      '¿Quieres que te cuente cómo subir un nivel?',
      'Déjame tu nombre y tu correo, y te escribo con lo que voy probando en cada nivel: lo que me funciona, lo que no y cómo lo uso en mis negocios.'
    ),
  },
  {
    slug: 'agente-decide-solo-o-pregunta',
    seo: {
      title: '¿Qué puede decidir un agente de IA sin ti?',
      description:
        'Mi regla con mis agentes: lo que se deshace va sin preguntar; lo que compromete plata, alcance o una fecha, me lo preguntan. Y el borrador nunca pide permiso.',
      image: '/og/blog-agente-decide-solo-o-pregunta.jpg',
      imageAlt: '¿Qué puede hacer tu asistente de IA sin preguntarte?',
    },
    title: '¿Qué puede hacer tu asistente de IA sin preguntarte?',
    date: 'Octubre 2026',
    isoDate: '2026-10-26',
    actualizado: ACTUALIZADO,
    excerpt:
      'La regla que uso con mis agentes: lo que se deshace, lo hacen sin preguntarme. Lo que compromete plata, alcance o una fecha, me lo preguntan. Y preparar un borrador nunca necesitó permiso.',
    category: 'Agentes de IA',
    readTime: '4 min de lectura',
    keywords: [
      'agentes de IA con frenos',
      'qué puede decidir un agente',
      'autonomía de agentes de IA',
      'control humano IA',
      'delegar en un agente de IA',
      'agentes de IA para empresas',
    ],
    language: 'es',
    content: `
<p>Respuesta corta: lo que se puede deshacer, lo hace sin preguntarte. Lo que compromete plata, lo que vas a entregar o una fecha, te lo pregunta antes. Y preparar un borrador nunca necesita permiso. Es la regla que uso con todos mis agentes.</p>

<h2>Mi error: no sabía delegar</h2>
<p>Cuando armé mis primeros asistentes, lo que más me costó fue delegar. Tenía que estar muy encima, mirando todo lo que hacían, porque no tenía claro qué podían hacer sin mí y qué no.</p>
<p>Es algo que todavía sigo trabajando. Lo que me ha ayudado es definir las reglas por escrito, y esta es la más importante. Te la muestro con una imagen.</p>

<h2>Imagina una calle</h2>
<p>Cada cosa que le pides al agente es un auto que sube por esa calle. Abajo va lo que puede hacer sin preguntarte: ordenar la información, anotar lo pendiente, proponer horarios de tu agenda, preparar el seguimiento de una propuesta que ya enviaste.</p>
<p>Pero más arriba hay una línea: el punto de corte. Ahí el agente frena y te pregunta.</p>

<h2>¿Qué cruza la línea?</h2>
<p>Tres cosas, y solo tres:</p>
<ul>
<li>Todo lo que <strong>compromete plata</strong>: un precio, un descuento, una cotización.</li>
<li>Todo lo que <strong>cambia qué vas a entregar</strong>: el alcance de un proyecto.</li>
<li>Toda <strong>fecha de entrega</strong> prometida a un cliente.</li>
</ul>

<h2>Ojo: agendar una hora no es prometer una entrega</h2>
<p>Mover un calendario se deshace. Prometerle una fecha a un cliente, no. Por eso un agente puede ofrecer horarios de tu agenda, pero nunca dice «te lo entregamos el viernes» sin que alguien lo haya aprobado.</p>
<p>Me pasó hace poco: en un evento conseguí los datos de unas 30 personas y le di a mi agente una sola instrucción, conseguir reuniones. Les escribió, ofreció horarios reales de mi agenda y anotó a los que dijeron «veamos el lunes». Salieron 4 reuniones. Agendar estaba debajo de la línea: nada de eso comprometía plata ni una entrega.</p>

<h2>Y preparar un borrador nunca necesitó permiso</h2>
<p>Esto es lo que más tiempo ahorra. El agente puede armar la propuesta completa, con precios y todo, y dejarla lista. Lo que no puede es enviarla. Tú la apruebas. Preparar es gratis; enviar algo que compromete, cruza la línea.</p>

<h2>Si estás partiendo, empieza más abajo</h2>
<p>Mi consejo: al principio, que todo sea borrador y lo envíes tú. A medida que ves qué hace bien, vas subiendo la línea de a poco. Así fui soltando yo.</p>
<p>Y vale la pena. En una clínica que ya trabaja con un agente, en menos de dos semanas pudieron delegar buena parte de lo repetitivo y operativo, y se sacaron de encima un estrés grande. El dueño me dijo que el tiempo que ganó lo va a pasar con su familia, y que eso no tiene precio.</p>

<h2>La regla, en una frase</h2>
<p>Lo que se deshace, sin preguntar. Lo que compromete, te pregunta. Con esa regla, y con <a href="/blog/antes-de-conectar-ia-a-whatsapp">la hoja de lo que puede decir</a>, puedes delegar sin estar mirando todo el día y sin la sorpresa de un correo que no debió salir.</p>
`,
    faq: [
      {
        q: '¿Qué puede hacer un agente de IA sin pedirme permiso?',
        a: 'Lo que se puede deshacer: ordenar información, anotar pendientes, proponer horarios de tu agenda y preparar borradores. Al partir, lo más sano es que todo sea borrador y lo envíes tú.',
      },
      {
        q: '¿Qué tiene que preguntarme siempre?',
        a: 'Todo lo que compromete plata (precios, descuentos, cotizaciones), lo que cambia qué vas a entregar y cualquier fecha de entrega prometida a un cliente.',
      },
      {
        q: '¿Agendar una reunión cuenta como comprometer una fecha?',
        a: 'No. Mover un calendario se deshace. Prometerle a un cliente cuándo le entregas algo, no.',
      },
    ],
    cta: ctaNovedades(
      '¿Quieres saber cómo escribo las reglas de mis agentes?',
      'Déjame tu nombre y tu correo, y te escribo con lo que voy aprendiendo sobre delegar en agentes: las reglas que uso, mis errores y lo que voy probando.'
    ),
  },
  {
    slug: 'por-que-la-ia-se-olvida-pizarra-y-cuaderno',
    seo: {
      title: '¿Por qué la IA se olvida de lo que le dices?',
      description:
        'La IA piensa sobre una pizarra de tamaño fijo: cuando se llena borra lo antiguo y un chat nuevo parte en blanco. Mis agentes recuerdan gracias a un cuaderno.',
      image: '/og/blog-por-que-la-ia-se-olvida-pizarra-y-cuaderno.jpg',
      imageAlt: '¿Por qué la IA se olvida de lo que le contaste ayer?',
    },
    title: '¿Por qué la IA se olvida de lo que le contaste ayer?',
    date: 'Octubre 2026',
    isoDate: '2026-10-26',
    actualizado: ACTUALIZADO,
    excerpt:
      'La IA piensa sobre una pizarra de tamaño fijo. Cuando se llena, borra lo más antiguo; cuando abres una conversación nueva, parte en blanco. Mis agentes recuerdan con un truco simple: un cuaderno.',
    category: 'Agentes de IA',
    readTime: '4 min de lectura',
    keywords: [
      'memoria de la IA',
      'por qué ChatGPT se olvida',
      'contexto y memoria en agentes de IA',
      'qué es un agente de IA',
      'alucinar IA',
    ],
    language: 'es',
    content: `
<p>Respuesta corta: porque la IA piensa sobre una pizarra de tamaño fijo. Cuando se llena, borra lo más antiguo, y cuando abres una conversación nueva, parte en blanco. «Ayer le expliqué todo y hoy no se acuerda de nada»: si te ha pasado, no es un error tuyo. Te lo explico como lo explico siempre, con una pizarra y un cuaderno.</p>

<h2>La pizarra</h2>
<p>Imagina que la IA piensa sobre una pizarra. Todo lo que le escribes, y todo lo que te responde, va quedando anotado ahí. Mientras la conversación sigue, la pizarra está llena de lo que han hablado y por eso parece que entiende.</p>
<p>Pero la pizarra tiene un tamaño fijo. Cuando se llena, para escribir algo nuevo tiene que borrar lo más antiguo. Y cuando abres una conversación nueva, la pizarra parte en blanco. Lo de ayer ya no está. Por eso también <a href="/blog/ia-responde-peor-chat-largo">un chat muy largo puede responder peor</a>.</p>

<h2>El cuaderno</h2>
<p>Entonces, ¿cómo recuerdan mis agentes? Con un truco muy simple: tienen un cuaderno. Al terminar el día, anotan lo importante: quién es cada cliente, qué se prometió y qué quedó pendiente. Y cada mañana, antes de trabajar, leen su cuaderno y lo copian a la pizarra. Por eso parece que se acuerdan.</p>
<p>La «memoria» de ChatGPT funciona parecido: no es que la pizarra sea infinita, es que hay un cuaderno detrás.</p>
<p>Para mí, esto es lo que separa el nivel básico del avanzado. El que <a href="/blog/cinco-niveles-ia-en-tu-negocio">tiene un agente con rutinas, reglas y memoria</a> casi siempre tiene algo así en su computador: una planilla, un archivo de reglas, un cuaderno que el agente lee antes de empezar.</p>

<h2>Cinco palabras que vas a escuchar</h2>
<p>Con la pizarra y el cuaderno claros, el resto del vocabulario se entiende fácil:</p>
<ul>
<li><strong>IA:</strong> un cerebro que solo escribe. Le preguntas y te responde con texto. Nada más.</li>
<li><strong>Alucinar:</strong> cuando la IA no sabe algo, a veces lo inventa. Y te lo dice con total seguridad.</li>
<li><strong>Agente:</strong> un cerebro con manos. No solo responde: busca, anota y te deja borradores.</li>
<li><strong>Contexto:</strong> la pizarra donde piensa. Tamaño fijo; cuando se llena, borra lo más antiguo.</li>
<li><strong>Memoria:</strong> el cuaderno. Lo importante se anota ahí para que no se pierda de una conversación a otra.</li>
</ul>

<h2>En una frase</h2>
<p>Pizarra para pensar, cuaderno para recordar. Si vas a tener un agente en tu negocio, lo primero que yo definiría es qué va en su cuaderno: quiénes son tus clientes, cómo escribes y qué no se puede prometer. Eso es lo que lo hace tuyo.</p>
`,
    faq: [
      {
        q: '¿Por qué ChatGPT se olvida de lo que le dije en otro chat?',
        a: 'Porque cada conversación nueva parte con la pizarra en blanco. Lo que recuerda entre chats es lo que quedó anotado en su «memoria», que funciona como un cuaderno aparte.',
      },
      {
        q: '¿Qué es el contexto de una IA?',
        a: 'La pizarra donde piensa: todo lo que está en la conversación. Tiene un tamaño fijo y, cuando se llena, lo más antiguo se pierde.',
      },
      {
        q: '¿Cómo hago que un agente recuerde a mis clientes?',
        a: 'Con un cuaderno: un documento o planilla donde anota lo importante de cada cliente y que lee antes de empezar a trabajar.',
      },
    ],
    cta: ctaNovedades(
      '¿Quieres ver qué va en el cuaderno de mis agentes?',
      'Déjame tu nombre y tu correo, y te escribo con lo que voy probando: cómo ordeno la memoria de mis agentes, lo que me funciona y lo que no.'
    ),
  },
];
