import type { BlogPost } from './blog-posts';

/*
 * Blog de la marca «Álvaro Villena IA» (20-nov-2026). Las 3 primeras notas salen de reels que ya pasaron por el revisor:
 *   - chat-largo           → ia-responde-peor-chat-largo
 *   - revisor-chat-limpio  → ia-revisa-lo-que-escribio
 *   - pc-lo-que-nadie-dice → antes-de-conectar-ia-a-whatsapp (va primero en el índice: es el único que lleva al esqueleto)
 * Fuentes: ~/.claude/marca-alvaro/guiones/viernes-20nov-3-piezas-2026-11-19.md, ~/.claude/ig-alvaro/captions/<pieza>.txt y las
 * pruebas reales en ~/.claude/youtube-alvaro/demos/{chat-largo,revisor-limpio}/ (19-nov-2026, negocios de ejemplo).
 * Fuente externa abierta el 20-nov-2026: Chroma, «Context Rot» (14-jul-2025, 18 modelos).
 * Límites: sin precio, «Taller en vivo», sin hora de apertura del jueves 26, sin «automático»/«responde solo»/«24/7» y afines.
 * SEO (20-nov, pedido de Álvaro): `seo` con <title> corto, description e imagen OG propia (public/og/blog-<slug>.jpg, solo texto);
 * enlaces internos solo entre estas 3 notas, envolviendo palabras ya aprobadas por el revisor.
 * Un solo llamado por nota (`cta`): BlogPostPage no muestra el WhatsApp de «diagnóstico» cuando la nota trae `cta`.
 * El link a /lista lleva solo ?src=blog-<slug> (lo que /lista registra; UTM en un link interno abriría otra sesión en GA4).
 * /esqueleto no registra src: ahí va UTM, como en app/lista/textos.ts.
 */

export const ctaTaller = (
  slug: string,
  texto = 'En vivo, armamos juntos el asistente de IA de tu negocio, con sus reglas en una hoja.'
): NonNullable<BlogPost['cta']> => ({
  kicker: 'Taller en vivo',
  titulo: 'Arma el asistente de IA de tu negocio',
  texto,
  detalle: 'Miércoles 2 de diciembre · 17:00 de Chile. Las inscripciones abren el jueves 26: entra a la lista para enterarte primero.',
  boton: 'Ver el taller y entrar a la lista',
  href: `/lista?src=blog-${slug}`,
});

export const notasMarca: BlogPost[] = [
  {
    slug: 'antes-de-conectar-ia-a-whatsapp',
    seo: {
      title: 'Asistente de IA en WhatsApp: qué puede decir',
      description:
        'Antes de usar la IA para responder tu WhatsApp, escribe una hoja: lo que tu asistente puede decir, lo que no y qué hace cuando no sabe. Así no inventa.',
      image: '/og/blog-antes-de-conectar-ia-a-whatsapp.jpg',
      imageAlt: 'Antes de usar la IA para responder tu WhatsApp, escribe qué puede decir tu asistente y qué no',
    },
    title: 'Antes de usar la IA para responder tu WhatsApp: escribe qué puede decir tu asistente y qué no',
    date: '20 de noviembre de 2026',
    isoDate: '2026-11-20',
    excerpt:
      'Conectar no es contestar bien. Si tu asistente no sabe nada de tu negocio, adivina. Antes de conectar nada, escribe su hoja: lo que puede decir, lo que no y qué hace cuando no sabe.',
    category: 'Agentes de IA',
    readTime: '4 min de lectura',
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
<p>Según tu rubro, aquí entran también los reclamos, los precios especiales y cualquier cosa que comprometa plata o una fecha.</p>

<h2>Y qué hace cuando no sabe</h2>
<p>La tercera parte de la hoja es la más simple: qué pasa cuando la pregunta no está escrita. La respuesta sana es que esa conversación pasa por ti. Por ejemplo: «Déjame confirmarlo y te respondo». Mejor un cliente que espera una respuesta que uno que recibió un «sí» que no podías cumplir.</p>
<p>Al partir, lo más seguro es que el asistente te prepare las respuestas y <a href="/blog/ia-revisa-lo-que-escribio">tú las revises antes de enviarlas</a>. Con el tiempo vas viendo qué preguntas maneja bien y dónde le falta información a la hoja.</p>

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
        a: 'No. Es un documento con tus respuestas y tus reglas, escrito con tus palabras.',
      },
    ],
    cta: ctaTaller(
      'antes-de-conectar-ia-a-whatsapp',
      'En vivo, escribimos juntos la hoja del asistente de IA de tu negocio: lo que puede decir, lo que no y cuándo la conversación pasa por ti.'
    ),
  },
  {
    slug: 'ia-responde-peor-chat-largo',
    seo: {
      title: '¿La IA te responde peor en un chat largo?',
      description:
        'La IA vuelve a leer toda la conversación cada vez que le escribes. En un chat de semanas se mezclan reglas viejas. Qué hacer: resumen, chat nuevo y revisar.',
      image: '/og/blog-ia-responde-peor-chat-largo.jpg',
      imageAlt: '¿Semanas en el mismo chat con la IA? Puede que por eso te responda peor',
    },
    title: 'Si llevas semanas en el mismo chat con la IA, puede que por eso te responda peor',
    date: '20 de noviembre de 2026',
    isoDate: '2026-11-20',
    excerpt:
      'Cada vez que le escribes, la IA vuelve a leer toda la conversación. En un chat de semanas se mezclan reglas vigentes con reglas viejas. La salida: pídele un resumen de lo vigente, léelo y pégalo en un chat nuevo.',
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
<p>Respuesta corta: puede pasar. Cada vez que le escribes, la IA vuelve a leer la conversación completa antes de responder. En un chat de semanas, buena parte de lo que lee ya no sirve: precios viejos, reglas que cambiaste, temas sueltos. Lo importante se le mezcla con lo que ya no vale. La salida es simple: pídele un resumen de lo vigente, léelo con calma y pégalo en un chat nuevo.</p>

<h2>Por qué un chat largo puede responder peor</h2>
<p>Un chat con ChatGPT, Claude o cualquier otra IA no funciona como una persona que se acuerda de todo. Cada respuesta se escribe leyendo lo que está en la conversación. Eso incluye tu primer mensaje de hace tres semanas, la idea de nombre para un producto, el correo al proveedor y la regla que corregiste ayer.</p>
<p>Imagina que tienes una pastelería y usas el mismo chat para todo. La primera semana le diste los precios de las tortas. La segunda los subiste. Le dijiste que los domingos no despachas y después que sí, pero solo pedidos grandes. Entre medio le pediste posts para Instagram, una lista de compras y un cálculo de costos.</p>
<p>Para la IA, todo eso sigue ahí. El precio viejo y el nuevo. El «domingo no» y el «domingo sí». Cuando le pides una respuesta para un cliente, tiene que adivinar cuál de las dos versiones manda.</p>

<h2>No es que se canse: va cargando basura</h2>
<p>Es tentador pensar que la IA «se cansa» en un chat largo. No es eso. Lo que pasa es que la conversación se llena de cosas que ya no valen, y lo importante se pierde entre ellas.</p>
<p>Hay dos cosas más. Según la app que uses, cuando el chat es muy largo puede ir dejando afuera lo más antiguo, que a veces es justo donde le explicaste cómo es tu negocio. Y hay investigación que apunta en la misma dirección: un estudio de Chroma de julio de 2025 probó 18 modelos de IA y encontró que su rendimiento baja a medida que el texto que leen es más largo, incluso en tareas simples. En una de sus pruebas, con historiales de chat, a los modelos les fue mejor cuando leían solo la parte que importaba que cuando leían la conversación entera (<a href="https://www.trychroma.com/research/context-rot" target="_blank" rel="noopener noreferrer">el estudio, en inglés</a>).</p>

<h2>Qué hacer: resumen, chat nuevo y a seguir</h2>
<p>No tienes que empezar de cero ni volver a explicarle todo. Son tres pasos:</p>
<ul>
<li><strong>Pídele un resumen de lo vigente.</strong> Algo así: «Resume en 10 líneas lo que acordamos y las reglas que te di, para pegarlo en un chat nuevo. Solo las reglas vigentes».</li>
<li><strong>Lee el resumen antes de usarlo.</strong> Corrige lo que esté mal y borra lo que tú no le diste.</li>
<li><strong>Abre un chat nuevo y pega el resumen como primer mensaje.</strong> Desde ahí sigues trabajando con lo que vale. Ojo: si tu app tiene la «memoria» activada, puede traer datos de chats anteriores; revisa ahí también que no queden precios o reglas viejas.</li>
</ul>

<h2>Ojo: el resumen también hay que leerlo</h2>
<p>Hice esta prueba con una conversación de ejemplo de una pastelería: tres semanas de chat, escritas por nosotros, con reglas que iban cambiando. Le pedí a una IA el resumen.</p>
<p>Lo bueno: dejó fuera los precios viejos y la regla de «domingo no», que ya no aplicaban. Lo que hay que mirar: agregó por su cuenta una regla que nunca le di. Fue honesta y lo dijo en una nota al final, pero si hubiera copiado y pegado sin leer, esa regla habría pasado al chat nuevo como si fuera mía.</p>
<p>Por eso el segundo paso no es opcional. Un minuto leyendo el resumen te evita seguir trabajando con una regla que no pusiste.</p>

<h2>¿Cada cuánto conviene abrir un chat nuevo?</h2>
<p>No hay un número mágico. Estas son señales de que ya toca:</p>
<ul>
<li>Te responde con un precio, un horario o una regla que ya cambiaste.</li>
<li>Tienes que repetirle cosas que ya le habías dicho.</li>
<li>El chat mezcla temas que no tienen nada que ver: clientes, Instagram, proveedores, cuentas.</li>
</ul>
<p>Un buen hábito es tener un chat por tema y cerrar cada semana con un resumen. Lo que usas siempre, como tus precios o tu forma de escribir, guárdalo en un documento aparte y pégalo cuando lo necesites.</p>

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
    cta: ctaTaller(
      'ia-responde-peor-chat-largo',
      'En vivo, armamos juntos el asistente de IA de tu negocio, con sus reglas en una hoja y no perdidas en un chat.'
    ),
  },
  {
    slug: 'ia-revisa-lo-que-escribio',
    seo: {
      title: '¿Sirve que la IA revise su propio texto?',
      description:
        'Si la IA revisa su propio texto en el mismo chat, puede dejar pasar lo grave. Cómo revisar en un chat limpio: rol, qué es grave, cinco observaciones y la frase.',
      image: '/og/blog-ia-revisa-lo-que-escribio.jpg',
      imageAlt: 'Si la IA revisa lo que ella misma escribió, puede dejar pasar lo grave',
    },
    title: 'Si le pides a la IA que revise lo que ella misma escribió, te puede dejar pasar lo grave',
    date: '20 de noviembre de 2026',
    isoDate: '2026-11-20',
    excerpt:
      'Le pedí a una IA que revisara su propia respuesta para un paciente: marcó cuatro detalles y dejó pasar una promesa de resultado. En un chat limpio, con tres instrucciones claras, la encontró. Así se hace.',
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
<p>Respuesta corta: puede pasar. Cuando le pides a la IA que revise un texto que escribió en el mismo chat, puede quedarse en los detalles y dejar pasar lo más grave. Lo que funcionó mejor en mi prueba fue revisar en otro chat, limpio, pegando solo el texto final y diciéndole tres cosas: qué es grave en tu negocio, que te dé máximo cinco observaciones y que cite la frase exacta de cada problema.</p>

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
<p>Hay dos razones, y conviene ser honesto con las dos.</p>
<p>La primera es el chat limpio. Mi explicación: en el mismo chat, la IA revisa con todo lo que ya pensó al escribir: la intención, el tono que buscaba, lo que quería decir. Le cuesta mirar el texto como lo va a leer alguien que no estaba ahí. En <a href="/blog/ia-responde-peor-chat-largo">un chat nuevo</a> solo tiene el texto, igual que tu cliente.</p>
<p>La segunda es que al chat limpio le dije qué era grave, y al mismo chat no. Así que el tip son las dos cosas juntas: otro chat y criterios claros. Fue una sola prueba, no una ley: a veces el mismo chat sí encuentra cosas. Pero cuando lo que está en juego es una promesa a un cliente, vale la pena el minuto extra.</p>

<h2>Cómo hacerlo con tus propios mensajes</h2>
<ul>
<li><strong>Abre otro chat.</strong> Sin el borrador anterior ni la conversación donde se escribió.</li>
<li><strong>Pega solo el texto final.</strong> No le expliques cómo llegaste a él.</li>
<li><strong>Dale un rol.</strong> El cliente más exigente que tengas: el que pide descuento, el que reclama, el que lee la letra chica.</li>
<li><strong>Dile qué es grave en tu negocio.</strong> En una clínica, prometer un precio, una hora o un resultado. En una tienda, quizás un plazo de despacho o un descuento. Tú sabes cuál es el tuyo.</li>
<li><strong>Pide máximo cinco observaciones, con la frase exacta.</strong> Así no te entierra en sugerencias de estilo y vas directo al problema.</li>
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
    cta: ctaTaller(
      'ia-revisa-lo-que-escribio',
      'En vivo, armamos juntos el asistente de IA de tu negocio, con reglas escritas sobre lo que nunca debe prometer.'
    ),
  },
];
