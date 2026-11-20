import { ctaTaller, notasMarca } from './blog-notas-marca';

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  category: string;
  readTime: string;
  keywords: string[];
  language: 'en' | 'es';
  /** Fecha ISO (AAAA-MM-DD) cuando se conoce el día. La usan el JSON-LD y el sitemap; sin ella mandan las reglas viejas. */
  isoDate?: string;
  /** Preguntas frecuentes: se muestran al final de la nota y salen como FAQPage en el JSON-LD. */
  faq?: { q: string; a: string }[];
  /** Llamado único de la nota. Si está, BlogPostPage no muestra los llamados genéricos (WhatsApp / diagnóstico / contacto). */
  cta?: { kicker: string; titulo: string; texto: string; detalle?: string; boton: string; href: string };
  /** SEO (20-nov-2026): <title> corto (≤ 48 caracteres, la plantilla suma « | Villelab»), meta description de 140–160 e imagen OG 1200×630. */
  seo?: { title: string; description: string; image: string; imageAlt: string };
}

// 20-nov-2026 (Álvaro aprobó depurar el blog viejo): estas 14 notas quedan DESPUBLICADAS. El texto sigue abajo, intacto;
// su page.tsx está en archivo/blog-despublicado/<slug>/ (fuera de app/, así que no se genera la página) y cada URL vieja
// redirige 301 a /blog en public/_redirects. Para volver a publicar una: sacarla de este conjunto, devolver su carpeta a
// app/(main)/blog/<slug>/ y borrar su línea de _redirects.
export const NOTAS_DESPUBLICADAS = new Set<string>([
  // En inglés
  'landing-page-cost-chile-2026',
  'website-conversion-mistakes',
  'shape-up-methodology-agency',
  'ai-chatbot-cost-chile-2026',
  'puchacay-case-doubled-sales',
  'mvp-startup-cost-chile',
  'ai-automation-2026',
  'designing-platforms-shape-up',
  // En español
  'shape-up-metodologia-agencia',
  'chatbot-ia-chile-costo-2026',
  'caso-puchacay-duplicar-ventas',
  'mvp-startup-chile-costo',
  'automatizacion-ia-2026',
  'disenar-plataformas-shape-up',
]);

/** Todas las notas, publicadas o no (archivo). Lo público usa `blogPosts`. */
export const todasLasNotas: BlogPost[] = [
  // --- Blog de la marca «Álvaro Villena IA» (20-nov-2026): van primero en el índice. Viven en lib/blog-notas-marca.ts ---
  ...notasMarca,
  // --- Notas nuevas (26-oct-2026), adaptadas de los guiones de los reels de Álvaro (alvaro-reels/src/*.json) ---
  {
    slug: 'cinco-niveles-ia-en-tu-negocio',
    // 20-nov-2026: mismo recuadro del taller que las notas de la marca (reemplaza los llamados genéricos de sitio web).
    cta: ctaTaller('cinco-niveles-ia-en-tu-negocio'),
    title: '¿En qué nivel de IA está tu negocio? Hay cinco',
    date: 'Octubre 2026',
    excerpt:
      'Del chat que responde preguntas a varios agentes que se coordinan con frenos. Cada nivel arregla lo que el anterior no puede. ¿En cuál estás tú?',
    category: 'Agentes de IA',
    readTime: '3 min de lectura',
    keywords: ['niveles de IA en la empresa', 'agentes de IA', 'chat vs agente', 'automatizar trabajo con IA', 'IA para pymes Chile'],
    language: 'es',
    content: `
<p>Cuando alguien me dice «ya usamos IA en la empresa», la pregunta que sigue es: ¿en qué nivel? Hay cinco, y cada uno arregla lo que el anterior no puede.</p>

<h2>Nivel uno: el chat</h2>
<p>Le preguntas y te responde. Es donde parte casi todo el mundo. El problema: cada vez tienes que explicarle todo de nuevo. Quién eres, qué vendes, cómo escribes.</p>

<h2>Nivel dos: un chat que conoce tu negocio</h2>
<p>Le dejas instrucciones y archivos guardados: tu lista de precios, tus plantillas, tu forma de hablar. Ya no partes de cero. Pero el trabajo igual lo haces tú: copias, pegas, revisas, envías.</p>

<h2>Nivel tres: un agente que hace una tarea</h2>
<p>Acá cambia la cosa. Un agente no responde: hace. Lee el correo, busca los datos y te deja el borrador listo. Tú solo lo revisas. Pero solo trabaja cuando tú lo llamas.</p>

<h2>Nivel cuatro: un agente con despertador</h2>
<p>Trabaja solo, a su hora, aunque tú estés durmiendo. Cada mañana revisa la bandeja, cada tarde hace seguimiento. Pero es uno solo, haciendo una sola cosa.</p>

<h2>Nivel cinco: varios agentes que se coordinan, con frenos</h2>
<p>Cada uno hace lo suyo: uno ordena el correo, otro arma propuestas, otro cuida los calendarios. Y lo importante te lo preguntan antes. Ese «antes» es el freno, y es lo que permite dejarlos trabajar sin mirarlos todo el día.</p>

<h2>¿En qué nivel estás tú?</h2>
<p>La mayoría de los equipos que conozco está entre el uno y el dos. Subir al tres es el salto más grande, porque es cuando la IA deja de conversar y empieza a trabajar. Si quieres subir uno, parte por elegir una sola tarea que se repita todas las semanas. Por ahí se entra.</p>
`,
  },
  {
    slug: 'agente-decide-solo-o-pregunta',
    // 20-nov-2026: mismo recuadro del taller que las notas de la marca (reemplaza los llamados genéricos de sitio web).
    cta: ctaTaller('agente-decide-solo-o-pregunta'),
    title: '¿Tu agente debería decidir solo o preguntarte primero?',
    date: 'Octubre 2026',
    excerpt:
      'La regla que uso con mis agentes: lo que se deshace, va solo. Lo que compromete plata, alcance o una fecha, te pregunta. Y preparar un borrador nunca necesitó permiso.',
    category: 'Agentes de IA',
    readTime: '3 min de lectura',
    keywords: ['agentes de IA con frenos', 'qué puede decidir un agente', 'autonomía de agentes de IA', 'control humano IA', 'agentes de IA para empresas'],
    language: 'es',
    content: `
<p>Es la pregunta que más me hacen cuando instalo agentes en un equipo: ¿y si hace algo que no debía? La respuesta es una regla simple que uso con todos mis agentes. Te la muestro con una imagen.</p>

<h2>Imagina una calle</h2>
<p>Cada cosa que le piden al agente es un auto que sube por esa calle. Abajo va lo que hace solo: avisar que recibió un correo, agendar una hora, hacer seguimiento de una propuesta que ya se envió, coordinar con el equipo.</p>

<p>Pero más arriba hay una línea: el punto de corte. Ahí el agente frena y te pregunta.</p>

<h2>¿Qué cruza la línea?</h2>
<p>Tres cosas, y solo tres:</p>
<ul>
<li>Todo lo que <strong>compromete plata</strong>: un precio, un descuento, una cotización.</li>
<li>Todo lo que <strong>cambia qué vas a entregar</strong>: el alcance de un proyecto.</li>
<li>Toda <strong>fecha de entrega</strong> prometida a un cliente.</li>
</ul>

<h2>Ojo: agendar una hora no es prometer una entrega</h2>
<p>Mover un calendario se deshace. Prometerle una fecha a un cliente, no. Por eso el agente agenda solo, pero nunca dice «te lo entregamos el viernes» sin que alguien lo haya aprobado.</p>

<h2>Y preparar un borrador nunca necesitó permiso</h2>
<p>Esto es lo que más tiempo ahorra. El agente puede armar la propuesta completa, con precios y todo, y dejarla lista. Lo que no puede es enviarla. Tú solo la apruebas. Preparar es gratis; enviar, cruza la línea.</p>

<h2>La regla, en una frase</h2>
<p>Lo que se deshace, va solo. Lo que compromete, te pregunta. Con esa regla puedes dejar agentes trabajando en tu equipo sin estar mirándolos, y sin la sorpresa de un correo que no debió salir.</p>
`,
  },
  {
    slug: 'por-que-la-ia-se-olvida-pizarra-y-cuaderno',
    // 20-nov-2026: mismo recuadro del taller que las notas de la marca (reemplaza los llamados genéricos de sitio web).
    cta: ctaTaller('por-que-la-ia-se-olvida-pizarra-y-cuaderno'),
    title: 'Por qué la IA se olvida de lo que le contaste ayer',
    date: 'Octubre 2026',
    excerpt:
      'La IA piensa sobre una pizarra de tamaño fijo. Cuando se llena, borra lo más antiguo; cuando abres una conversación nueva, parte en blanco. Un agente recuerda con un truco simple: un cuaderno.',
    category: 'Agentes de IA',
    readTime: '3 min de lectura',
    keywords: ['memoria de la IA', 'por qué ChatGPT se olvida', 'contexto y memoria en agentes de IA', 'qué es un agente de IA', 'alucinar IA'],
    language: 'es',
    content: `
<p>«Ayer le expliqué todo y hoy no se acuerda de nada». Si te ha pasado con ChatGPT o con cualquier otra IA, no es un error tuyo. Es cómo funciona. Te lo explico con una pizarra y un cuaderno.</p>

<h2>La pizarra</h2>
<p>Imagina que la IA piensa sobre una pizarra. Todo lo que le escribes, y todo lo que te responde, va quedando anotado ahí. Mientras la conversación sigue, la pizarra está llena de lo que han hablado y por eso parece que entiende.</p>

<p>Pero la pizarra tiene un tamaño fijo. Cuando se llena, para escribir algo nuevo tiene que borrar lo más antiguo. Y cuando abres una conversación nueva, la pizarra parte en blanco. Lo de ayer ya no está.</p>

<h2>El cuaderno</h2>
<p>Entonces, ¿cómo recuerda un agente? Con un truco muy simple: tiene un cuaderno. Al terminar el día, anota lo importante: quién es cada cliente, qué se prometió y qué quedó pendiente. Y cada mañana, antes de trabajar, lee su cuaderno y lo copia a la pizarra. Por eso parece que se acuerda.</p>

<p>La «memoria» de ChatGPT funciona parecido: no es que la pizarra sea infinita, es que hay un cuaderno detrás.</p>

<h2>Cuatro palabras que vas a escuchar</h2>
<p>Con la pizarra y el cuaderno claros, el resto del vocabulario se entiende solo:</p>
<ul>
<li><strong>IA:</strong> un cerebro que solo escribe. Le preguntas y te responde con texto. Nada más.</li>
<li><strong>Alucinar:</strong> cuando la IA no sabe algo, a veces lo inventa. Y te lo dice con total seguridad.</li>
<li><strong>Agente:</strong> un cerebro con manos. No solo responde: busca, anota y te deja borradores.</li>
<li><strong>Contexto:</strong> la pizarra donde piensa. Tamaño fijo; cuando se llena, borra lo más antiguo.</li>
<li><strong>Memoria:</strong> el cuaderno. Lo importante se anota ahí para que no se pierda de una conversación a otra.</li>
</ul>

<h2>En una frase</h2>
<p>Pizarra para pensar, cuaderno para recordar. Si un agente va a trabajar en tu equipo, lo primero que hay que definir es qué va en su cuaderno: quiénes son tus clientes, cómo escribes, qué no se puede prometer. Eso es lo que lo hace tuyo.</p>
`,
  },
  {
    slug: 'landing-page-cost-chile-2026',
    title: 'How Much Does a Landing Page Cost in Chile in 2026?',
    date: 'March 2026',
    excerpt:
      'The real cost of a landing page depends on what you need it to do. We break down pricing models, what affects cost, and how to get the most value.',
    category: 'Web Strategy',
    readTime: '5 min read',
    keywords: [
      'landing page cost Chile',
      'web design pricing',
      'landing page investment',
      'web development Chile 2026',
    ],
    language: 'en',
    content: `
<p>If you have searched for "how much does a landing page cost" you have probably seen numbers ranging from $50 to $50,000. That range is so wide it is practically useless. The real answer, like most things in business, is: it depends on what you need the page to actually do.</p>

<p>Let us break down what actually drives the cost of a landing page in Chile in 2026, so you can make a smarter decision.</p>

<h2>What affects the cost of a landing page</h2>

<p>A landing page is not just a pretty picture with a button. It is a conversion tool. The investment varies depending on several key factors:</p>

<p><strong>Strategic complexity.</strong> A simple event registration page is not the same as a sales page that needs to qualify leads, handle objections, and push visitors toward a call. The more strategic thinking required, the more the page costs — and the more it tends to return.</p>

<p><strong>Copywriting.</strong> The words on your page matter more than the design. Professional conversion copy requires research into your market, your competitors, and your customers. It is the difference between a page that looks nice and one that actually sells.</p>

<p><strong>Design and development.</strong> Custom design with animations, responsive behavior across all devices, and fast load times takes more effort than dropping content into a template. Both approaches work, but they serve different situations.</p>

<p><strong>Integrations.</strong> Do you need the page to connect with a CRM, email marketing platform, payment processor, or analytics suite? Each integration adds scope and complexity.</p>

<h2>The hidden cost of going cheap</h2>

<p>Here is what most businesses do not consider: the cheapest landing page option often ends up being the most expensive one. A $200 template page that converts at 1% will cost you far more in lost opportunities than a $2,000 custom page that converts at 5%.</p>

<p>Think about it this way. If you are spending money driving traffic to a page — through ads, content, or social media — every percentage point of conversion rate directly affects your cost per acquisition. A poorly converting page does not just waste the investment in the page itself. It wastes every dollar you spend sending people to it.</p>

<h2>What to look for instead of the lowest price</h2>

<p>Rather than comparing prices, compare what you are getting:</p>

<ul>
<li>Is there a discovery phase where the team understands your business, audience, and goals?</li>
<li>Does the proposal include professional copywriting, or just design?</li>
<li>Will the page be optimized for mobile? (Over 70% of traffic in Chile comes from mobile devices.)</li>
<li>Is there a plan for measuring results after launch?</li>
<li>Do they show case studies with real metrics, not just screenshots?</li>
</ul>

<p>A landing page is an investment in your sales process. The right question is not "how much does it cost?" but "what return can I expect?"</p>

<h2>Ready to talk about what your business actually needs?</h2>

<p>Every project is different. The scope depends on your goals, your market, and where you are in your growth journey. We build landing pages that are designed to convert — not just to look good in a portfolio.</p>
`,
  },
  {
    slug: 'website-conversion-mistakes',
    title: '5 Mistakes That Stop Your Website From Converting',
    date: 'March 2026',
    excerpt:
      'Your website looks great. But if visitors are not becoming clients, something is broken. Here are the 5 most common mistakes.',
    category: 'Conversion',
    readTime: '4 min read',
    keywords: [
      'website conversion mistakes',
      'website not converting',
      'improve website conversions',
      'conversion optimization',
    ],
    language: 'en',
    content: `
<p>Your website looks modern. The colors are on point. The images are crisp. But nobody is filling out your contact form, clicking your WhatsApp button, or booking a call. Sound familiar?</p>

<p>The problem is almost never that your site is ugly. It is that your site is not built to convert. Here are the five most common mistakes we see — and they are all fixable.</p>

<h2>1. No clear call to action</h2>

<p>This is the most common issue by far. A visitor lands on your page and has no idea what you want them to do next. There are too many options, or worse, no obvious next step at all.</p>

<p>Your website needs one primary action per page. Whether it is "Book a call," "Get a quote," or "Download the guide," that action should be unmistakable and repeated throughout the page. Not once in the footer — throughout.</p>

<h2>2. Too many choices</h2>

<p>Hick's Law is simple: the more options you give someone, the longer they take to decide — and the more likely they are to decide nothing. If your homepage has 12 navigation items, 4 service categories, 3 pricing tiers, and a blog, you are overwhelming visitors instead of guiding them.</p>

<p>Simplify. Reduce the number of paths. Guide visitors toward the one action that matters most at each stage of their journey.</p>

<h2>3. Slow load time</h2>

<p>In 2026, if your page takes more than 3 seconds to load, you are losing visitors before they even see your content. This is especially critical in mobile-first markets like Chile, where most users browse on their phones over variable connection speeds.</p>

<p>Compress your images. Remove unnecessary scripts. Use modern formats like WebP. Test your page speed regularly — Google PageSpeed Insights is free and tells you exactly what to fix.</p>

<h2>4. No social proof</h2>

<p>People trust other people more than they trust brands. If your website has no testimonials, no case studies, no client logos, and no metrics, you are asking visitors to take a leap of faith. Most will not.</p>

<p>You do not need hundreds of reviews. Even two or three genuine testimonials with real names and specific results can dramatically increase trust. Show numbers where you can: "+120% leads," "50+ businesses served," "-80% manual work."</p>

<h2>5. Weak copy that talks about you instead of them</h2>

<p>Most business websites make the same mistake: they talk about themselves. "We are a team of experienced professionals." "We have been in business since 2015." "We use the latest technologies."</p>

<p>Your visitor does not care about you — yet. They care about their problem. Your copy should lead with their pain, show that you understand it, and then present your solution as the logical answer. Flip the perspective. Instead of "We build custom platforms," try "Your team spends 20 hours a week on tasks a platform could handle in minutes."</p>

<h2>The common thread</h2>

<p>All five of these mistakes share one root cause: the website was built to look good, not to work. Design is important, but it is in service of conversion, not the other way around.</p>

<p>The good news? These are all solvable problems. A conversion-focused audit can identify exactly where your site is leaking opportunities — and what to fix first for the biggest impact.</p>
`,
  },
  {
    slug: 'shape-up-metodologia-agencia',
    title: 'Por Qué Trabajamos con Shape Up y No con Scrum',
    date: 'Marzo 2026',
    excerpt:
      'Scrum funciona para equipos grandes. Para una agencia que necesita entregar resultados reales en semanas, Shape Up es mejor. Te explicamos por qué.',
    category: 'Metodología',
    readTime: '5 min de lectura',
    keywords: [
      'Shape Up metodología',
      'Shape Up vs Scrum',
      'gestión de proyectos agencia',
      'metodología ágil Chile',
      'ciclos de desarrollo',
    ],
    language: 'es',
    content: `
<p>Cuando un cliente nos pregunta cómo trabajamos, la respuesta corta es: en ciclos de dos semanas con alcance variable. La respuesta larga tiene un nombre: Shape Up.</p>

<p>Shape Up es la metodología que creó Basecamp (la empresa detrás de Hey y Ruby on Rails) y que nosotros adaptamos para el contexto de agencia. No es Scrum. No es Kanban. Y eso es intencional.</p>

<h2>El problema con Scrum en agencias</h2>

<p>Scrum fue diseñado para equipos de producto grandes que trabajan en un mismo software durante meses o años. Tiene ceremonias, roles y artefactos que hacen sentido en ese contexto. Pero cuando lo aplicas a una agencia que trabaja con múltiples clientes en proyectos de 2 a 8 semanas, empiezan los problemas.</p>

<p>Los daily standups se vuelven un ritual vacío. Los sprints de dos semanas terminan siendo una lista de tareas disfrazada. El product owner es el cliente, pero el cliente no sabe lo que es un backlog refinement. Y al final, el equipo pasa más tiempo en reuniones que construyendo.</p>

<h2>Cómo funciona Shape Up en Villelabs</h2>

<p><strong>Tiempo fijo, alcance variable.</strong> Cada proyecto tiene un apetito de tiempo definido antes de empezar: dos semanas, cuatro semanas, o seis semanas. Ese tiempo no se negocia. Lo que sí se negocia es el alcance. Si algo no cabe en el ciclo, se recorta inteligentemente, no se agrega tiempo.</p>

<p><strong>Shaping antes de construir.</strong> Antes de que el equipo toque una línea de código, el proyecto se "shapea": se define el problema, se bocetean las soluciones a nivel macro, y se identifican los riesgos. Esto no es un wireframe pixel-perfect. Es un mapa lo suficientemente claro para que el equipo tenga dirección pero suficiente libertad para resolver los detalles.</p>

<p><strong>Sin interrupciones.</strong> Durante un ciclo, el equipo trabaja enfocado en un solo proyecto. No hay tickets que llegan de la nada, no hay cambios de prioridad a mitad de camino. Esto parece un lujo, pero es lo que permite entregar rápido y con calidad.</p>

<p><strong>Cool-down entre ciclos.</strong> Después de cada ciclo hay un periodo corto de enfriamiento. El equipo arregla bugs menores, explora ideas, o simplemente respira. Esto previene el burnout y mantiene la calidad a largo plazo.</p>

<h2>Los beneficios que ven nuestros clientes</h2>

<ul>
<li><strong>Entregas predecibles.</strong> Sabes exactamente cuándo vas a tener algo funcionando. No hay sprints que se alargan indefinidamente.</li>
<li><strong>Decisiones inteligentes de alcance.</strong> En vez de agregar semanas al proyecto, priorizamos lo que realmente importa. El resultado es un producto enfocado que sale a tiempo.</li>
<li><strong>Menos reuniones, más avance.</strong> No hay dailys, no hay sprint planning de 3 horas. Hay comunicación asíncrona, check-ins semanales cortos, y demos cuando hay algo real que mostrar.</li>
<li><strong>Un equipo que no está quemado.</strong> Los cool-downs no son un extra. Son parte del sistema. Un equipo descansado produce mejor trabajo.</li>
</ul>

<h2>No es para todos</h2>

<p>Shape Up funciona mejor cuando hay confianza entre el cliente y el equipo. Si necesitas controlar cada hora de trabajo o aprobar cada decisión de diseño, probablemente Scrum con un project manager tradicional sea mejor opción para ti. Pero si quieres resultados rápidos con un equipo que sabe lo que hace, Shape Up es difícil de superar.</p>

<p>En Villelabs trabajamos así porque nos permite entregar productos reales, no presentaciones de avance. Si quieres saber cómo sería tu proyecto bajo esta metodología, conversemos.</p>
`,
  },
  {
    slug: 'shape-up-methodology-agency',
    title: 'Why We Use Shape Up Instead of Scrum',
    date: 'March 2026',
    excerpt:
      'Scrum works for large product teams. For an agency that needs to ship real results in weeks, Shape Up is a better fit. Here is why.',
    category: 'Methodology',
    readTime: '5 min read',
    keywords: [
      'Shape Up methodology',
      'Shape Up vs Scrum',
      'agency project management',
      'agile methodology',
      'development cycles',
    ],
    language: 'en',
    content: `
<p>When a client asks how we work, the short answer is: in two-week cycles with variable scope. The longer answer has a name: Shape Up.</p>

<p>Shape Up is the methodology created by Basecamp (the company behind Hey and Ruby on Rails), and we have adapted it for the agency context. It is not Scrum. It is not Kanban. And that is intentional.</p>

<h2>The problem with Scrum in agencies</h2>

<p>Scrum was designed for large product teams that work on the same software for months or years. It has ceremonies, roles, and artifacts that make sense in that context. But when you apply it to an agency working with multiple clients on projects that last 2 to 8 weeks, things break down.</p>

<p>Daily standups become an empty ritual. Two-week sprints turn into glorified task lists. The product owner is the client, but the client does not know what a backlog refinement is. And ultimately, the team spends more time in meetings than building.</p>

<h2>How Shape Up works at Villelabs</h2>

<p><strong>Fixed time, variable scope.</strong> Every project gets a defined time appetite before it starts: two weeks, four weeks, or six weeks. That time is non-negotiable. What is negotiable is scope. If something does not fit within the cycle, it gets cut intelligently — not extended.</p>

<p><strong>Shaping before building.</strong> Before the team writes a single line of code, the project gets "shaped": the problem is defined, solutions are sketched at a macro level, and risks are identified. This is not a pixel-perfect wireframe. It is a map that gives the team direction while leaving enough room to solve the details on their own.</p>

<p><strong>No interruptions.</strong> During a cycle, the team works focused on a single project. There are no tickets arriving from nowhere, no priority changes mid-stream. This sounds like a luxury, but it is what makes fast, high-quality delivery possible.</p>

<p><strong>Cool-down between cycles.</strong> After each cycle there is a short cool-down period. The team fixes minor bugs, explores ideas, or simply recharges. This prevents burnout and sustains quality over time.</p>

<h2>What our clients actually experience</h2>

<ul>
<li><strong>Predictable delivery.</strong> You know exactly when you will have something working. No sprints that stretch indefinitely.</li>
<li><strong>Smart scope decisions.</strong> Instead of adding weeks to the project, we prioritize what truly matters. The result is a focused product that ships on time.</li>
<li><strong>Fewer meetings, more progress.</strong> No dailys, no three-hour sprint planning sessions. We communicate asynchronously, have short weekly check-ins, and demo when there is something real to show.</li>
<li><strong>A team that is not burned out.</strong> Cool-downs are not an extra. They are part of the system. A rested team produces better work.</li>
</ul>

<h2>It is not for everyone</h2>

<p>Shape Up works best when there is trust between the client and the team. If you need to control every hour of work or approve every design decision, traditional Scrum with a dedicated project manager might be a better fit. But if you want fast results from a team that knows what it is doing, Shape Up is hard to beat.</p>

<p>At Villelabs, we work this way because it lets us ship real products — not progress presentations. If you want to know what your project would look like under this methodology, let us talk.</p>
`,
  },
  {
    slug: 'chatbot-ia-chile-costo-2026',
    title: 'Cuánto Cuesta un Chatbot con IA en Chile en 2026',
    date: 'Marzo 2026',
    excerpt:
      'WhatsApp, Instagram, sitio web: los chatbots con IA están en todos lados. Pero ¿cuánto cuestan realmente y qué opciones tienes en Chile? Acá lo desglosamos.',
    category: 'IA y automatización',
    readTime: '5 min de lectura',
    keywords: [
      'chatbot IA Chile',
      'costo chatbot inteligencia artificial',
      'bot WhatsApp empresa',
      'chatbot Instagram Chile',
      'automatización IA 2026',
    ],
    language: 'es',
    content: `
<p>En 2026, los chatbots con inteligencia artificial dejaron de ser un experimento y se convirtieron en una herramienta real de negocio. Pero el mercado está lleno de opciones que van desde bots gratuitos que apenas funcionan hasta soluciones enterprise que cuestan miles de dólares al mes. Entonces, ¿cuánto cuesta realmente implementar un chatbot con IA para tu negocio en Chile?</p>

<h2>Los tres tipos de chatbot que importan</h2>

<p><strong>Chatbot para sitio web.</strong> Es el clásico widget que aparece en la esquina de tu página. En su versión básica es un árbol de decisiones con respuestas predefinidas. En su versión con IA, puede entender preguntas en lenguaje natural, consultar tu base de conocimiento, y responder de forma conversacional. El rango va desde gratis (Tidio, Crisp en plan básico) hasta $200-$500 USD/mes para soluciones con IA real como Intercom o Drift.</p>

<p><strong>Bot para WhatsApp Business.</strong> Este es el canal que más importa en Chile. Con la API de WhatsApp Business puedes automatizar respuestas, calificar leads, y derivar conversaciones a un humano cuando es necesario. El costo tiene dos partes: la plataforma (entre $50 y $300 USD/mes) y el costo por conversación de WhatsApp (alrededor de $0.05 USD por mensaje iniciado por el negocio). Para un volumen de 500 conversaciones al mes, estás hablando de $150-$400 USD mensuales en total.</p>

<p><strong>Bot para Instagram DMs.</strong> Menos común pero cada vez más relevante, especialmente si tu negocio depende de redes sociales. Un bot de Instagram puede responder mensajes directos, calificar leads, y manejar consultas frecuentes de forma automática. Las soluciones van desde $100 hasta $500 USD/mes dependiendo del volumen y la complejidad de las respuestas.</p>

<h2>Construir vs comprar</h2>

<p>Esta es la decisión clave. Las plataformas SaaS (ManyChat, Respond.io, Botpress) te permiten tener un bot funcionando en días. El costo mensual es predecible y no necesitas un equipo técnico. La desventaja: estás limitado a lo que la plataforma permite y tus datos viven en sus servidores.</p>

<p>Construir un chatbot custom con IA (usando OpenAI, Anthropic, o modelos open source) te da control total. Puedes integrar con tus sistemas internos, personalizar la lógica de negocio, y ser dueño de tus datos. El costo inicial es mayor — entre $2,000 y $8,000 USD para un MVP funcional — pero el costo mensual baja significativamente (básicamente el consumo de API de IA, que puede ser $50-$200 USD/mes dependiendo del volumen).</p>

<h2>Qué preguntas hacerte antes de invertir</h2>

<ul>
<li>¿Cuántas conversaciones al mes necesitas automatizar? Si son menos de 50, probablemente no necesitas IA.</li>
<li>¿Tu equipo puede manejar la configuración inicial o necesitas ayuda técnica?</li>
<li>¿Necesitas integración con tu CRM, sistema de reservas, o e-commerce?</li>
<li>¿Qué pasa cuando el bot no sabe la respuesta? El handoff a humano es crítico.</li>
<li>¿Tus clientes prefieren WhatsApp, Instagram, o tu sitio web?</li>
</ul>

<h2>El error más común</h2>

<p>El peor chatbot es el que frustra a tus clientes. Un bot que no entiende las preguntas, que da vueltas en círculos, o que no tiene opción de hablar con una persona real hace más daño que no tener bot. La tecnología es importante, pero el diseño de la conversación es lo que determina si el bot ayuda o estorba.</p>

<p>En Villelabs construimos chatbots con IA que realmente entienden a tus clientes, califican leads, y saben cuándo pasar la conversación a tu equipo. Si quieres explorar qué tipo de bot tiene sentido para tu negocio, hablemos.</p>
`,
  },
  {
    slug: 'ai-chatbot-cost-chile-2026',
    title: 'How Much Does an AI Chatbot Cost in Chile in 2026?',
    date: 'March 2026',
    excerpt:
      'WhatsApp, Instagram, website — AI chatbots are everywhere. But what do they actually cost and what are your options in Chile? Here is the breakdown.',
    category: 'AI & Automation',
    readTime: '5 min read',
    keywords: [
      'AI chatbot cost',
      'chatbot pricing 2026',
      'WhatsApp bot business',
      'Instagram chatbot',
      'AI automation cost',
    ],
    language: 'en',
    content: `
<p>In 2026, AI chatbots have moved from experiment to real business tool. But the market is flooded with options ranging from free bots that barely work to enterprise solutions that cost thousands per month. So what does it actually cost to implement an AI chatbot for your business in Chile?</p>

<h2>The three types of chatbot that matter</h2>

<p><strong>Website chatbot.</strong> The classic widget in the corner of your page. In its basic form, it is a decision tree with preset answers. In its AI version, it can understand natural language questions, query your knowledge base, and respond conversationally. Pricing ranges from free (Tidio, Crisp on basic plans) to $200-$500 USD/month for real AI solutions like Intercom or Drift.</p>

<p><strong>WhatsApp Business bot.</strong> This is the channel that matters most in Latin America. With the WhatsApp Business API you can automate responses, qualify leads, and hand off conversations to a human when needed. The cost has two parts: the platform ($50 to $300 USD/month) and WhatsApp's per-conversation fee (around $0.05 USD per business-initiated message). For a volume of 500 conversations per month, you are looking at $150-$400 USD monthly total.</p>

<p><strong>Instagram DM bot.</strong> Less common but increasingly relevant, especially if your business depends on social media. An Instagram bot can respond to direct messages, qualify leads, and handle frequent inquiries automatically. Solutions range from $100 to $500 USD/month depending on volume and response complexity.</p>

<h2>Build vs buy</h2>

<p>This is the key decision. SaaS platforms (ManyChat, Respond.io, Botpress) can get you a working bot in days. Monthly costs are predictable and you do not need a technical team. The downside: you are limited to what the platform allows and your data lives on their servers.</p>

<p>Building a custom AI chatbot (using OpenAI, Anthropic, or open source models) gives you full control. You can integrate with internal systems, customize business logic, and own your data. The upfront cost is higher — between $2,000 and $8,000 USD for a functional MVP — but monthly costs drop significantly (essentially AI API consumption, which can be $50-$200 USD/month depending on volume).</p>

<h2>Questions to ask before investing</h2>

<ul>
<li>How many conversations per month do you need to automate? If it is fewer than 50, you probably do not need AI.</li>
<li>Can your team handle the initial setup or do you need technical help?</li>
<li>Do you need integration with your CRM, booking system, or e-commerce platform?</li>
<li>What happens when the bot does not know the answer? The handoff to a human is critical.</li>
<li>Do your customers prefer WhatsApp, Instagram, or your website?</li>
</ul>

<h2>The most common mistake</h2>

<p>The worst chatbot is one that frustrates your customers. A bot that does not understand questions, goes in circles, or has no option to talk to a real person does more damage than having no bot at all. The technology matters, but conversation design is what determines whether the bot helps or hurts.</p>

<p>At Villelabs, we build AI chatbots that actually understand your customers, qualify leads, and know when to hand the conversation to your team. If you want to explore what kind of bot makes sense for your business, let us talk.</p>
`,
  },
  {
    slug: 'caso-puchacay-duplicar-ventas',
    title: 'Cómo Puchacay Duplicó Sus Ventas Online con un Funnel de E-commerce',
    date: 'Marzo 2026',
    excerpt:
      'Una cervecería artesanal que pasó de cero ventas online a un funnel completo de e-commerce. +120% leads, +35% ventas online. Esta es la historia.',
    category: 'Caso de estudio',
    readTime: '5 min de lectura',
    keywords: [
      'caso de éxito e-commerce',
      'cervecería artesanal online',
      'funnel de ventas Chile',
      'aumentar ventas online',
      'Puchacay cervecería',
    ],
    language: 'es',
    content: `
<p>Cuando Puchacay nos contactó, tenían un problema que suena familiar: una cervecería artesanal con un producto excelente, clientes fieles en su taproom, y absolutamente cero presencia digital que generara ventas. Su sitio web era una página estática con un menú en PDF y un link a Google Maps. Eso era todo.</p>

<h2>El punto de partida</h2>

<p>Puchacay es una cervecería artesanal del sur de Chile con una reputación sólida en su comunidad local. Pero su negocio dependía 100% del tráfico físico. Si llovía mucho (y en el sur llueve mucho), las ventas caían. Si había un fin de semana largo y la gente viajaba, las ventas caían. No tenían forma de vender fuera de su radio de 5 kilómetros.</p>

<p>El dueño sabía que necesitaba vender online, pero había intentado con un Shopify básico que no generó ni una sola venta en tres meses. La conclusión a la que llegó — "el e-commerce no funciona para cerveza artesanal" — era equivocada. El problema no era el canal. Era la ejecución.</p>

<h2>Lo que construimos</h2>

<p>No empezamos por el sitio. Empezamos por entender el recorrido del cliente. ¿Quién compra cerveza artesanal online? ¿Por qué lo haría en vez de ir al súper? ¿Qué lo convencería de probar una marca que no conoce?</p>

<p>Con esas respuestas diseñamos un funnel completo:</p>

<ul>
<li><strong>Landing de captura.</strong> Una página enfocada en un solo producto: un pack de degustación de 6 cervezas con despacho incluido. Sin catálogo completo, sin distracciones. Un producto, una oferta, un botón.</li>
<li><strong>Secuencia de emails.</strong> Los visitantes que no compraban de inmediato dejaban su email a cambio de un descuento. Una secuencia de 4 emails los llevaba de "interesado" a "comprador" en 7 días.</li>
<li><strong>Página de producto optimizada.</strong> Fotos profesionales, descripciones que contaban la historia de cada cerveza, y reviews reales de clientes del taproom.</li>
<li><strong>Sistema de despacho.</strong> Integración con un courier local para despacho en 24-48 horas dentro de la región, y envío nacional en 3-5 días.</li>
</ul>

<h2>Los resultados</h2>

<p>En los primeros 90 días después del lanzamiento:</p>

<ul>
<li><strong>+120% en leads capturados</strong> comparado con el periodo anterior (que era prácticamente cero, así que la barra estaba baja, pero el volumen fue real).</li>
<li><strong>+35% en ventas online</strong> como porcentaje del revenue total. Pasaron de 0% a que un tercio de sus ingresos viniera de pedidos online.</li>
<li><strong>Ticket promedio 40% mayor</strong> en ventas online vs. ventas en taproom. La gente que compra online tiende a llevar packs más grandes.</li>
<li><strong>Tasa de recompra del 28%</strong> en los primeros 3 meses. Casi un tercio de los compradores volvió a pedir.</li>
</ul>

<h2>Lo que aprendimos</h2>

<p>El e-commerce no falla por el canal. Falla porque la mayoría de los negocios ponen un catálogo online y esperan que la gente aparezca. Sin un embudo claro, sin una propuesta de valor definida, y sin seguimiento post-visita, es como abrir una tienda en una calle sin tráfico y sin vitrina.</p>

<p>Puchacay funcionó porque tratamos el e-commerce como un sistema de ventas, no como un sitio web. Cada pieza tenía un propósito: atraer, convencer, convertir, y retener.</p>

<p>En Villelabs construimos sistemas de venta digital para negocios que tienen un buen producto pero no están capturando la demanda que existe online. Si tu negocio está en una situación parecida, hablemos.</p>
`,
  },
  {
    slug: 'puchacay-case-doubled-sales',
    title: 'How Puchacay Doubled Their Online Sales with an E-commerce Funnel',
    date: 'March 2026',
    excerpt:
      'A craft brewery that went from zero online sales to a full e-commerce funnel. +120% leads, +35% online sales. This is the story.',
    category: 'Case Study',
    readTime: '5 min read',
    keywords: [
      'e-commerce case study',
      'craft brewery online sales',
      'sales funnel results',
      'increase online sales',
      'e-commerce funnel',
    ],
    language: 'en',
    content: `
<p>When Puchacay reached out to us, they had a problem that sounds familiar: a craft brewery with an excellent product, loyal customers at their taproom, and absolutely zero digital presence generating sales. Their website was a static page with a PDF menu and a link to Google Maps. That was it.</p>

<h2>The starting point</h2>

<p>Puchacay is a craft brewery from southern Chile with a solid reputation in their local community. But their business depended 100% on physical foot traffic. If it rained heavily (and in southern Chile it rains a lot), sales dropped. If there was a long weekend and people traveled, sales dropped. They had no way to sell outside a 5-kilometer radius.</p>

<p>The owner knew he needed to sell online, but he had tried a basic Shopify store that generated zero sales in three months. His conclusion — "e-commerce does not work for craft beer" — was wrong. The problem was not the channel. It was the execution.</p>

<h2>What we built</h2>

<p>We did not start with the site. We started by understanding the customer journey. Who buys craft beer online? Why would they do it instead of going to the store? What would convince them to try a brand they have never heard of?</p>

<p>With those answers we designed a complete funnel:</p>

<ul>
<li><strong>Capture landing page.</strong> A page focused on a single product: a 6-beer tasting pack with free shipping included. No full catalog, no distractions. One product, one offer, one button.</li>
<li><strong>Email sequence.</strong> Visitors who did not buy immediately left their email in exchange for a discount. A 4-email sequence moved them from "interested" to "buyer" in 7 days.</li>
<li><strong>Optimized product page.</strong> Professional photos, descriptions that told the story behind each beer, and real reviews from taproom customers.</li>
<li><strong>Shipping system.</strong> Integration with a local courier for 24-48 hour delivery within the region, and 3-5 day national shipping.</li>
</ul>

<h2>The results</h2>

<p>In the first 90 days after launch:</p>

<ul>
<li><strong>+120% in captured leads</strong> compared to the previous period (which was practically zero, so the bar was low — but the volume was real).</li>
<li><strong>+35% in online sales</strong> as a percentage of total revenue. They went from 0% to a third of their income coming from online orders.</li>
<li><strong>40% higher average order value</strong> for online sales vs. taproom sales. People who buy online tend to order larger packs.</li>
<li><strong>28% repeat purchase rate</strong> in the first 3 months. Nearly a third of buyers came back for more.</li>
</ul>

<h2>What we learned</h2>

<p>E-commerce does not fail because of the channel. It fails because most businesses put a catalog online and wait for people to show up. Without a clear funnel, without a defined value proposition, and without post-visit follow-up, it is like opening a store on a street with no traffic and no storefront.</p>

<p>Puchacay worked because we treated e-commerce as a sales system, not a website. Every piece had a purpose: attract, convince, convert, and retain.</p>

<p>At Villelabs, we build digital sales systems for businesses that have a great product but are not capturing the demand that exists online. If your business is in a similar situation, let us talk.</p>
`,
  },
  {
    slug: 'mvp-startup-chile-costo',
    title: 'Cuánto Cuesta Desarrollar un MVP en Chile en 2026',
    date: 'Marzo 2026',
    excerpt:
      '¿Quieres lanzar tu startup pero no sabes cuánto invertir en el primer producto? Acá desglosamos costos reales de MVPs en Chile según tipo de proyecto.',
    category: 'Desarrollo',
    readTime: '5 min de lectura',
    keywords: [
      'costo MVP Chile',
      'desarrollo MVP startup',
      'cuánto cuesta app Chile',
      'MVP producto mínimo viable',
      'startup Chile desarrollo',
    ],
    language: 'es',
    content: `
<p>Tienes una idea de negocio. Tal vez ya validaste que hay demanda. Ahora necesitas construir algo: un producto mínimo viable que te permita salir al mercado, conseguir tus primeros usuarios, y aprender rápido. La pregunta inevitable es: ¿cuánto va a costar?</p>

<p>Después de construir MVPs para startups y pymes en Chile durante años, acá va la respuesta honesta: depende del tipo de producto, pero hay rangos reales que puedes usar para planificar.</p>

<h2>Tipos de MVP y sus costos reales</h2>

<p><strong>Landing page + formulario + proceso manual (1-2 semanas).</strong> Costo: $500-$1,500 USD. Este es el MVP más barato y más subestimado. En vez de construir una plataforma, creas una landing page que vende tu servicio y manejas el proceso manualmente detrás de escena. Si no validas demanda con esto, una app de $50,000 tampoco lo va a resolver.</p>

<p><strong>Web app simple — CRUD con autenticación (4-6 semanas).</strong> Costo: $3,000-$8,000 USD. Un dashboard donde los usuarios se registran, cargan datos, y ven resultados. Sin integraciones complejas, sin lógica de negocio sofisticada. Piensa en un sistema de gestión simple, un directorio, o una herramienta interna.</p>

<p><strong>Plataforma SaaS con integraciones (6-10 semanas).</strong> Costo: $8,000-$20,000 USD. Acá entran los productos que se conectan con APIs externas (pagos, email, WhatsApp, CRMs), tienen lógica de negocio compleja, y necesitan manejar múltiples tipos de usuario. Es el tipo de MVP que construimos más frecuentemente.</p>

<p><strong>App móvil nativa (8-14 semanas).</strong> Costo: $12,000-$30,000 USD. Si necesitas una app nativa para iOS y Android, el costo sube significativamente. Nuestra recomendación: a menos que tu producto requiera hardware del teléfono (cámara, GPS en tiempo real, notificaciones push críticas), empieza con una web app responsiva y migra a nativa cuando tengas tracción.</p>

<h2>Dónde se va la plata realmente</h2>

<p>El código es solo una parte del costo. Esto es lo que muchos fundadores no anticipan:</p>

<ul>
<li><strong>Diseño UX/UI.</strong> Un MVP feo puede funcionar, pero uno confuso no. Necesitas al menos un flujo de usuario claro y un diseño limpio. Esto puede ser el 20-30% del presupuesto.</li>
<li><strong>Infraestructura.</strong> Servidores, base de datos, dominio, SSL, almacenamiento. Para un MVP son $30-$100 USD/mes, pero hay que planificarlo.</li>
<li><strong>Iteraciones post-lanzamiento.</strong> El MVP no termina cuando lanzas. Los primeros usuarios van a encontrar bugs y pedir cambios. Reserva al menos un 20% del presupuesto para las primeras 4 semanas post-launch.</li>
</ul>

<h2>Los errores que salen caros</h2>

<p><strong>Construir demasiado.</strong> El error más común. Tu MVP no necesita 15 features. Necesita una que funcione tan bien que la gente pague por ella. Todo lo demás es distracción.</p>

<p><strong>Elegir la tecnología equivocada.</strong> No necesitas microservicios, Kubernetes, ni una arquitectura para un millón de usuarios cuando tienes cero. Usa tecnología probada, un stack simple, y escala cuando tengas el problema de escala.</p>

<p><strong>No definir qué vas a medir.</strong> Si lanzas tu MVP sin saber qué métricas importan, vas a tomar decisiones basadas en opiniones en vez de datos. Define tus KPIs antes de escribir la primera línea de código.</p>

<h2>La pregunta correcta</h2>

<p>En vez de "cuánto cuesta un MVP", la mejor pregunta es "cuál es la forma más barata de validar mi hipótesis de negocio". A veces la respuesta es un MVP de $15,000. A veces es una landing page de $800 y 50 llamadas en frío.</p>

<p>En Villelabs ayudamos a startups y pymes a definir el alcance correcto de su MVP y construirlo en ciclos cortos con presupuesto claro. Si tienes una idea y quieres saber cuál sería el camino más inteligente para llevarla al mercado, conversemos.</p>
`,
  },
  {
    slug: 'mvp-startup-cost-chile',
    title: 'How Much Does It Cost to Build an MVP in Chile in 2026?',
    date: 'March 2026',
    excerpt:
      'Want to launch your startup but unsure how much to invest in the first product? Here is a real breakdown of MVP costs in Chile by project type.',
    category: 'Development',
    readTime: '5 min read',
    keywords: [
      'MVP cost Chile',
      'startup MVP development',
      'app development cost',
      'minimum viable product',
      'startup development Chile',
    ],
    language: 'en',
    content: `
<p>You have a business idea. Maybe you have already validated that there is demand. Now you need to build something: a minimum viable product that lets you get to market, acquire your first users, and learn fast. The inevitable question is: how much is it going to cost?</p>

<p>After building MVPs for startups and SMBs in Chile for years, here is the honest answer: it depends on the type of product, but there are real ranges you can use to plan.</p>

<h2>Types of MVP and their real costs</h2>

<p><strong>Landing page + form + manual process (1-2 weeks).</strong> Cost: $500-$1,500 USD. This is the cheapest and most underrated MVP. Instead of building a platform, you create a landing page that sells your service and handle the process manually behind the scenes. If you cannot validate demand with this, a $50,000 app will not solve it either.</p>

<p><strong>Simple web app — CRUD with authentication (4-6 weeks).</strong> Cost: $3,000-$8,000 USD. A dashboard where users sign up, upload data, and see results. No complex integrations, no sophisticated business logic. Think of a simple management system, a directory, or an internal tool.</p>

<p><strong>SaaS platform with integrations (6-10 weeks).</strong> Cost: $8,000-$20,000 USD. This is where products that connect with external APIs (payments, email, WhatsApp, CRMs), have complex business logic, and need to handle multiple user types come in. It is the type of MVP we build most frequently.</p>

<p><strong>Native mobile app (8-14 weeks).</strong> Cost: $12,000-$30,000 USD. If you need a native app for iOS and Android, the cost goes up significantly. Our recommendation: unless your product requires phone hardware (camera, real-time GPS, critical push notifications), start with a responsive web app and migrate to native once you have traction.</p>

<h2>Where the money actually goes</h2>

<p>Code is only part of the cost. Here is what many founders do not anticipate:</p>

<ul>
<li><strong>UX/UI design.</strong> An ugly MVP can work, but a confusing one cannot. You need at least a clear user flow and a clean design. This can be 20-30% of the budget.</li>
<li><strong>Infrastructure.</strong> Servers, database, domain, SSL, storage. For an MVP it is $30-$100 USD/month, but you need to plan for it.</li>
<li><strong>Post-launch iterations.</strong> The MVP does not end when you launch. Early users will find bugs and request changes. Reserve at least 20% of your budget for the first 4 weeks after launch.</li>
</ul>

<h2>The mistakes that get expensive</h2>

<p><strong>Building too much.</strong> The most common mistake. Your MVP does not need 15 features. It needs one that works so well people will pay for it. Everything else is a distraction.</p>

<p><strong>Choosing the wrong technology.</strong> You do not need microservices, Kubernetes, or an architecture for a million users when you have zero. Use proven technology, a simple stack, and scale when you have the scaling problem.</p>

<p><strong>Not defining what to measure.</strong> If you launch your MVP without knowing which metrics matter, you will make decisions based on opinions instead of data. Define your KPIs before writing the first line of code.</p>

<h2>The right question</h2>

<p>Instead of "how much does an MVP cost," the better question is "what is the cheapest way to validate my business hypothesis." Sometimes the answer is a $15,000 MVP. Sometimes it is an $800 landing page and 50 cold calls.</p>

<p>At Villelabs, we help startups and SMBs define the right scope for their MVP and build it in short cycles with a clear budget. If you have an idea and want to know the smartest path to market, let us talk.</p>
`,
  },
  {
    slug: 'automatizacion-ia-2026',
    title: 'Automatización con IA en 2026: Qué Funciona y Qué Es Puro Humo',
    date: 'Marzo 2026',
    excerpt:
      'La IA está en todos lados, pero no todo lo que brilla es oro. Acá separamos los casos de uso reales de automatización con IA de los que son pura moda.',
    category: 'IA y automatización',
    readTime: '5 min de lectura',
    keywords: [
      'automatización inteligencia artificial',
      'IA para empresas 2026',
      'automatizar procesos IA',
      'chatbot IA empresas',
      'inteligencia artificial Chile',
    ],
    language: 'es',
    content: `
<p>En 2026 es imposible abrir LinkedIn sin que alguien te diga que la IA va a transformar tu negocio. Y tienen razón — parcialmente. La inteligencia artificial está cambiando cómo operan las empresas, pero no de la forma en que la mayoría de los vendedores de humo te quieren hacer creer.</p>

<p>Después de implementar soluciones de IA para pymes y startups durante el último año, acá va nuestra perspectiva honesta sobre qué funciona, qué no, y dónde está la línea.</p>

<h2>Lo que realmente funciona</h2>

<p><strong>Atención al cliente automatizada.</strong> Este es el caso de uso más maduro. Un chatbot con IA que entiende lenguaje natural, accede a tu base de conocimiento, y puede resolver el 60-80% de las consultas sin intervención humana. La clave es el diseño del handoff: el bot tiene que saber cuándo no puede resolver algo y derivar a una persona. Esto funciona bien en WhatsApp, Instagram DMs, y widgets de sitio web.</p>

<p><strong>Calificación automática de leads.</strong> En vez de que tu equipo de ventas pase horas leyendo cada consulta para determinar si vale la pena, un sistema de IA puede analizar el mensaje, extraer información relevante (presupuesto, urgencia, tipo de necesidad), y asignar un puntaje. Tu equipo solo atiende los leads calientes. Esto reduce el tiempo de respuesta y aumenta la tasa de conversión.</p>

<p><strong>Procesamiento de documentos.</strong> Facturas, contratos, informes, emails. Si tu equipo pasa horas extrayendo datos de documentos para ingresarlos a un sistema, la IA puede hacer eso en segundos con una precisión del 95%+. No es glamoroso, pero el ROI es inmediato.</p>

<p><strong>Generación de borradores.</strong> Emails de seguimiento, propuestas iniciales, informes rutinarios. La IA no reemplaza al humano acá, pero le ahorra el 70% del tiempo de redacción. Tu equipo revisa y ajusta en vez de empezar de cero.</p>

<h2>Lo que todavía no funciona bien</h2>

<p><strong>IA como reemplazo total de personas.</strong> Si alguien te promete que un bot va a reemplazar a tu equipo de ventas completo, está mintiendo. La IA es excelente como asistente y filtro, pero las ventas complejas, las negociaciones, y las relaciones de confianza siguen requiriendo humanos.</p>

<p><strong>Automatización sin datos.</strong> La IA necesita datos para funcionar bien. Si tu negocio no tiene histórico de conversaciones, no tiene un CRM actualizado, o no tiene procesos documentados, la IA va a inventar cosas. Basura entra, basura sale.</p>

<p><strong>"Agentes" autónomos para tareas críticas.</strong> Los agentes de IA que toman decisiones sin supervisión humana son una promesa interesante, pero en 2026 todavía no son confiables para decisiones que afectan dinero, reputación, o relaciones con clientes. Usamos IA para sugerir, no para decidir.</p>

<h2>Cómo evaluar si la IA tiene sentido para tu negocio</h2>

<ul>
<li>Identifica las tareas repetitivas que consumen más tiempo de tu equipo.</li>
<li>Pregúntate: si esta tarea se hiciera mal el 5% de las veces, ¿cuál sería el impacto? Si el costo del error es bajo, es buen candidato para IA.</li>
<li>Calcula el costo actual de hacer esa tarea manualmente (horas x costo por hora). Si la automatización cuesta menos que eso en 6 meses, vale la pena.</li>
<li>Empieza con UN proceso. No intentes automatizar todo al mismo tiempo.</li>
</ul>

<h2>El enfoque correcto</h2>

<p>La IA no es magia. Es una herramienta que amplifica lo que ya funciona y automatiza lo que es repetitivo. El error es usarla como solución a problemas que son de estrategia, no de ejecución. Si tu proceso de ventas no funciona con humanos, no va a funcionar con IA.</p>

<p>En Villelabs implementamos automatizaciones con IA que resuelven problemas reales: chatbots que atienden clientes, sistemas que califican leads, y herramientas que eliminan trabajo manual. Sin humo, sin promesas imposibles. Si quieres explorar qué se puede automatizar en tu negocio, hablemos.</p>
`,
  },
  {
    slug: 'ai-automation-2026',
    title: 'AI Automation in 2026: What Works and What Is Just Hype',
    date: 'March 2026',
    excerpt:
      'AI is everywhere, but not everything that glitters is gold. Here we separate the real AI automation use cases from the ones that are just trends.',
    category: 'AI & Automation',
    readTime: '5 min read',
    keywords: [
      'AI automation business',
      'AI for business 2026',
      'automate processes AI',
      'AI chatbot enterprise',
      'artificial intelligence ROI',
    ],
    language: 'en',
    content: `
<p>In 2026 it is impossible to open LinkedIn without someone telling you AI will transform your business. And they are right — partially. Artificial intelligence is changing how companies operate, but not in the way most hype merchants want you to believe.</p>

<p>After implementing AI solutions for SMBs and startups over the past year, here is our honest perspective on what works, what does not, and where the line is.</p>

<h2>What actually works</h2>

<p><strong>Automated customer service.</strong> This is the most mature use case. An AI chatbot that understands natural language, accesses your knowledge base, and can resolve 60-80% of inquiries without human intervention. The key is handoff design: the bot has to know when it cannot resolve something and escalate to a person. This works well on WhatsApp, Instagram DMs, and website widgets.</p>

<p><strong>Automated lead qualification.</strong> Instead of your sales team spending hours reading every inquiry to determine if it is worth pursuing, an AI system can analyze the message, extract relevant information (budget, urgency, type of need), and assign a score. Your team only handles the hot leads. This reduces response time and increases conversion rates.</p>

<p><strong>Document processing.</strong> Invoices, contracts, reports, emails. If your team spends hours extracting data from documents to enter into a system, AI can do that in seconds with 95%+ accuracy. It is not glamorous, but the ROI is immediate.</p>

<p><strong>Draft generation.</strong> Follow-up emails, initial proposals, routine reports. AI does not replace the human here, but it saves them 70% of the writing time. Your team reviews and adjusts instead of starting from scratch.</p>

<h2>What still does not work well</h2>

<p><strong>AI as a total replacement for people.</strong> If someone promises you that a bot will replace your entire sales team, they are lying. AI is excellent as an assistant and filter, but complex sales, negotiations, and trust-based relationships still require humans.</p>

<p><strong>Automation without data.</strong> AI needs data to work well. If your business has no conversation history, no updated CRM, and no documented processes, AI will make things up. Garbage in, garbage out.</p>

<p><strong>Autonomous "agents" for critical tasks.</strong> AI agents that make decisions without human oversight are an interesting promise, but in 2026 they are still not reliable for decisions that affect money, reputation, or client relationships. We use AI to suggest, not to decide.</p>

<h2>How to evaluate if AI makes sense for your business</h2>

<ul>
<li>Identify the repetitive tasks that consume the most of your team's time.</li>
<li>Ask yourself: if this task were done wrong 5% of the time, what would the impact be? If the cost of error is low, it is a good candidate for AI.</li>
<li>Calculate the current cost of doing that task manually (hours x cost per hour). If automation costs less than that over 6 months, it is worth it.</li>
<li>Start with ONE process. Do not try to automate everything at the same time.</li>
</ul>

<h2>The right approach</h2>

<p>AI is not magic. It is a tool that amplifies what already works and automates what is repetitive. The mistake is using it as a solution to problems that are about strategy, not execution. If your sales process does not work with humans, it will not work with AI.</p>

<p>At Villelabs, we implement AI automations that solve real problems: chatbots that serve customers, systems that qualify leads, and tools that eliminate manual work. No hype, no impossible promises. If you want to explore what can be automated in your business, let us talk.</p>
`,
  },
  {
    slug: 'disenar-plataformas-shape-up',
    title: 'Cómo Diseñar y Construir Plataformas Complejas con Shape Up',
    date: 'Marzo 2026',
    excerpt:
      'SaaS, herramientas internas, plataformas de gestión: los proyectos complejos necesitan una metodología que funcione. Así usamos Shape Up para construirlos.',
    category: 'Metodología',
    readTime: '5 min de lectura',
    keywords: [
      'Shape Up plataformas',
      'desarrollo SaaS metodología',
      'construir plataforma software',
      'Shape Up hill charts',
      'gestión proyectos software',
    ],
    language: 'es',
    content: `
<p>Construir una plataforma compleja — un SaaS, una herramienta interna, un sistema de gestión — es un ejercicio de manejo de incertidumbre. No sabes exactamente cuánto va a tomar, no sabes todos los problemas que vas a encontrar, y las especificaciones iniciales siempre cambian cuando la realidad aparece. La pregunta es: ¿cómo manejas eso sin que el proyecto se descontrole?</p>

<p>En Villelabs usamos Shape Up para construir plataformas complejas. No es la única forma de hacerlo, pero es la que mejor nos ha funcionado. Acá te explico cómo.</p>

<h2>El concepto de apetito</h2>

<p>En Shape Up no estimamos cuánto va a tomar un proyecto. En vez de eso, definimos cuánto estamos dispuestos a invertir: el apetito. Es un cambio sutil pero fundamental.</p>

<p>Cuando dices "este feature va a tomar 6 semanas", empiezas a negociar tiempo. Cuando dices "le vamos a dar 2 semanas a este feature", empiezas a negociar alcance. Y negociar alcance es exactamente lo que necesitas cuando construyes algo complejo, porque te obliga a separar lo esencial de lo accesorio.</p>

<p>Para una plataforma SaaS típica, dividimos el desarrollo en ciclos de 2 semanas. Cada ciclo tiene un apetito claro y un entregable definido. El primer ciclo podría ser "autenticación + dashboard básico". El segundo "el flujo principal del usuario". El tercero "integraciones con APIs externas". Cada uno es independiente y cada uno entrega valor.</p>

<h2>Shaping: el trabajo invisible que hace la diferencia</h2>

<p>Antes de que el equipo de desarrollo empiece a trabajar, el proyecto pasa por una fase de shaping. Esto no es un documento de requerimientos de 50 páginas. Es un proceso donde definimos:</p>

<ul>
<li><strong>El problema real</strong> que estamos resolviendo (no la solución que el cliente imagina, sino el problema detrás de esa solución).</li>
<li><strong>Los límites</strong> del ciclo: qué está dentro del alcance y qué explícitamente no lo está.</li>
<li><strong>Los riesgos técnicos</strong> que podrían hacer que el ciclo falle. Si identificamos un riesgo grande, lo atacamos primero.</li>
<li><strong>Bocetos gruesos</strong> de la solución: no wireframes pixel-perfect, sino diagramas de flujo y bocetos en pizarra que dan dirección sin limitar la creatividad del equipo.</li>
</ul>

<p>El shaping consume entre medio día y dos días por ciclo. Parece poco, pero ese tiempo previene semanas de retrabajo.</p>

<h2>Hill charts: saber dónde estás realmente</h2>

<p>Uno de los conceptos más útiles de Shape Up son los hill charts. Imagina una colina: la subida es la fase de "averiguar cómo hacerlo" (incertidumbre alta), y la bajada es la fase de "ejecutar lo que ya sabemos" (incertidumbre baja).</p>

<p>Cada pieza del proyecto se ubica en la colina. Si algo lleva días en la cuesta de subida sin moverse, es una señal de que hay un problema no resuelto — y es mejor atacarlo ahora que en la última semana del ciclo. Esto reemplaza los "estamos al 60%" que no dicen nada con información real sobre dónde está la incertidumbre.</p>

<h2>Cool-down: el secreto para no quebrar al equipo</h2>

<p>Después de cada ciclo hay un cool-down de unos días. El equipo arregla bugs menores, explora ideas para el siguiente ciclo, o simplemente descansa. En proyectos de plataforma que duran meses, esto no es un lujo — es lo que mantiene la calidad constante. Un equipo agotado en el ciclo 5 va a producir código frágil que va a costar el doble de arreglar después.</p>

<h2>Ejemplo real: sistema de gestión de leads</h2>

<p>Un cliente necesitaba un sistema para gestionar leads desde múltiples canales (web, WhatsApp, Instagram). En vez de planificar 12 semanas de desarrollo, lo dividimos así:</p>

<ul>
<li><strong>Ciclo 1 (2 semanas):</strong> Ingesta de leads desde formulario web + vista de lista con filtros básicos.</li>
<li><strong>Ciclo 2 (2 semanas):</strong> Integración con WhatsApp Business API + asignación automática a vendedores.</li>
<li><strong>Ciclo 3 (2 semanas):</strong> Dashboard de métricas + pipeline visual tipo Kanban.</li>
<li><strong>Ciclo 4 (2 semanas):</strong> Integración con Instagram DMs + calificación automática con IA.</li>
</ul>

<p>Al final del ciclo 2, el cliente ya estaba usando el sistema en producción. Los ciclos 3 y 4 se ajustaron según lo que aprendimos con usuarios reales. Eso no hubiera sido posible con un plan rígido de 3 meses.</p>

<p>En Villelabs usamos Shape Up para construir plataformas que se entregan por partes funcionales, no como un big bang al final. Si tienes un proyecto complejo y quieres saber cómo lo abordaríamos, hablemos.</p>
`,
  },
  {
    slug: 'designing-platforms-shape-up',
    title: 'How to Design and Build Complex Platforms with Shape Up',
    date: 'March 2026',
    excerpt:
      'SaaS, internal tools, management platforms: complex projects need a methodology that works. This is how we use Shape Up to build them.',
    category: 'Methodology',
    readTime: '5 min read',
    keywords: [
      'Shape Up platforms',
      'SaaS development methodology',
      'build software platform',
      'Shape Up hill charts',
      'software project management',
    ],
    language: 'en',
    content: `
<p>Building a complex platform — a SaaS, an internal tool, a management system — is an exercise in managing uncertainty. You do not know exactly how long it will take, you do not know all the problems you will encounter, and initial specifications always change when reality shows up. The question is: how do you manage that without the project spiraling out of control?</p>

<p>At Villelabs we use Shape Up to build complex platforms. It is not the only way to do it, but it is the one that has worked best for us. Here is how.</p>

<h2>The concept of appetite</h2>

<p>In Shape Up we do not estimate how long a project will take. Instead, we define how much we are willing to invest: the appetite. It is a subtle but fundamental shift.</p>

<p>When you say "this feature will take 6 weeks," you start negotiating time. When you say "we are giving this feature 2 weeks," you start negotiating scope. And negotiating scope is exactly what you need when building something complex, because it forces you to separate the essential from the nice-to-have.</p>

<p>For a typical SaaS platform, we divide development into 2-week cycles. Each cycle has a clear appetite and a defined deliverable. The first cycle might be "authentication + basic dashboard." The second "the main user flow." The third "integrations with external APIs." Each one is independent and each one delivers value.</p>

<h2>Shaping: the invisible work that makes the difference</h2>

<p>Before the development team starts working, the project goes through a shaping phase. This is not a 50-page requirements document. It is a process where we define:</p>

<ul>
<li><strong>The real problem</strong> we are solving (not the solution the client imagines, but the problem behind that solution).</li>
<li><strong>The boundaries</strong> of the cycle: what is in scope and what is explicitly out.</li>
<li><strong>The technical risks</strong> that could make the cycle fail. If we identify a big risk, we tackle it first.</li>
<li><strong>Rough sketches</strong> of the solution: not pixel-perfect wireframes, but flow diagrams and whiteboard sketches that give direction without limiting the team's creativity.</li>
</ul>

<p>Shaping takes between half a day and two days per cycle. It seems short, but that time prevents weeks of rework.</p>

<h2>Hill charts: knowing where you actually are</h2>

<p>One of the most useful concepts in Shape Up is hill charts. Imagine a hill: the uphill side is the "figuring out how to do it" phase (high uncertainty), and the downhill side is the "executing what we already know" phase (low uncertainty).</p>

<p>Each piece of the project sits on the hill. If something has been stuck on the uphill side for days without moving, it is a signal that there is an unresolved problem — and it is better to address it now than in the last week of the cycle. This replaces the meaningless "we are 60% done" with real information about where uncertainty lives.</p>

<h2>Cool-down: the secret to not burning out the team</h2>

<p>After each cycle there is a cool-down period of a few days. The team fixes minor bugs, explores ideas for the next cycle, or simply recharges. In platform projects that last months, this is not a luxury — it is what keeps quality consistent. A burned-out team in cycle 5 will produce fragile code that costs twice as much to fix later.</p>

<h2>Real example: lead management system</h2>

<p>A client needed a system to manage leads from multiple channels (web, WhatsApp, Instagram). Instead of planning 12 weeks of development, we split it like this:</p>

<ul>
<li><strong>Cycle 1 (2 weeks):</strong> Lead ingestion from web form + list view with basic filters.</li>
<li><strong>Cycle 2 (2 weeks):</strong> WhatsApp Business API integration + automatic assignment to salespeople.</li>
<li><strong>Cycle 3 (2 weeks):</strong> Metrics dashboard + visual Kanban-style pipeline.</li>
<li><strong>Cycle 4 (2 weeks):</strong> Instagram DM integration + automatic AI-based lead scoring.</li>
</ul>

<p>By the end of cycle 2, the client was already using the system in production. Cycles 3 and 4 were adjusted based on what we learned from real users. That would not have been possible with a rigid 3-month plan.</p>

<p>At Villelabs, we use Shape Up to build platforms that ship in functional increments, not as a big bang at the end. If you have a complex project and want to know how we would approach it, let us talk.</p>
`,
  },
];

/** Notas publicadas: índice, «Más artículos», sitemap. */
export const blogPosts: BlogPost[] = todasLasNotas.filter((p) => !NOTAS_DESPUBLICADAS.has(p.slug));

/** Busca en todas (también las despublicadas), para que las páginas archivadas sigan compilando si se restauran. */
export function getBlogPost(slug: string): BlogPost | undefined {
  return todasLasNotas.find((post) => post.slug === slug);
}
