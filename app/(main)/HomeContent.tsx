'use client';

import Link from 'next/link';
import { ArrowRight, Calendar, Compass, FileText, Inbox, Megaphone, MessageCircle, Search, Shield, Users, ChevronDown, Quote } from 'lucide-react';
import { useTranslation } from '@/lib/i18n';
import { NOTA_IVA, PRECIOS_AGENTES, PRECIO_CTO_USD, TEXTO_PRECIO_AGENTES, uf, usd } from '@/lib/precios';
import HeroFondo from '@/components/HeroFondo';
import { FAQ_HOME } from '@/lib/faq';
import AgenteTrabajando from '@/components/AgenteTrabajando';

/*
 * Home de Villelab (26-oct-2026). Estructura tipo ewaffle.cl: una promesa, el problema en tres líneas,
 * tres ofertas, cómo trabajamos, prueba real, preguntas y un solo llamado repetido.
 * Precios: solo desde lib/precios.ts, espejo de VPM/Villelabs/pricing/price-book.json (los mismos que /catalogo y /agentes).
 */

const WHATSAPP = 'https://wa.me/56920115198';

// Nombres que Álvaro autorizó mostrar. Sin logo => insignia de texto.
// `color`: logos tipo sello (fondo propio) que se ven mal en blanco plano; van con sus colores.
type Cliente = { nombre: string; logo?: string; nota?: string; color?: boolean };
const CORPORACIONES: Cliente[] = [
  { nombre: 'LATAM Airlines', logo: '/logos/latam.svg' },
  { nombre: 'CMPC', logo: '/logos/cmpc.svg' },
  { nombre: 'Kimberly-Clark', logo: '/logos/kimberly-clark.svg' },
  { nombre: 'PepsiCo', logo: '/logos/pepsico.svg' },
  { nombre: 'HarperCollins', logo: '/logos/harpercollins.png' },
];
const CORPORACIONES_EWAFFLE: Cliente[] = [
  { nombre: 'ACHS', logo: '/logos/achs.svg', color: true },
  { nombre: 'Duoc UC', logo: '/logos/duoc-uc.svg' },
  { nombre: 'AIEP', logo: '/logos/aiep.svg' },
  { nombre: 'Universidad Santo Tomás', logo: '/logos/ust.svg' },
  { nombre: 'UNIACC', logo: '/logos/uniacc.svg' },
  { nombre: 'Universidad Gabriela Mistral', logo: '/logos/ugm.svg' },
  { nombre: 'Coanil', logo: '/logos/coanil.png' },
];
const MEDIANAS: Cliente[] = [
  { nombre: 'Jooycar', logo: '/logos/jooycar.svg' },
  { nombre: 'We Techs', logo: '/logos/wetechs.svg' },
  { nombre: 'Progreso', logo: '/logos/progreso.png' },
  { nombre: 'Buffalo Waffles', logo: '/logos/buffalo.webp', color: true },
  { nombre: 'Cervecería Puchacay' },
  { nombre: 'Defensa Total' },
  { nombre: 'Conexión Industrial' },
];
const PROPIOS: Cliente[] = [
  { nombre: 'Ewaffle', logo: '/logos/ewaffle.png' },
  { nombre: 'Fidelidapp', logo: '/logos/fidelidapp.png' },
];

const COPY = {
  es: {
    kicker: 'Ordeno ventas y atención de empresas',
    titulo: 'Agentes de IA que hacen el trabajo repetitivo de tu equipo.',
    bajada:
      'Los instalamos, los conectamos a tu información y los operamos contigo. Leen, ordenan, redactan y hacen seguimiento. Lo que compromete plata, alcance o fechas, te lo preguntan.',
    ctaPrincipal: 'Agenda un diagnóstico',
    ctaCatalogo: 'Pruébalos en el catálogo',
    whatsappTexto: 'Hola, vengo de villelab.com y quiero saber si un agente tiene sentido para mi equipo.',
    problemaKicker: 'El problema',
    problemaTitulo: 'Tu equipo pierde horas en tareas que se repiten.',
    problemas: [
      'Correos que hay que leer, separar y responder, todos los días.',
      'Propuestas, seguimientos y reportes que se arman a mano, uno por uno.',
      'Ya probaron ChatGPT, pero conversa: no hace el trabajo ni conoce tu negocio.',
    ],
    ofertasKicker: 'Qué hacemos',
    ofertasTitulo: 'Tres formas de trabajar juntos.',
    ofertas: [
      {
        icon: Compass,
        tag: 'Para partir',
        titulo: 'Reunión de descubrimiento',
        texto: 'Te cuento en qué se va el tiempo de tu equipo y con qué agente partiría yo.',
        precio: 'gratis · 30 minutos',
        href: '/agentes',
      },
      {
        icon: Users,
        tag: 'Servicio mensual',
        titulo: 'Agentes como servicio',
        texto: 'Un agente que conoce el negocio, sus herramientas y sus límites. Lo implementamos y lo mantenemos funcionando cada mes.',
        precio: TEXTO_PRECIO_AGENTES.es,
        nota: `Mantenimiento ${uf(PRECIOS_AGENTES.mantenimientoUF)} al mes con tu licencia de Claude, o ${uf(PRECIOS_AGENTES.mantenimientoConLicenciaUF)} con la licencia incluida.`,
        href: '/agentes',
        destacado: true,
      },
      {
        icon: Search,
        tag: 'Dirección técnica',
        titulo: 'CTO fraccional',
        texto: 'Si lo que necesitas es alguien que dirija la parte técnica de un proyecto propio.',
        precio: `desde ${usd(PRECIO_CTO_USD)}/mes`,
        href: '/catalogo#formato-07',
      },
    ],
    verEnCatalogo: 'Ver detalle',
    pasosKicker: 'Cómo trabajamos',
    pasosTitulo: 'De la primera llamada a agentes trabajando.',
    pasos: [
      { n: '01', titulo: 'Reunión de descubrimiento', texto: 'Sin costo, 30 minutos. Vemos qué tareas se repiten en tu equipo y con qué agente partir.' },
      { n: '02', titulo: 'Implementación', texto: `Desde ${uf(PRECIOS_AGENTES.implementacionUF)}. Lo conectamos a tus herramientas, con permisos por persona. Cada uno sale usándolo en una tarea real.` },
      { n: '03', titulo: 'Mantenimiento', texto: `Desde ${uf(PRECIOS_AGENTES.mantenimientoUF)} al mes. Lo mantenemos, sumamos tareas nuevas y lo mejoramos todos los meses.` },
    ],
    pruebaKicker: 'Por qué creernos',
    pruebaTitulo: 'Es el mismo sistema con el que operamos nuestros propios negocios.',
    pruebaBajada:
      'Ewaffle y Fidelidapp funcionan todos los días con estos agentes. No te vendemos una demo: te instalamos lo que ya usamos.',
    agentes: [
      { icon: Inbox, texto: 'Ordenan el correo y dejan las respuestas escritas' },
      { icon: FileText, texto: 'Arman propuestas con la lista de precios' },
      { icon: Calendar, texto: 'Sincronizan calendarios para que nadie te agende encima' },
      { icon: Megaphone, texto: 'Producen y publican contenido' },
    ],
    freno: 'El freno: nada que comprometa plata, alcance o una fecha de entrega sale sin el sí de una persona.',
    autor: 'Lo dirige Álvaro Villena · Ex-LATAM Airlines · Ex-PepsiCo vía Toptal · +8 años liderando equipos de producto.',
    clientesKicker: 'Con quién he trabajado',
    clientesTitulo: 'Experiencia con grandes corporaciones y empresas medianas.',
    grupoCorporaciones: 'Grandes corporaciones',
    viaEwaffle: 'Con Ewaffle, mi empresa de formación digital',
    grupoMedianas: 'Empresas medianas y startups',
    propios: 'Mis propios negocios, operados con agentes',
    faqKicker: 'Preguntas',
    faqTitulo: 'Lo que suelen preguntarnos.',
    faq: FAQ_HOME.es,
    finalTitulo: 'Partimos por entender tu operación, no por vender un agente.',
    finalBajada: 'En 30 minutos vemos qué tareas se repiten en tu equipo y si un agente tiene sentido.',
  },
  en: {
    kicker: 'Applied AI for work · Agents and workflows',
    titulo: 'AI agents that do your team’s repetitive work.',
    bajada:
      'We install them, connect them to your information and run them with you. They read, sort, draft and follow up. Anything that commits money, scope or dates, they ask you first.',
    ctaPrincipal: 'Book a diagnostic',
    ctaCatalogo: 'Try them in the catalog',
    whatsappTexto: 'Hi, I found villelab.com and want to know if an agent makes sense for my team.',
    problemaKicker: 'The problem',
    problemaTitulo: 'Your team loses hours on repetitive tasks.',
    problemas: [
      'Emails to read, sort and answer, every single day.',
      'Proposals, follow-ups and reports built by hand, one by one.',
      'You tried ChatGPT, but it chats: it doesn’t do the work or know your business.',
    ],
    ofertasKicker: 'What we do',
    ofertasTitulo: 'Three ways to work together.',
    ofertas: [
      { icon: Compass, tag: 'To start', titulo: 'Discovery call', texto: 'I’ll show you where your team’s time goes and which agent I’d start with.', precio: 'free · 30 minutes', href: '/agentes' },
      { icon: Users, tag: 'Monthly service', titulo: 'Agents as a Service', texto: 'An agent that knows the business, its tools and its limits. We set it up and keep it running every month.', precio: TEXTO_PRECIO_AGENTES.en, nota: 'Claude licenses (~USD 25–30 per person/month) are paid by your company directly.', href: '/agentes', destacado: true },
      { icon: Search, tag: 'Technical leadership', titulo: 'Fractional CTO', texto: 'When you need someone to lead the technical side of your own project.', precio: `from ${usd(PRECIO_CTO_USD)}/month`, href: '/catalogo#formato-07' },
    ],
    verEnCatalogo: 'See details',
    pasosKicker: 'How we work',
    pasosTitulo: 'From the first call to agents at work.',
    pasos: [
      { n: '01', titulo: 'Discovery call', texto: 'Free, 30 minutes. We look at which tasks repeat in your team and which agent to start with.' },
      { n: '02', titulo: 'Setup', texto: `From ${uf(PRECIOS_AGENTES.implementacionUF)}. We connect it to your tools with per-person permissions. Everyone leaves using it on a real task.` },
      { n: '03', titulo: 'Upkeep', texto: `From ${uf(PRECIOS_AGENTES.mantenimientoUF)} per month. We maintain it, add new tasks and improve it every month.` },
    ],
    pruebaKicker: 'Why trust us',
    pruebaTitulo: 'It’s the same system we use to run our own businesses.',
    pruebaBajada: 'Ewaffle and Fidelidapp run on these agents every day. We don’t sell you a demo: we install what we already use.',
    agentes: [
      { icon: Inbox, texto: 'Sort email and leave replies drafted' },
      { icon: FileText, texto: 'Build proposals from the price list' },
      { icon: Calendar, texto: 'Sync calendars so nobody double-books you' },
      { icon: Megaphone, texto: 'Produce and publish content' },
    ],
    freno: 'The brake: nothing that commits money, scope or a delivery date goes out without a person’s yes.',
    autor: 'Led by Álvaro Villena · Ex-LATAM Airlines · Ex-PepsiCo via Toptal · 8+ years leading product teams.',
    clientesKicker: 'Who I’ve worked with',
    clientesTitulo: 'Experience with large corporations and mid-sized companies.',
    grupoCorporaciones: 'Large corporations',
    viaEwaffle: 'With Ewaffle, my digital learning company',
    grupoMedianas: 'Mid-sized companies and startups',
    propios: 'My own businesses, run with agents',
    faqKicker: 'Questions',
    faqTitulo: 'What people usually ask.',
    faq: FAQ_HOME.en,
    finalTitulo: 'We start by understanding your operation, not by selling an agent.',
    finalBajada: 'In 30 minutes we look at which tasks repeat in your team and whether an agent makes sense.',
  },
};

/*
 * 24-nov-2026 · portada con más prueba propia (pedido de Álvaro; textos de la auditoría de Santi y tamaños de la auditoría
 * visual, ambas del 24-nov en ~/.claude/marca-alvaro/planes/). Solo en español; la versión en inglés queda como estaba.
 * Límites: cifras de sus negocios en proporciones, sin nombres de clientes, sin precio del taller. No se tocaron el muro
 * de logos, la cita de Jooycar ni «+8 años» (decisiones pendientes de Álvaro).
 */
const CIFRAS = [
  { cifra: 'Casi el triple', texto: 'de proyectos en Ewaffle, mi agencia, de 2025 a 2026, mientras empezaba a trabajar con asistentes a diario.' },
  { cifra: '46 de cada 100', texto: 'mensajes llegan entre las 21:00 y las 9:00, en uno de los negocios que acompañamos con Fidelidapp (30 días al 17 de noviembre).' },
  { cifra: 'Cerca de 6 de cada 100', texto: 'conversaciones por WhatsApp terminan en reserva, en 5 negocios que usan Fidelidapp con nuestro acompañamiento (30 días al 17 de noviembre).' },
];
const CIFRAS_NOTA = 'Cifras de mis negocios y de negocios que usan Fidelidapp, sin nombres. No son una promesa de lo que vas a obtener.';

const MINI_CASOS: { nombre: string; logo?: string; lineas: string[] }[] = [
  {
    nombre: 'Ewaffle, mi agencia',
    logo: '/logos/ewaffle.png',
    lineas: ['Casi el triple de proyectos de 2025 a 2026.', 'En ese tiempo empecé a trabajar con asistentes a diario.', 'Me dejan el estado del día: yo leo y decido.'],
  },
  {
    nombre: 'Fidelidapp',
    logo: '/logos/fidelidapp.png',
    lineas: [
      'En los 30 días al 17 de noviembre respondió por WhatsApp en 5 negocios, con lo que cada uno le enseñó.',
      'Cerca de 6 de cada 100 conversaciones terminaron en reserva.',
      'En Instagram, cuando alguien comenta la palabra, recibe la respuesta que tú aprobaste una vez.',
    ],
  },
  {
    nombre: 'Lo que me costó aprender',
    lineas: [
      'El error que más me costó fue no saber delegar: tenía que estar muy encima.',
      'El asistente de mis calendarios chocó cuatro veces antes de funcionar, y cada choque dejó una regla nueva.',
      'Hoy, si no puede leer un calendario, no borra nada: prefiere detenerse a equivocarse.',
    ],
  },
];
const MINI_CASOS_CIERRE = [
  'En Ewaffle y Fidelidapp, mis dos negocios, trabajo así cada día hábil. Es el mismo método que uso cuando lo armamos contigo.',
  'Por eso parto siempre igual: primero escribimos lo que puede y no puede hacer, y después se enciende.',
];

const CAMINOS: { estado: string; titulo: string; texto: string; cta: string; href: string; externo?: boolean }[] = [
  {
    estado: 'En vivo el mié 2 de diciembre',
    titulo: 'Aprende a armarlo tú',
    texto: 'Taller en vivo: armas tu asistente y lo conectas a un número de prueba, en 90 minutos. Mié 2 de diciembre, 17:00 de Chile. Inscripciones desde el jueves 26.',
    cta: 'Únete a la lista',
    href: '/lista?src=portada',
  },
  {
    estado: 'En 5 negocios (30 días al 17 de noviembre)',
    titulo: 'Úsalo listo',
    texto: 'Fidelidapp, con agenda: te lo dejamos funcionando.',
    cta: 'Conoce Fidelidapp',
    href: 'https://fidelidapp.cl/?utm_source=villelab.com&utm_medium=home&utm_campaign=por-donde-partir',
    externo: true,
  },
  {
    estado: 'Lo uso a diario en mis dos negocios',
    titulo: 'Que lo armemos contigo',
    texto: 'Un asistente a medida para tu equipo, conectado a tus herramientas.',
    cta: 'Agenda un diagnóstico',
    href: '/diagnostic',
  },
];

const NOTAS_BLOG = [
  {
    titulo: 'Le pedí a una IA que revisara su propia respuesta.',
    texto: 'Marcó cuatro detalles y dejó pasar una promesa. Te cuento qué cambié.',
    href: '/blog/ia-revisa-lo-que-escribio',
  },
  {
    titulo: 'Qué puede hacer tu asistente sin preguntarte.',
    texto: 'Lo que se deshace, lo hace solo. Lo que compromete plata, alcance o una fecha, me lo pregunta.',
    href: '/blog/agente-decide-solo-o-pregunta',
  },
];

function Kicker({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{children}</p>;
}

function Ctas({ c, catalogo = true }: { c: (typeof COPY)['es']; catalogo?: boolean }) {
  return (
    <div className="mt-5 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
      <Link href="/diagnostic" className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-rosa px-6 text-lg font-bold text-[#0f172a] hover:bg-[#ff5c9f]">
        {c.ctaPrincipal} <ArrowRight className="h-5 w-5" />
      </Link>
      {catalogo && (
        <Link href="/catalogo" className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/15 px-6 text-sm text-slate-200 hover:border-white/30">
          {c.ctaCatalogo}
        </Link>
      )}
      <a
        href={`${WHATSAPP}?text=${encodeURIComponent(c.whatsappTexto)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-green-500/30 px-6 text-sm text-green-300 hover:border-green-500/60"
      >
        <MessageCircle className="h-4 w-4" /> WhatsApp
      </a>
    </div>
  );
}

function Logo({ c }: { c: Cliente }) {
  return (
    <li className="flex h-20 flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-center" title={c.nombre}>
      {c.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={c.logo} alt={c.nombre} loading="lazy" className={`max-h-10 max-w-full object-contain ${c.color ? '' : 'opacity-80 brightness-0 invert'}`} />
      ) : (
        <span className="text-sm font-medium leading-tight text-slate-200">{c.nombre}</span>
      )}
      {c.nota ? <span className="mt-1 text-[11px] text-slate-500">{c.nota}</span> : null}
    </li>
  );
}

function Grupo({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <div className="mt-10">
      <h3 className="text-sm uppercase tracking-wider text-slate-400">{titulo}</h3>
      <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">{children}</ul>
    </div>
  );
}

function Pregunta({ q, a }: { q: string; a: string }) {
  // 13-nov-2026 (AI SEO): <details> nativo. Se ve igual (cerrada, se abre al tocar), pero la respuesta queda en el HTML
  // prerenderizado para buscadores y asistentes de IA, que antes solo veían la pregunta.
  return (
    <details className="group border-b border-white/10">
      <summary className="flex min-h-[56px] w-full cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-base text-white sm:text-lg [&::-webkit-details-marker]:hidden">
        {q}
        <ChevronDown className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-open:rotate-180" aria-hidden />
      </summary>
      <p className="pb-5 pr-8 text-slate-300">{a}</p>
    </details>
  );
}

export default function HomeContent() {
  const { language, t } = useTranslation();
  const c = COPY[language === 'en' ? 'en' : 'es'];
  const jooycar = t.trust.testimonials.find((x) => x.name === 'Jooycar');
  const es = language !== 'en';

  return (
    <main className="relative w-full overflow-x-hidden bg-slate-950" id="home" aria-label="Main content">
      {/* Promesa (fondo animado detrás, ver components/HeroFondo.tsx) */}
      <section className="relative isolate overflow-hidden" data-hero>
        <HeroFondo />
        <div className="mx-auto grid max-w-6xl gap-12 px-4 pb-24 pt-24 sm:px-6 sm:pt-36 md:pb-28 md:pt-44 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-10">
          <div className="min-w-0">
            {/* Salida para el dueño de pyme (análisis UX «Rodrigo», 8-nov-2026). 24-nov-2026: lleva a la lista del taller, ya no al esqueleto. */}
            {language !== 'en' && (
              <Link
                href="/lista?src=portada-franja"
                className="mb-4 flex min-h-[48px] w-full max-w-2xl items-center gap-2 rounded-2xl border border-[#5fb2dd]/40 bg-[#5fb2dd]/10 px-3 py-2 text-sm sm:gap-3 sm:px-4 leading-snug text-slate-100 hover:border-[#5fb2dd] sm:mb-6 sm:py-3 sm:text-base"
              >
                <MessageCircle className="hidden h-5 w-5 shrink-0 sm:block text-[#5fb2dd]" aria-hidden />
                <span className="min-w-0 flex-1">
                  <strong className="text-white">¿Respondes a mano lo mismo por WhatsApp?</strong> Taller en vivo el 2 de diciembre
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#5fb2dd]" aria-hidden />
              </Link>
            )}
            <Kicker>{c.kicker}</Kicker>
            <h1 className="mt-3 max-w-4xl font-serif text-[2rem] leading-[1.15] sm:mt-5 sm:leading-tight text-white sm:text-5xl lg:text-[3.4rem]">{c.titulo}</h1>
            <p className="mt-4 max-w-2xl text-base leading-snug text-slate-300 sm:mt-6 sm:text-lg sm:leading-normal">{c.bajada}</p>
            <Ctas c={c} catalogo={false} />
            {/* Cifras propias, justo bajo los botones (24-nov-2026). Una sola placa, una cifra por fila. */}
            {es && (
              <section id="cifras" aria-labelledby="cifras-titulo" className="mt-10 max-w-2xl rounded-3xl border border-white/10 bg-slate-950/80 p-5 sm:p-7">
                <h2 id="cifras-titulo" className="text-base font-semibold text-[#5fb2dd]">Lo que pasa en mis negocios</h2>
                <dl className="mt-2 divide-y divide-white/10">
                  {CIFRAS.map((x) => (
                    <div key={x.cifra} className="py-4">
                      <dt className="font-serif text-[2.5rem] leading-[1.1] text-white">{x.cifra}</dt>
                      <dd className="mt-1.5 text-base leading-snug text-slate-200">{x.texto}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-2 text-base leading-snug text-slate-300">{CIFRAS_NOTA}</p>
              </section>
            )}
          </div>
          {/* Panel "agente trabajando": a la derecha en escritorio. En celular (es) lo reemplazan las cifras. */}
          <div className={`min-w-0 justify-center lg:justify-end ${es ? 'hidden lg:flex' : 'flex'}`}>
            <AgenteTrabajando lang={language === 'en' ? 'en' : 'es'} />
          </div>
        </div>
      </section>

      {/* Problema */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <Kicker>{c.problemaKicker}</Kicker>
        <h2 className="mt-3 max-w-3xl font-serif text-3xl text-white sm:text-4xl">{c.problemaTitulo}</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {c.problemas.map((p) => (
            <li key={p} className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 text-slate-300">
              {p}
            </li>
          ))}
        </ul>
      </section>

      {/* Por dónde partir: la escalera con estado real (24-nov-2026) */}
      {es && (
        <section id="por-donde-partir" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="font-serif text-3xl text-white sm:text-4xl">Por dónde partir</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {CAMINOS.map((x) => (
              <article key={x.titulo} className="flex flex-col rounded-3xl border border-white/10 bg-white/[0.02] p-6 pr-[4.5rem] sm:pr-6">
                <p className="text-base font-semibold text-[#5fb2dd]">{x.estado}</p>
                <h3 className="mt-3 text-2xl text-white">{x.titulo}</h3>
                <p className="mt-3 flex-1 text-lg leading-snug text-slate-200">{x.texto}</p>
                {x.externo ? (
                  <a href={x.href} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-[48px] items-center gap-2 text-lg font-semibold text-white underline decoration-[#5fb2dd] underline-offset-4 hover:text-[#5fb2dd]">
                    {x.cta} <ArrowRight className="h-5 w-5" aria-hidden />
                  </a>
                ) : (
                  <Link href={x.href} className="mt-5 inline-flex min-h-[48px] items-center gap-2 text-lg font-semibold text-white underline decoration-[#5fb2dd] underline-offset-4 hover:text-[#5fb2dd]">
                    {x.cta} <ArrowRight className="h-5 w-5" aria-hidden />
                  </Link>
                )}
              </article>
            ))}
          </div>
          <p className="mt-6 pr-[4.5rem] text-base text-slate-300 sm:pr-0">
            ¿Prefieres leer primero? La Guía y el curso están en la{' '}
            <Link href="/academia" className="inline-flex min-h-[44px] items-center font-semibold text-[#5fb2dd] underline underline-offset-4 hover:text-white">
              Academia
            </Link>
            .
          </p>
        </section>
      )}

      {/* Ofertas */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <Kicker>{c.ofertasKicker}</Kicker>
        <h2 className="mt-3 font-serif text-3xl text-white sm:text-4xl">{c.ofertasTitulo}</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {c.ofertas.map((o) => {
            const Icon = o.icon;
            return (
              <article
                key={o.titulo}
                className={`flex flex-col rounded-3xl border p-6 ${o.destacado ? 'border-accent/50 bg-accent/[0.07]' : 'border-white/10 bg-white/[0.02]'}`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="h-6 w-6 text-accent" />
                  <span className="rounded-full border border-white/10 px-3 py-1 text-[11px] uppercase tracking-wider text-slate-400">{o.tag}</span>
                </div>
                <h3 className="mt-5 text-2xl text-white">{o.titulo}</h3>
                <p className="mt-3 flex-1 text-slate-300">{o.texto}</p>
                <p className="mt-5 text-sm font-medium text-accent">{o.precio}</p>
                {'nota' in o && o.nota ? <p className="mt-2 text-xs text-slate-500">{o.nota}</p> : null}
                <Link href={o.href} className="mt-6 inline-flex min-h-[44px] items-center gap-2 text-sm text-slate-200 hover:text-white">
                  {c.verEnCatalogo} <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            );
          })}
        </div>
        {es && (
          <div className="mt-10 border-t border-white/10 pt-8">
            <h3 className="text-xl text-white">{c.pasosTitulo}</h3>
            <ol className="mt-4 grid gap-x-8 gap-y-4 md:grid-cols-3">
              {c.pasos.map((p) => (
                <li key={p.n} className="text-base leading-snug text-slate-300">
                  <strong className="font-semibold text-white">
                    {p.n} · {p.titulo}.
                  </strong>{' '}
                  {p.texto}
                </li>
              ))}
            </ol>
          </div>
        )}
        <p className="mt-6 text-sm text-slate-400">{NOTA_IVA[language === 'en' ? 'en' : 'es']}</p>
      </section>

      {/* Cómo trabajamos (solo en inglés; en español va fusionado arriba, 24-nov-2026) */}
      {!es && (
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <Kicker>{c.pasosKicker}</Kicker>
        <h2 className="mt-3 font-serif text-3xl text-white sm:text-4xl">{c.pasosTitulo}</h2>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {c.pasos.map((p) => (
            <li key={p.n} className="rounded-2xl border border-white/10 p-6">
              <span className="font-mono text-sm text-accent">{p.n}</span>
              <h3 className="mt-3 text-xl text-white">{p.titulo}</h3>
              <p className="mt-2 text-slate-300">{p.texto}</p>
            </li>
          ))}
        </ol>
      </section>
      )}

      {/* Prueba */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-10">
          <Kicker>{c.pruebaKicker}</Kicker>
          <h2 className="mt-3 max-w-3xl font-serif text-3xl text-white sm:text-4xl">{c.pruebaTitulo}</h2>
          <p className="mt-4 max-w-2xl text-slate-300">{c.pruebaBajada}</p>
          {es ? (
            <div id="mini-casos">
              <ul className="mt-8 grid gap-4 lg:grid-cols-3">
                {MINI_CASOS.map((m) => (
                  <li key={m.nombre} className="rounded-2xl border border-white/10 bg-slate-950/60 p-5">
                    <h3 className="flex min-h-[28px] items-center gap-3 text-lg font-semibold text-white">
                      {m.logo ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={m.logo} alt="" loading="lazy" className="h-6 w-auto max-w-[96px] object-contain opacity-90 brightness-0 invert" />
                      ) : null}
                      {m.nombre}
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {m.lineas.map((l) => (
                        <li key={l} className="text-lg leading-snug text-slate-200">
                          {l}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
              {MINI_CASOS_CIERRE.map((l) => (
                <p key={l} className="mt-4 max-w-3xl text-lg leading-snug text-slate-200">
                  {l}
                </p>
              ))}
            </div>
          ) : (
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {c.agentes.map((a) => {
                const Icon = a.icon;
                return (
                  <li key={a.texto} className="flex items-start gap-3 text-slate-200">
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-accent" /> {a.texto}
                  </li>
                );
              })}
            </ul>
          )}
          <p className="mt-8 flex items-start gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.06] p-4 text-emerald-200">
            <Shield className="mt-0.5 h-5 w-5 shrink-0" /> {c.freno}
          </p>
          <p className="mt-6 text-sm text-slate-400">{c.autor}</p>
        </div>
      </section>

      {/* Con quién he trabajado */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <Kicker>{c.clientesKicker}</Kicker>
        <h2 className="mt-3 max-w-3xl font-serif text-3xl text-white sm:text-4xl">{c.clientesTitulo}</h2>
        <Grupo titulo={c.grupoCorporaciones}>
          {CORPORACIONES.map((x) => <Logo key={x.nombre} c={x} />)}
        </Grupo>
        <Grupo titulo={c.viaEwaffle}>
          {CORPORACIONES_EWAFFLE.map((x) => <Logo key={x.nombre} c={x} />)}
        </Grupo>
        <Grupo titulo={c.grupoMedianas}>
          {MEDIANAS.map((x) => <Logo key={x.nombre} c={x} />)}
        </Grupo>
        <Grupo titulo={c.propios}>
          {PROPIOS.map((x) => <Logo key={x.nombre} c={x} />)}
        </Grupo>
        {jooycar ? (
          <figure className="mt-12 max-w-3xl rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
            <Quote className="h-6 w-6 text-accent" />
            <blockquote className="mt-4 text-lg text-slate-200">{jooycar.quote}</blockquote>
            <figcaption className="mt-4 text-sm text-slate-400">
              {jooycar.name} · {jooycar.company}
            </figcaption>
          </figure>
        ) : null}
      </section>

      {/* Cómo lo hago yo: dos notas del blog (24-nov-2026) */}
      {es && (
        <section id="como-lo-hago" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="font-serif text-3xl text-white sm:text-4xl">Cómo lo hago yo</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {NOTAS_BLOG.map((n) => (
              <Link key={n.href} href={n.href} className="group flex flex-col rounded-3xl border border-white/10 bg-white/[0.02] p-6 hover:border-[#5fb2dd]/60">
                <h3 className="text-2xl leading-snug text-white">{n.titulo}</h3>
                <p className="mt-3 flex-1 text-lg leading-snug text-slate-200">{n.texto}</p>
                <span className="mt-5 inline-flex min-h-[44px] items-center gap-2 text-lg font-semibold text-[#5fb2dd] group-hover:text-white">
                  Leer la nota <ArrowRight className="h-5 w-5" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Preguntas */}
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <Kicker>{c.faqKicker}</Kicker>
        <h2 className="mt-3 font-serif text-3xl text-white sm:text-4xl">{c.faqTitulo}</h2>
        <div className="mt-8 border-t border-white/10">
          {c.faq.map((f) => (
            <Pregunta key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
      </section>

      {/* Llamado final */}
      <section className="mx-auto max-w-6xl px-4 pb-32 pt-16 sm:px-6">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-accent/20 via-slate-900 to-slate-950 p-6 sm:p-10">
          <h2 className="max-w-2xl font-serif text-3xl text-white sm:text-4xl">{c.finalTitulo}</h2>
          <p className="mt-4 max-w-2xl text-slate-300">{c.finalBajada}</p>
          <Ctas c={c} />
        </div>
      </section>
    </main>
  );
}
