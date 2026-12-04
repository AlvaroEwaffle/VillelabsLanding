import type { BlogPost } from './blog-posts';

/*
 * Blog del 2-dic-2026 · versión escrita por Álvaro (docx por WhatsApp, 1-dic 09:55), con esquemas e ilustraciones pixel
 * (pedido suyo 1-dic 11:18). Todo el CSS va bajo `.th`. Visto de Álvaro por WhatsApp 1-dic 11:22 («aprobado»).
 * Cierre: caja del curso por correo (cta.cursoCorreo).
 */
const CSS = `<style>.th{color:#e2e8f0;font-size:1.0625rem;line-height:1.55}.th *{box-sizing:border-box}.blog-content .th p,.blog-content .th ul li{color:#cbd5e1;font-weight:400;font-size:1.0625rem}.blog-content .th h2{font-weight:600;color:#fff}.th figure{margin:18px 0}.th .qq b{margin:0}.th .fl em{display:block}@media(min-width:720px){.th .du{grid-template-columns:2fr 1fr}.th .t{grid-template-columns:repeat(auto-fit,minmax(200px,1fr))}.th .chat{max-width:560px}}.th a{color:#7dd3fc;text-decoration:underline}.th .chat{margin:18px 0;border-radius:16px;border:1px solid #2b4686;background:#0b1430;overflow:hidden}.th figcaption{padding:9px 14px;font-size:14px;font-weight:700}.th .mal figcaption{background:#3a1226;color:#ff9cc0}.th .bien figcaption{background:#0d3a35;color:#7be3c9}.th .caja{padding:14px;display:grid;gap:8px}.th .b{background:#1c2c57;border-radius:14px 14px 14px 4px;padding:10px 13px;font-size:16px;line-height:1.45}.th .bien .b{background:#164a43}.th .il{margin:24px 0;display:block}.th .il img{border-radius:14px;height:auto;display:block;width:100%;image-rendering:pixelated}.th .q{display:grid;gap:10px;margin:18px 0}.th .q div{display:flex;gap:14px;align-items:center;background:#ffffff0a;border:1px solid #ffffff1f;border-left:4px solid #5fb2dd;border-radius:12px;padding:13px 15px}.th .q i{font:800 26px/1 ui-monospace,Menlo,monospace;color:#ff8fbd;flex:none;width:30px}.th .q b{color:#fff;display:block;line-height:1.3}.th .q span{font-size:16px;color:#cbd5e1;display:block}.th .an .b{position:relative}.th .et{display:block;font-size:14px;font-weight:700;margin-top:5px}.th .mal .et{color:#ff9cc0}.th .bien .et{color:#7be3c9}.th .du{display:grid;gap:14px;margin:18px 0}.th .du>div{border:1px solid #2b4686;border-radius:14px;padding:14px;background:#0b1430}.th .du b{color:#fff;display:block;margin-bottom:8px}.th .pts{display:flex;flex-wrap:wrap;gap:4px}.th .pts i{width:9px;height:9px;background:#33466f}.th .pts i.on{background:#ff3d8b;box-shadow:0 0 0 2px #ff8fbd}.th .g i.on{background:#3ad6ad;box-shadow:0 0 0 2px #bff5e5}.th .fl{margin:18px 0;display:grid;justify-items:center;gap:4px}.th .fl div{width:100%;border:1px solid #ffffff1f;border-left:4px solid var(--c);background:#ffffff0a;border-radius:12px;padding:12px 15px}.th .fl b{color:var(--c);display:block}.th .fl span{font-size:16px;color:#cbd5e1}.th .fl em{font-style:normal;color:#94a3b8;font-size:20px;line-height:1}.th .t{display:grid;gap:10px;margin:16px 0}.th .t div{border-top:4px solid var(--c);background:#ffffff0a;border-radius:12px;padding:12px 15px}.th .t b{color:#fff}.th .t span{display:block;font-size:16px;color:#cbd5e1}.th .cap{font-size:15px;color:#94a3b8;margin:-6px 0 18px}.th .cp{border:1px dashed #5fb2dd;border-radius:14px;background:#0b1a33;padding:14px;margin:16px 0}.th .cp b{color:#7dd3fc;display:block;font-size:14px;margin-bottom:6px}</style>`;

const CONTENIDO = `<div class="th">
<div class="il"><img src="/blog/toque-humano/1.webp" alt="Álvaro frente a un mensaje que es una muralla de texto" width="1080" height="660" ></div>
<p>Llevo algunos meses delegando a mis agentes la prospección en frío vía plataformas como WhatsApp, Instagram o LinkedIn. Más de un error me ha costado que se cayeran posibles oportunidades, y aquí te los cuento para que te ahorres días de trabajo y frustraciones.</p><p><b style="color:#fff">Un buen mensaje en frío se lee en diez segundos, muestra un resultado y pide un paso chico.</b></p><p>En corto: para revisar lo que escriben mis agentes de IA, uso tres preguntas.</p>
<div class="q"><div><i>1</i><span class="qq"><b>¿Se lee en diez segundos?</b></span></div><div><i>2</i><span class="qq"><b>¿Destaca los resultados y beneficios que el cliente puede obtener?</b></span></div><div><i>3</i><span class="qq"><b>¿Pide muestra de interés?</b></span></div></div>
<h2>Prospección en frío: lo que encontré cuando me senté a leer</h2>
<p>Hace poco me senté a leer, uno por uno, los mensajes que mis agentes IA le estaban mandando a la gente. Me dio vergüenza.</p>
<figure class="chat an mal"><figcaption>Antes · lo que mandaban (algunos datos cambiados)</figcaption><div class="caja"><div class="b">Hola, ¿cómo estás? Somos la empresa ABCDE, una plataforma chilena de fidelización para restaurantes. Ya hay miles de clientes registrados que suman puntos y reciben beneficios en los negocios que trabajan con nosotros.<br><br>¿Te gustaría ver una demo corta para tu restaurante en Ñuñoa? Son 30 minutos, cuando te acomode.<br><br>También incluye agenda de reservas online, recordatorios de cumpleaños de tus clientes, avisos de puntos por WhatsApp y un chatbot para WhatsApp e Instagram que responde y agenda a tus clientes. La reunión la hace nuestro equipo de trabajo, directamente contigo y sin compromiso. Tenemos 3 planes: A, B y C (www.abcde.cl), y si necesitas algo a medida (web, app o campañas), también lo vemos.<br><br>Si prefieres que no te escribamos más, respóndenos «no» y no te volvemos a contactar.</div><span class="et">✗ Se queda hablando de nosotros</span><span class="et">✗ Pide una reunión en el primer mensaje</span><span class="et">✗ Una muralla de funciones</span></div></figure>
<p>El problema no eran los agentes. Les había pedido que escribieran, pero no les había enseñado cómo escribo yo. Es el mismo error que me costó al armar mis primeros agentes: no saber delegar. Delegar no es soltar; es escribir las reglas primero y revisar lo que sale.</p><p>Así que les pedí que mejoraran el flujo de mensajes, y después lo ajusté con mis palabras:</p>
<figure class="chat an bien"><figcaption>Después · el mensaje que subió las respuestas</figcaption><div class="caja"><div class="b">Hola NOMBRE, ¿cómo estás? Somos Fidelidapp, y ayudamos a restaurantes como el tuyo en LUGAR a conocer a sus clientes y lograr que vuelvan una y otra vez.<span class="et">✓ Se presenta y pasa a su negocio</span></div><div class="b">En los negocios que hemos implementado nuestra solución, hemos visto como 1 de cada 2 clientes que se registra vuelve.<span class="et">✓ Un resultado</span></div><div class="b">¿Te muestro un ejemplo de cómo se vería en tu restaurante? Dime «ok» y te lo envío 🙂 (si prefieres que no te escribamos, responde «no»).<span class="et">✓ Pide permiso, no una reunión</span></div></div></figure>
<div class="du"><div><b>Antes: respondía con interés 1 de cada 300</b><div class="pts" role="img" aria-label="1 de 300"><i class="on"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div><div><b>Después: responde 1 de cada 15</b><div class="pts g" role="img" aria-label="1 de 15"><i class="on"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div></div><div class="cap">Cada cuadrado es una persona contactada. Ojo: el primer dato cuenta a quienes respondieron con interés y el segundo a quienes respondieron, así que no miden exactamente lo mismo.</div>
<div class="il"><img src="/blog/toque-humano/2.webp" alt="Álvaro y su asistente revisan tres preguntas" width="1080" height="660" loading="lazy"></div>
<h2>Pregunta 1: ¿se lee en diez segundos?</h2>
<p>Si es más largo, nadie lo termina. La persona lo abre en el celular, entre dos cosas, y decide en segundos si sigue leyendo. Lo que hace falta es poco:</p>
<div class="fl"><div style="--c:#5fb2dd"><b>Quién eres</b></div><em>+</em><div style="--c:#5fb2dd"><b>Por qué le escribes a esa persona</b></div><em>+</em><div style="--c:#5fb2dd"><b>Qué le ofreces</b></div></div>
<p>El resto puede esperar a que responda.</p>
<h2>Pregunta 2: ¿habla de lo que gana la otra persona, o de mí y de mi producto?</h2>
<p>Si el mensaje se queda en ti, la otra persona no encuentra por qué seguir leyendo. Uso un caso inventado: una banquetería, por la fiesta de fin de año de una empresa.</p>
<figure class="chat an mal"><figcaption>Antes · ejemplo inventado</figcaption><div class="caja"><div class="b">Somos una empresa con mucha experiencia, trabajamos con productos de primera calidad…<span class="et">✗ Habla de mí</span></div></div></figure>
<figure class="chat an bien"><figcaption>Después · ejemplo inventado</figcaption><div class="caja"><div class="b">Si la fiesta de tu equipo todavía no tiene comida, te armo dos menús según cuántos son.<span class="et">✓ Le resuelve una tarea</span></div></div></figure>
<h2>Pregunta 3: ¿qué pide al final?</h2>
<p>Pedir una reunión en el primer mensaje es como pedirle matrimonio a alguien en la primera cita. La persona no te conoce, y le estás pidiendo media hora de su agenda.</p>
<div class="t"><div style="--c:#ff8fbd"><b>«¿Podemos agendar una reunión esta semana?»</b><span>Le cuesta media hora.</span></div><div style="--c:#3ad6ad"><b>«¿Te los mando?»</b><span>Le cuesta dos segundos.</span></div></div>
<div class="il"><img src="/blog/toque-humano/3.webp" alt="Un mensaje corto que recibe un OK" width="1080" height="660" loading="lazy"></div>
<p>El mensaje completo, ya revisado:</p>
<figure class="chat an bien"><figcaption>Ejemplo inventado</figcaption><div class="caja"><div class="b">Hola Carolina, soy Pedro, nos conocimos en la feria del jueves.<span class="et">✓ Quién soy</span></div><div class="b">Si la fiesta de tu equipo todavía no tiene comida, te armo dos menús según cuántos son.<span class="et">✓ Qué gana</span></div><div class="b">¿Te los mando?<span class="et">✓ Un paso chico</span></div></div></figure>
<h2>Cómo enseñarle prospección en frío a tu agente IA</h2>
<p>Revisar a mano sirve, pero lo que de verdad cambia las cosas es enseñarle. Déjale las tres preguntas escritas en sus instrucciones:</p>
<div class="cp"><b>PARA COPIAR</b>«Antes de dejarme un mensaje listo, revisa tres cosas: que se lea en diez segundos, que hable de lo que gana la otra persona (resultados y beneficios) y no de nosotros, y que termine pidiendo un paso chico, nunca una reunión en el primer mensaje.»</div>
<p>Antes de soltarle tus mensajes, revisa también <a href="/blog/antes-de-conectar-ia-a-whatsapp">qué tiene que saber la IA antes de responder por WhatsApp</a>.</p>
<h2>Lo que todavía me cuesta</h2>
<p>Lo más difícil es mantenerlos en ese tono. Tienden a hablar muy robótico, a dar demasiada información y a asumir cosas. Por eso armé otros agentes que miran los mensajes:</p>
<div class="fl"><div style="--c:#cbd5e1"><b>El agente escribe</b><span>Con las tres preguntas en sus instrucciones.</span></div><em>↓</em><div style="--c:#5fb2dd"><b>Filtro 1: el texto</b><span>Cómo está escrito.</span></div><em>↓</em><div style="--c:#5fb2dd"><b>Filtro 2: cómo se ve</b><span>Formato y largo, en el celular.</span></div><em>↓</em><div style="--c:#ff8fbd"><b>Yo apruebo</b><span>La plantilla o el mensaje, antes de que se envíe.</span></div></div>
<h2>Si recién partes</h2><p>Para ubicarte, mira <a href="/blog/cinco-niveles-ia-en-tu-negocio">en qué nivel usas la IA hoy</a>.</p><ul><li>Revisa los flujos, y aprueba las plantillas o los mensajes antes de que se envíen.</li><li>Sobre todo al principio, monitorea.</li><li>Prueba distintos mensajes y formatos, para ver cuál resulta.</li><li>Pásalo por tu voz, como lo dirías tú.</li></ul>
<h2>El toque humano que ningún agente te reemplaza</h2>
<p>El agente IA hace el trabajo repetitivo, pero no aprende solo. Para mí, el toque humano está en tres cosas:</p>
<div class="t"><div style="--c:#5fb2dd"><b>Enseñarle cómo hablas</b></div><div style="--c:#ff8fbd"><b>Revisar lo que manda</b></div><div style="--c:#ffc83d"><b>Ir tú en persona a donde está la gente</b><span>Participé en un evento y fue clave: sacamos más reuniones que nunca en una semana.</span></div></div>
<p><b style="color:#fff">Una tarea de cinco minutos:</b> toma el último mensaje que le mandaste a un cliente, tuyo o de tu agente, y pásale las tres preguntas. Lo más probable es que encuentres algo que cortar.</p>
<p>Es como contratar a alguien nuevo. El primer día le explicas cómo hablas con tus clientes, y las primeras semanas lees lo que escribe antes de que salga.</p>
<p>Si quieres partir ahora, <a href="/armatuagente?src=blog">arma la base de tu asistente conversando, en 3 pasos</a>.</p>

</div>`;

export const notaToqueHumano: BlogPost = {
  slug: 'prospeccion-en-frio-agentes-ia',
  seo: {
    title: 'Prospección en frío con agentes de IA',
    description:
      'Leí los mensajes que mis agentes de IA mandaban en frío y me dio vergüenza. Estas son las tres preguntas con que hoy los reviso antes de enviar.',
    image: '/og/blog-prospeccion-en-frio-agentes-ia.jpg',
    imageAlt: 'Prospección en frío con agentes de IA: los errores que me costaron oportunidades',
  },
  title: 'Prospección en frío con agentes de IA: los errores que me costaron oportunidades',
  date: '1 de diciembre de 2026',
  isoDate: '2026-12-01',
  actualizado: '2026-12-01',
  excerpt: 'Leí uno por uno los mensajes que mis agentes IA mandaban en frío y me dio vergüenza. Aquí van el antes, el después y mis tres preguntas.',
  category: 'Agentes de IA',
  readTime: '4 min de lectura',
  keywords: ['prospección en frío', 'agentes de IA para ventas', 'cómo escribir un primer mensaje', 'revisar mensajes de un agente de IA', 'IA para pymes Chile'],
  language: 'es',
  content: CSS + CONTENIDO,
  faq: [
    {
      q: '¿Cómo escribo un primer mensaje en frío por WhatsApp?',
      a: 'Di quién eres, por qué le escribes y qué le ofreces. Pide un paso chico, no una reunión.',
    },
    {
      q: '¿Cuánto debe medir un mensaje en frío?',
      a: 'Que se lea en diez segundos en el celular. El resto puede esperar a que responda.',
    },
    {
      q: '¿Conviene pedir una reunión en el primer mensaje?',
      a: 'No. La persona no te conoce y le estás pidiendo media hora de su agenda. Pide permiso para mostrarle algo.',
    },
    {
      q: '¿Tengo que revisar todos los mensajes de mi agente?',
      a: 'Sobre todo al principio: revisa los flujos y aprueba las plantillas o los mensajes antes de que se envíen.',
    },
  ],
  cta: {
    kicker: 'Curso por correo',
    titulo: '¿Quieres armar el tuyo?',
    texto:
      'En 5 días armas tu primer asistente: te llega una lección al día, sin costo. La idea es que termines con tu primer asistente escrito y probado: qué sabe, qué responde, qué nunca promete y qué decides tú.',
    boton: 'Quiero las 5 lecciones',
    cursoCorreo: true,
  },
};
