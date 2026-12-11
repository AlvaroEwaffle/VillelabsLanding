import type { BlogPost } from './blog-posts';

/*
 * Nota del 8-dic-2026 · «Ewaffle 6 años: cómo transformé mi empresa con IA». Pedido de Álvaro por WhatsApp (8-dic 13:13): «Me gusta
 * el primero, y vamos a poner un CTA en los blog al assessment nuevo; crea el blog en local con el enlace al assessment y lo pruebo ahí todo».
 * Fuente: lo que Álvaro dijo en el video largo (~/Dev/alvaro-reels/out/trabajos/ewaffle-6-anos/largo/ewaffle-6-anos-largo.srt) y
 * su guion (~/.claude/marca-alvaro/curso/reto-lanza/para-grabar-2026-12-08-ewaffle-6-anos.md). Solo hechos que él dijo.
 * Reglas: UN agente que aprende las 5 áreas (nunca «5 agentes»), el resultado de cada área antes que la acción, StoryBrand
 * (el lector es el héroe, Álvaro el guía), sin nombres de clientes, sin «gratis», «Arma tu agente».
 * Llamados: diagnóstico a mitad de nota (marcador <!--cta-diagnostico-->, entre dos <div class="e6"> para que cada trozo quede con su HTML cerrado) y al final (lo pone BlogPostPage en todas las notas).
 *
 * 8-dic 21:03 (Álvaro revisó la nota en el chat): slug con el resultado (ewaffle-6-anos-como-transforme-mi-empresa-con-ia; el viejo
 * redirige 301 en public/_redirects), «En corto» en recuadro, animaciones en vez de fotogramas y diagramas propios para que no quede un
 * muro de texto (criterio «Blog / artículo» de ~/.claude/marca-alvaro/CRITERIOS-ACEPTACION.md). El texto y las cifras no cambiaron.
 *   - Animaciones: WebP animado (pesa ~5 veces menos que el GIF) de 3–4 s, 640 px, 10 fps, recortado al cómic pixel del video largo
 *     (sin la cámara ni subtítulos, sin datos de clientes). Con prefers-reduced-motion se muestra el WebP estático del mismo tramo
 *     (<picture> con <source media>). Archivos <tramo>-anim.webp y <tramo>.webp en public/blog/ewaffle-6-anos/.
 *     Tramos (segundos del .mp4): antes 76.9+3.4 · tecnologia 337.3+3 · marketing 116.5+3 · ventas 131.96+3.6 · operaciones 229.67+3
 *     · finanzas 304.83+3 · mocaccino 380.93+4.
 *   - Diagramas (HTML/CSS + SVG en línea, paleta del Paso 0, ~/.claude/marca-alvaro/GUIA-COLOR-MARCA.md): 1 agente → 5 áreas,
 *     el ciclo prepara → revisas → visto bueno → sale, la semana del agente y antes → hoy. Etiquetas en pixel con la fuente 5×7 de abajo.
 */

// Fuente pixel 5×7 (solo mayúsculas sin tilde, números y unos pocos signos) para las etiquetas: se dibuja en SVG, sin cargar fuentes.
const FUENTE: Record<string, string[]> = {
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  C: ['01110', '10001', '10000', '10000', '10000', '10001', '01110'],
  D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  G: ['01110', '10001', '10000', '10111', '10001', '10001', '01111'],
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  I: ['01110', '00100', '00100', '00100', '00100', '00100', '01110'],
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  N: ['10001', '10001', '11001', '10101', '10011', '10001', '10001'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
  Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
  '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  '2': ['01110', '10001', '00001', '00010', '00100', '01000', '11111'],
  '3': ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
  '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
  '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
  ' ': ['00000', '00000', '00000', '00000', '00000', '00000', '00000'],
};

/** Texto en pixel (SVG). Con `etiqueta`, el lector de pantalla lo lee; sin ella, es decorativo. */
const pixel = (texto: string, etiqueta?: string) => {
  let d = '';
  [...texto].forEach((ch, i) => {
    (FUENTE[ch] ?? FUENTE[' ']).forEach((fila, y) => {
      [...fila].forEach((b, x) => {
        if (b === '1') d += `M${i * 6 + x} ${y}h1v1h-1z`;
      });
    });
  });
  const w = texto.length * 6 - 1;
  const a11y = etiqueta ? `role="img" aria-label="${etiqueta}"` : 'aria-hidden="true"';
  return `<svg class="e6-px" viewBox="0 0 ${w} 7" width="${w * 2}" height="14" ${a11y} focusable="false" shape-rendering="crispEdges"><path fill="currentColor" d="${d}"/></svg>`;
};

// El robot de siempre, en pixel (conserva su rojo y amarillo propios).
const ROBOT = (() => {
  const mapa = ['....y....', '....r....', '.rrrrrrr.', '.ryyyyyr.', '.rynynyr.', '.ryyyyyr.', '.rynnnyr.', '.rrrrrrr.', '..rrrrr..', '.rr.y.rr.', '..rrrrr..'];
  const color: Record<string, string> = { r: '#E5383B', y: '#FFC850', n: '#070B18' };
  let rects = '';
  mapa.forEach((fila, y) => {
    [...fila].forEach((c, x) => {
      if (color[c]) rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${color[c]}"/>`;
    });
  });
  return `<svg class="e6-robot" viewBox="0 0 9 11" width="36" height="44" aria-hidden="true" focusable="false" shape-rendering="crispEdges">${rects}</svg>`;
})();

const svg = (d: string) =>
  `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true" focusable="false">${d}</svg>`;

const ICONO = {
  tecnologia: svg('<path d="M3 5h18v14H3z"/><path d="M7 10l3 2-3 2M13 15h4"/>'),
  marketing: svg('<path d="M3 20h18M6 16v-4M11 16V8M16 16V5"/>'),
  ventas: svg('<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>'),
  operaciones: svg('<path d="M3 5h18v14H3z"/><path d="M10 9l5 3-5 3z"/>'),
  finanzas: svg('<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>'),
  propuestas: svg('<path d="M6 3h9l3 3v15H6z"/><path d="M9 11h6M9 15h4"/>'),
  seguimiento: svg('<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>'),
};

/** Animación del video con su estático para quien prefiere menos movimiento. */
const gif = (tramo: string, alt: string, pie: string) =>
  `<figure class="e6-gif"><picture><source media="(prefers-reduced-motion: reduce)" srcset="/blog/ewaffle-6-anos/${tramo}.webp"><img src="/blog/ewaffle-6-anos/${tramo}-anim.webp" alt="${alt}" width="640" height="660" loading="lazy" decoding="async"></picture><figcaption>${pie}</figcaption></figure>`;

const CSS = `<style>
.e6 figure{margin:24px 0}.e6 img{display:block;width:100%;height:auto;border:2px solid #1E2C48;box-shadow:4px 4px 0 #1E2C48}.e6 figcaption{margin-top:10px;font-size:16px;color:#96AAC8;line-height:1.45}.blog-content .e6 p,.blog-content .e6 ul li{color:#cbd5e1;font-weight:400}.blog-content .e6 h2{color:#fff;font-weight:600}.e6 .res{display:block;color:#fff;font-weight:600}
.blog-content .e6 a{color:#7EC1E8}
.e6 *{box-sizing:border-box}
.e6-px{display:block;height:14px;width:auto}
.e6 .e6-gif{max-width:440px;margin:28px auto}
.e6 picture{display:block}
.blog-content .e6 .e6-corto{margin:28px 0;padding:18px 20px 20px;background:#111A2E;border-left:8px solid #FF3D8B;box-shadow:4px 4px 0 #1E2C48}
.e6-corto .e6-px{color:#FF3D8B;margin-bottom:12px}
.blog-content .e6 .e6-corto p{margin:0;color:#F1F5F9;font-size:1.1875rem;line-height:1.6;font-weight:400}
.blog-content .e6 .e6-res{padding:12px 14px 12px 16px;border-left:4px solid #5FB2DD;background:#111A2E;line-height:1.55}
.e6-fig{padding:20px 18px;background:#111A2E;border:2px solid #1E2C48;box-shadow:4px 4px 0 #1E2C48;color:#F1F5F9;font-size:16px;line-height:1.45;font-weight:400}
.e6 .e6-fig{margin:32px 0}
.e6-fig .e6-k{display:block;color:#7EC1E8;margin-bottom:14px}
.e6-fig b{font-weight:600;color:#F1F5F9}
.e6-d{display:block;color:#96AAC8;font-size:16px;margin-top:2px}
.e6-hub{display:flex;align-items:center;gap:14px;padding:12px 14px;background:#070B18;border:2px solid #5FB2DD}
.e6-robot{flex:none;width:36px;height:44px}
.e6-hub .e6-px{color:#F1F5F9;height:16px}
.e6-tree{display:grid;gap:10px;margin-left:22px;padding-top:12px;border-left:2px solid #5FB2DD}
.e6-area{position:relative;display:flex;gap:12px;align-items:flex-start;margin-left:18px;padding:10px 12px;background:#070B18;border:1px solid #1E2C48}
.e6-area::before{content:"";position:absolute;left:-20px;top:27px;width:19px;border-top:2px solid #5FB2DD}
.e6-ico{flex:none;display:flex;align-items:center;justify-content:center;width:36px;height:36px;background:#1E2C48;color:#7EC1E8}
.e6-area b{display:block;font-size:17px}
.e6-ciclo{display:grid;gap:6px}
.e6-paso{padding:12px 14px;background:#070B18;border:1px solid #1E2C48;border-top:4px solid #5FB2DD}
.e6-paso .e6-n{display:block;color:#7EC1E8;margin-bottom:8px}
.e6-paso b{display:block;font-size:17px}
.e6-paso.e6-sale{border-top-color:#FFC850}
.e6-fl{display:flex;align-items:center;justify-content:center;color:#5FB2DD;font-size:20px;line-height:1}
.e6-fl::before{content:"\\2193"}
.e6-vuelta{display:flex;gap:10px;align-items:center;margin-top:12px;padding:10px 12px;border:2px dashed #5FB2DD;color:#F1F5F9}
.e6-vuelta span:first-child{flex:none;color:#7EC1E8;font-size:22px;line-height:1}
.e6-sem{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.e6-dia{padding:0 0 12px;background:#070B18;border:1px solid #1E2C48;text-align:center}
.e6-dia .e6-cal{display:block;height:10px;background:#1E2C48;margin-bottom:10px}
.e6-dia .e6-ico{margin:0 auto 8px}
.e6-dia .e6-cuando{display:block;color:#96AAC8;font-size:15px}
.e6-dia b{display:block;font-size:17px}
.e6-dia.e6-fin{border-color:#7EC1E8}.e6-dia.e6-fin .e6-cal{background:#7EC1E8}.e6-dia.e6-fin .e6-ico{color:#FFC850}
.e6-semres{margin-top:12px;padding:10px 12px;border-left:4px solid #FFC850;background:#070B18}
.e6-ah{display:grid;gap:12px}
.e6-fila{padding:12px 14px;background:#070B18;border:1px solid #1E2C48}
.e6-fila .e6-area-n{display:block;color:#7EC1E8;font-weight:600;font-size:15px;letter-spacing:.06em;text-transform:uppercase;margin-bottom:8px}
.e6-par{display:grid;gap:6px}
.e6-antes{color:#96AAC8}
.e6-antes .e6-px{color:#96AAC8;margin-bottom:6px}
.e6-hoy .e6-px{color:#7EC1E8;margin-bottom:6px}
.e6-hoy{color:#F1F5F9;font-weight:600}
.e6-big{display:block;color:#FF3D8B;font-size:30px;line-height:1.1;font-weight:700}
@media (min-width:640px){
.e6-fig{padding:24px}
.e6-ciclo{grid-template-columns:1fr auto 1fr auto 1fr auto 1fr;align-items:stretch}
.e6-fl::before{content:"\\2192"}
.e6-sem{grid-template-columns:repeat(4,1fr)}
.e6-par{grid-template-columns:1fr auto 1fr;gap:14px;align-items:start}
}
</style>`;

const CORTO = `<div class="e6-corto">${pixel('EN CORTO', 'En corto')}<p>Es un solo agente, y fue aprendiendo las cinco áreas de mi empresa: Tecnología, Marketing, Ventas, Operaciones y Finanzas. El agente prepara; nosotros revisamos y damos el visto bueno para que salga.</p></div>`;

const area = (icono: string, nombre: string, que: string) =>
  `<div class="e6-area"><span class="e6-ico">${icono}</span><span><b>${nombre}</b><span class="e6-d">${que}</span></span></div>`;

const DIAGRAMA_AREAS = `<figure class="e6-fig">
<span class="e6-k">${pixel('EL MAPA', 'El mapa')}</span>
<div class="e6-hub">${ROBOT}<span>${pixel('1 AGENTE', 'Un agente')}<span class="e6-d">Aprende un área a la vez</span></span></div>
<div class="e6-tree">
${area(ICONO.tecnologia, 'Tecnología', 'Procesa cada correo con tus reglas, sin que sepas programar.')}
${area(ICONO.marketing, 'Marketing', 'Revisa cada día Google Ads y la web, y propone qué cambiar.')}
${area(ICONO.ventas, 'Ventas', 'Prospecta y te avisa cuando alguien levanta la mano.')}
${area(ICONO.operaciones, 'Operaciones', 'Escribe guiones, produce cápsulas y sigue cada proyecto.')}
${area(ICONO.finanzas, 'Finanzas', 'Te dice cada semana qué facturar y qué cobrar.')}
</div>
<figcaption>Un solo agente, cinco áreas. Lo que hace en cada una está en las secciones de abajo.</figcaption>
</figure>`;

const paso = (n: string, nombre: string, que: string, extra = '') =>
  `<div class="e6-paso${extra}"><span class="e6-n">${pixel(n, `Paso ${n}`)}</span><b>${nombre}</b><span class="e6-d">${que}</span></div>`;

const DIAGRAMA_CICLO = `<figure class="e6-fig">
<span class="e6-k">${pixel('EL CICLO', 'El ciclo')}</span>
<div class="e6-ciclo">
${paso('1', 'El agente prepara', 'Guiones, videos, cápsulas y guías.')}<span class="e6-fl" aria-hidden="true"></span>
${paso('2', 'Tú revisas', 'Y el cliente comenta ahí mismo, en la plataforma.')}<span class="e6-fl" aria-hidden="true"></span>
${paso('3', 'Das el visto bueno', 'Tú decides qué va.')}<span class="e6-fl" aria-hidden="true"></span>
${paso('4', 'Sale', 'Recién ahí llega al cliente.', ' e6-sale')}
</div>
<div class="e6-vuelta"><span aria-hidden="true">&#8634;</span><span>¿Hay comentarios? El agente los aplica y vuelve a preparar.</span></div>
<figcaption>El agente prepara; nosotros revisamos y damos el visto bueno para que salga.</figcaption>
</figure>`;

const dia = (cuando: string, icono: string, tarea: string, extra = '') =>
  `<div class="e6-dia${extra}"><span class="e6-cal" aria-hidden="true"></span><span class="e6-ico">${icono}</span><span class="e6-cuando">${cuando}</span><b>${tarea}</b></div>`;

const DIAGRAMA_SEMANA = `<figure class="e6-fig">
<span class="e6-k">${pixel('LA SEMANA', 'La semana')}</span>
<div class="e6-sem">
${dia('Un día', ICONO.marketing, 'Marketing')}
${dia('Otro día', ICONO.propuestas, 'Propuestas')}
${dia('Otro día', ICONO.seguimiento, 'Seguimiento')}
${dia('Otro día', ICONO.finanzas, 'Finanzas', ' e6-fin')}
</div>
<div class="e6-semres">Una vez a la semana: qué hay que facturar, dónde falta una orden de compra y qué ya está listo.</div>
<figcaption>La rutina semanal del agente: cada día tiene su tarea.</figcaption>
</figure>`;

const fila = (nombre: string, antes: string, hoy: string) =>
  `<div class="e6-fila"><span class="e6-area-n">${nombre}</span><div class="e6-par"><div class="e6-antes">${pixel('ANTES', 'Antes')}${antes}</div><span class="e6-fl" aria-hidden="true"></span><div class="e6-hoy">${pixel('HOY', 'Hoy')}${hoy}</div></div></div>`;

const DIAGRAMA_ANTES_HOY = `<figure class="e6-fig">
<span class="e6-k">${pixel('ANTES Y HOY', 'Antes y hoy')}</span>
<div class="e6-ah">
${fila('Cápsulas', 'Un freelancer, entre 400 y 800 dólares por cápsula.', '<span class="e6-big">1&nbsp;%</span>Cerca del 1&nbsp;% de ese costo.')}
${fila('Ventas', 'Horas al día prospectando a mano.', 'Me avisa cuando alguien quiere más información o una reunión.')}
${fila('Operación', 'Todo repartido en planillas y en mi correo.', 'Un sistema que sigue cada proyecto y avisa si algo se atrasa.')}
${fila('Finanzas', 'Dependía de que yo me acordara de facturar y de cobrar.', 'Una vez a la semana, qué facturar y qué cobrar.')}
</div>
<figcaption>Lo que cambió, con las cifras de esta nota.</figcaption>
</figure>`;

const RES = (texto: string) => `<p class="e6-res"><span class="res">${texto}</span></p>`;

const CONTENIDO = `<div class="e6">
<figure><img src="/blog/ewaffle-6-anos/portada.webp" alt="Álvaro Villena junto al texto «Así transformé mi empresa con IA: USD 500 → 1&nbsp;%»" width="1280" height="720"></figure>

<p>Si en tu empresa todo pasa por ti, por tu correo, tus planillas y tu memoria, esta nota es para ti. Yo estuve ahí. Ewaffle acaba de cumplir seis años, y este año la rearmé con un agente de inteligencia artificial. Te cuento qué cambió, área por área, para que veas por dónde podrías partir tú.</p>

${CORTO}

${DIAGRAMA_AREAS}

<h2>De dónde partimos</h2>
<p>Ewaffle nació en plena pandemia. Vimos que las empresas necesitaban pasar sus capacitaciones presenciales a e-learning, y eso hacemos: cápsulas, videos, guías y presentaciones interactivas y gamificadas, que enganchan a la gente y hacen que más personas terminen sus cursos. Puedes ver ejemplos en el <a href="https://ewaffle.cl/catalogo" target="_blank" rel="noopener">catálogo de ewaffle.cl</a>.</p>
<p>Pero buena parte de la empresa dependía de mi tiempo. Prospectaba a mano por LinkedIn, por correo y por la página web. Tenía todo repartido en planillas y en mi correo, y mantener la operación al día era muy difícil. Además, cada cápsula que vendíamos la subcontratábamos a un freelancer que nos cobraba entre 400 y 800 dólares.</p>
${gif('antes', 'Animación pixel: aparecen tres videos, uno por uno, y bajo cada uno una etiqueta de precio, mientras corre el reloj', 'Cada cápsula, un freelancer: entre 400 y 800 dólares.')}
<p>Si te suena familiar, no es que lo estés haciendo mal. Una empresa que depende de una sola persona tiene un techo. Lo que cambió para mí fue enseñarle mi trabajo a un agente, un área a la vez. A eso le llamo <strong>Arma tu agente</strong>.</p>

<h2>Tecnología: ya no necesitas saber programar</h2>
${RES('El resultado: para armar todo esto no hizo falta saber programar.')}
<p>Hace un año habría sido imposible lograrlo con ChatGPT o con Claude. Hoy la tecnología avanzó tanto que basta con saber enseñarle a una herramienta como Claude Code o Codex qué tiene que hacer: cuál es tu proceso y cuáles son tus reglas.</p>
${gif('tecnologia', 'Animación pixel: de noche, con la luna en la ventana, llega un correo y el robot asistente lo procesa en la pantalla mientras saluda', 'A las 10 de la noche llega un correo: el agente lo procesa con tus reglas.')}
<p>Si a las 10 de la noche llega un correo de un cliente, el agente lo revisa y lo procesa según las reglas que le definí. No se queja, no reclama horas extras; a lo más, pide más tokens.</p>

<h2>Marketing: cada día, una propuesta de mejora</h2>
${RES('El resultado: cada día tengo sobre la mesa qué cambiar en las campañas y en la página web.')}
<p>El agente revisa todos los días las campañas de Google Ads y la página web. Ve dónde estamos perdiendo gente y de dónde llegan más interesados, y me propone qué cambiar. Yo decido qué va.</p>
${gif('marketing', 'Animación pixel: el robot asistente señala un gráfico de barras que crece y una hoja con su propuesta de cambios', 'Cada día, el agente revisa las campañas y la web, y propone qué cambiar.')}

<h2>Ventas: me avisa cuando alguien levanta la mano</h2>
${RES('El resultado: ya no pierdo horas buscando clientes. Mi tiempo va a quien ya mostró interés.')}
<p>Antes enviaba mensajes uno a uno a mis contactos de LinkedIn. Perdía horas al día agregando contactos, buscando licitaciones y saludando a cada persona que me agregaba. Hoy el agente se encarga de ese trabajo y solo me avisa cuando hay un posible cliente que quiere más información o una reunión.</p>
${gif('ventas', 'Animación pixel: una lista de pendientes se llena fila por fila mientras el reloj avanza, y una mano sostiene el teléfono sobre la mesa', 'Así era prospectar a mano: una lista que no se terminaba nunca.')}
</div><!--cta-diagnostico--><div class="e6">
<h2>Operaciones: lo que más ahorro nos ha dado</h2>
${RES('El resultado: una cápsula que antes nos costaba entre 400 y 800 dólares hoy cuesta cerca del 1&nbsp;% de eso, y los clientes nos dicen que es justo lo que necesitaban.')}
<p>Lo que antes mandábamos a hacer a diseñadores y productores, hoy lo hacemos con el agente. Primero escribe los guiones; se los enviamos al cliente, recibe sus comentarios y los aplica. Después produce los videos, las cápsulas y las guías interactivas y animadas.</p>
<p>Los clientes entran a nuestra plataforma, ven los guiones y el material, y dejan sus comentarios ahí mismo: sobre los personajes, sobre las animaciones, sobre todo. El agente los revisa y va aplicando los cambios.</p>
${DIAGRAMA_CICLO}
<p>También armamos un sistema interno que sigue cada proyecto desde que aparece un posible cliente hasta la entrega final: la propuesta, el seguimiento y, cuando el cliente acepta, el proyecto con su equipo, sus fechas y sus entregables. El agente revisa Gmail y Slack, mantiene todo al día y, si algo se atrasa, me avisa: «Ojo con este proyecto: tiene fecha a mediados de mes y con lo que hay hoy no vamos a llegar». Así alcanzo a escribirle al cliente, ajustar la fecha o meterme a acelerar.</p>
${gif('operaciones', 'Animación pixel: aparece un calendario con una fecha marcada y un signo de alerta, y el robot asistente levanta los brazos para avisar', 'Si algo se atrasa, el agente avisa a tiempo.')}

<h2>Finanzas: una rutina semanal que no se olvida</h2>
${RES('El resultado: Ewaffle ya no depende de que yo me acuerde de facturar o de cobrar.')}
<p>El agente me deja ordenados los pagos de fin de mes y las facturas: cuándo cobrar, cuándo hacer seguimiento, cuándo reclamar un pago atrasado. Una vez a la semana me dice qué hay que facturar, dónde falta una orden de compra y qué ya está listo.</p>
${gif('finanzas', 'Animación pixel: el robot asistente va completando una fila de tarjetas de tareas en la pared, con un café sobre la mesa', 'El agente deja ordenados los pagos y las facturas.')}
<p>Funciona porque le definí una rutina semanal, con una tarea para cada día: un día va a marketing, otro a propuestas, otro a seguimiento y otro a revisar las finanzas.</p>
${DIAGRAMA_SEMANA}

<h2>Lo que de verdad cambió</h2>
<p>No fue cosa de una semana ni de un par de meses: llevo años trabajando en esto. Pero hoy el agente se encarga del día a día y nosotros ponemos el valor donde más importa, en el toque humano detrás de cada capacitación.</p>
${DIAGRAMA_ANTES_HOY}
<p>Después de seis años, le agradezco mucho a nuestro equipo y a los clientes que han confiado en nosotros. Y este año gané algo que no sale en ninguna planilla: más tiempo para mi familia, para mi hija y hasta para Mocaccino, mi perro.</p>
${gif('mocaccino', 'Animación pixel: aparecen corazones sobre el robot asistente, que saluda, y entra Mocaccino, el perro de Álvaro', 'Más tiempo, también para Mocaccino.')}

<h2>Tu turno: arma tu agente</h2>
<p>Tú conoces tu negocio mejor que nadie, y eso pesa más que cualquier conocimiento técnico. No tienes que partir por las cinco áreas: parte por la que hoy más te quita tiempo, enséñale tus reglas y suma la siguiente cuando esa funcione.</p>
<p>Si no sabes por cuál partir, para eso armé un diagnóstico corto: respondes 14 preguntas y te digo por dónde le conviene partir a tu agente. Arma tu agente, un área a la vez.</p>
</div>`;

export const SLUG_EWAFFLE_6_ANOS = 'ewaffle-6-anos-como-transforme-mi-empresa-con-ia';

export const notaEwaffle6Anos: BlogPost = {
  slug: SLUG_EWAFFLE_6_ANOS,
  seo: {
    title: 'Ewaffle 6 años: cómo transformé mi empresa con IA',
    description:
      'Ewaffle cumplió 6 años y la rearmé con un agente de IA: una cápsula cuesta cerca del 1 % de antes. Cómo lo hice en Marketing, Ventas, Operaciones y Finanzas.',
    image: '/og/blog-ewaffle-6-anos.jpg',
    imageAlt: 'Así transformé mi empresa con IA: USD 500 → 1 %. Ewaffle, 6 años',
  },
  title: 'Ewaffle 6 años: cómo transformé mi empresa con IA, área por área',
  date: '8 de diciembre de 2026',
  isoDate: '2026-12-08',
  excerpt:
    'Una cápsula de e-learning nos costaba entre 400 y 800 dólares. Hoy cuesta cerca del 1 %. Te cuento cómo un solo agente aprendió las cinco áreas de mi empresa y qué cambió en cada una.',
  category: 'Agentes de IA',
  readTime: '5 min de lectura',
  keywords: [
    'agente de IA para empresas',
    'arma tu agente',
    'inteligencia artificial en pymes',
    'agente de IA en ventas y marketing',
    'e-learning con inteligencia artificial',
    'Ewaffle',
  ],
  language: 'es',
  content: CSS + CONTENIDO,
  faq: [
    {
      q: '¿Cuántos agentes hay detrás?',
      a: 'Uno solo, que fue aprendiendo las cinco áreas de la empresa, una a la vez: Tecnología, Marketing, Ventas, Operaciones y Finanzas.',
    },
    {
      q: '¿Necesito saber programar para armar un agente así?',
      a: 'No. Hoy basta con saber enseñarle a una herramienta como Claude Code o Codex cuál es tu proceso y cuáles son tus reglas.',
    },
    {
      q: '¿Por qué área conviene partir?',
      a: 'Por la que hoy más te quita tiempo. Si no lo tienes claro, el diagnóstico «Arma tu agente» te lo dice en 14 preguntas.',
    },
  ],
  cta: {
    kicker: 'Novedades por correo',
    titulo: '¿Quieres que te siga contando?',
    texto:
      'Déjame tu nombre y tu correo, y te escribo cuando tenga algo nuevo: lo que voy probando con mi agente, lo que me funciona y lo que no.',
    boton: 'Quiero recibir novedades',
  },
};
