'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, BarChart3, Calendar, Clock, Compass, FileText, Inbox, Megaphone, MessageCircle, Search, Shield, Users, ChevronDown, Quote } from 'lucide-react';
import { useTranslation } from '@/lib/i18n';
import { NOTA_IVA, PRECIOS_AGENTES, PRECIO_CTO_USD, TEXTO_PRECIO_AGENTES, uf, usd } from '@/lib/precios';
import HeroFondo from '@/components/HeroFondo';
import { FAQ_HOME } from '@/lib/faq';
import AgenteTrabajando from '@/components/AgenteTrabajando';
import AsistenteDibujo from '@/components/AsistenteDibujo';
import { EVENTO_ABRIR_CHAT } from '@/lib/productos/chat';
import { ATRIBUTO_APERTURA, SCRIPT_APERTURA } from '@/app/lista/apertura';

/*
 * Home de Villelab (26-oct-2026). Estructura tipo ewaffle.cl: una promesa, el problema en tres líneas,
 * tres ofertas, cómo trabajamos, prueba real, preguntas y un solo llamado repetido.
 * Precios: solo desde lib/precios.ts, espejo de VPM/Villelabs/pricing/price-book.json (los mismos que /catalogo y /agentes).
 */

const WHATSAPP = 'https://wa.me/56936642308';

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

// Textos de la versión en inglés. La portada en español vive en PortadaEs (constante ES), más abajo.
const COPY = {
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
// 24-nov-2026 18:13 (Álvaro: «en los resultados deja solo los títulos […] minimalista y enfocar el mensaje»): cada cifra es
// un título corto (cifra grande + pocas palabras) y TODOS los límites que la hacen honesta van juntos en la nota de abajo.
// Si se cambia una cifra, se cambia también su línea en CIFRAS_NOTA: ningún calificador se pierde, solo se mueve.
const CIFRAS = [
  { cifra: 'Casi el triple', resto: 'de proyectos' },
  { cifra: '46 de cada 100', resto: 'mensajes llegan de noche' },
  { cifra: 'Cerca de 6 de cada 100', resto: 'chats terminan en reserva' },
];
const CIFRAS_NOTA =
  'Proyectos: Ewaffle, mi empresa de cursos en línea para empresas, de 2025 a 2026, mientras empezaba a trabajar con asistentes a diario. Mensajes de noche: de 21:00 a 9:00, en uno de los negocios que acompañamos con Fidelidapp. Reservas: conversaciones por WhatsApp en 5 negocios que usan Fidelidapp con nuestro acompañamiento. Los dos últimos: 30 días al 17 de noviembre. Sin nombres. No son una promesa de lo que vas a obtener.';

const MINI_CASOS: { nombre: string; logo?: string; lineas: string[] }[] = [
  {
    nombre: 'Ewaffle, mi empresa de cursos en línea para empresas',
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
/*
 * Tercer bloque de «Prueba» (24-nov-2026 18:00, Álvaro: «agregar un tercero, mi trabajo como PM en Toptal, y ahí metemos
 * los logos de los clientes»; con eso autoriza nombrar Toptal en la portada). Texto: solo lo que consta en
 * NARRATIVA-ALVARO.md (sección 9: 2021, freelance PM a través de Toptal). Sin cifras ni resultados.
 * TOPTAL_CLIENTES: los que Álvaro listó (WhatsApp 24-nov-2026 18:03: «Logos de Toptal: Pepsi, Kimberly Clark, Harper
 * Collins»), con los archivos del muro de logos y el mismo tratamiento. Kimberly-Clark va por decisión explícita suya.
 * Solo el logo: ningún texto sobre qué se hizo para cada uno, y no se dice que esas compañías usen estos asistentes.
 * ACHS y LATAM Airlines NO van en este bloque (ACHS es de Ewaffle; LATAM fue empleo directo). El muro de logos no se toca.
 * Título y bajada de la sección (18:04, aprobados por Álvaro): cubren los tres bloques sin afirmar de más.
 */
const TOPTAL = {
  nombre: 'Toptal, mi trabajo como jefe de proyectos',
  lineas: ['Desde 2021 dirijo proyectos de tecnología para grandes compañías a través de Toptal.'],
};
const TOPTAL_CLIENTES: Cliente[] = [
  { nombre: 'PepsiCo', logo: '/logos/pepsico.svg' },
  { nombre: 'Kimberly-Clark', logo: '/logos/kimberly-clark.svg' },
  { nombre: 'HarperCollins', logo: '/logos/harpercollins.png' },
];

const MINI_CASOS_CIERRE = [
  'En Ewaffle y Fidelidapp, mis dos negocios, trabajo así cada día hábil. Es el mismo método que uso cuando lo armamos contigo.',
  'Por eso parto siempre igual: primero escribimos lo que puede y no puede hacer, y después se enciende.',
];

const NOTAS_BLOG = [
  {
    titulo: 'Le pedí a una IA que revisara su propia respuesta.',
    texto: 'Marcó cuatro detalles y dejó pasar una promesa. Te cuento qué cambié.',
    href: '/blog/ia-revisa-lo-que-escribio',
  },
  {
    titulo: 'Qué puede hacer tu asistente sin preguntarte.',
    texto: 'Lo que se deshace, lo hace solo. Lo que compromete plata, lo prometido o una fecha, me lo pregunta.',
    href: '/blog/agente-decide-solo-o-pregunta',
  },
];

/*
 * 24-nov-2026 (16:42, Álvaro): «los heros y todas las secciones deben usar 100 vh […] el hero debe tener abajo los
 * resultados, que no se corten». Cada sección mide al menos una pantalla (100svh, con respaldo 100vh) y centra su
 * contenido; el hero incluye las cifras como franja inferior y achica letra y espacios en pantallas bajas antes que cortar.
 * La barra de navegación es fija (64 px, 80 px desde 768): el hero la descuenta con padding-top.
 * 25-nov-2026 15:05 (Álvaro: «hay demasiado espacio entre secciones, hay que reducirlo en un 50%»): las secciones
 * (.pt-pantalla) pasan de mínimo una pantalla a media pantalla y su padding vertical baja a la mitad (4.5rem → 2.25rem,
 * 5.5rem → 2.75rem desde 768, 1.5rem → .75rem abajo). Las franjas de testimonios también (py-10/12 → py-5/6). El hero sigue
 * midiendo una pantalla (lleva la cinta del taller pegada al borde inferior).
 */
const PORTADA_CSS = `
.pt-pantalla{min-height:50vh;min-height:50svh;display:flex;flex-direction:column;justify-content:center;padding-top:2.25rem;padding-bottom:.75rem}
.pt-hero{min-height:100vh;min-height:100svh;display:flex;flex-direction:column;padding-top:4rem}
.pt-hero-main{flex:1 1 auto;padding-block:1.5rem}
.pt-h1{font-size:2.125rem;line-height:1.14;margin-top:1rem;text-wrap:balance}
.pt-bajada{font-size:1.0625rem;line-height:1.45;margin-top:1rem}
.pt-cinta{position:relative;z-index:1;display:block;flex:none;height:2.75rem;overflow:hidden;border-block:1px solid rgba(95,178,221,.35);background:rgba(18,52,78,.92);color:#fff;font-size:1rem;line-height:2.75rem;white-space:nowrap}
.pt-cinta-pista{display:inline-flex;animation:pt-cinta 80s linear infinite;will-change:transform}
.pt-cinta:hover .pt-cinta-pista,.pt-cinta:focus-visible .pt-cinta-pista{animation-play-state:paused}
.pt-cinta-grupo{display:inline-flex}
.pt-cinta-item{display:inline-flex;align-items:center;gap:.875rem;padding-right:.875rem}
.pt-cinta-item i{font-style:normal;color:#5fb2dd}
.pt-cinta-item u{text-underline-offset:4px;text-decoration-color:#5fb2dd;font-weight:600}
.pt-cinta-item svg{color:#5fb2dd}
/* 25-nov-2026 23:33 (Álvaro): la cinta cambia con el modo apertura de /lista (data-apertura en <html>, app/lista/apertura.ts).
   Antes de la apertura .ct-antes, en la preventa .ct-pre y después (normal / cerrado) .ct-despues. La duración sube con el
   largo del texto para que avance a la misma velocidad que antes (~80 s por 3 vueltas del texto original). */
.ct-v{display:contents}
.ct-pre,.ct-despues{display:none}
html[data-apertura] .ct-antes{display:none}
html[data-apertura="preventa"] .ct-pre{display:contents}
html[data-apertura="preventa"] .ct-paso{display:none}
html[data-apertura="normal"] .ct-despues,html[data-apertura="cerrado"] .ct-despues{display:contents}
.pt-cinta-pista{animation-duration:140s}
html[data-apertura="preventa"] .pt-cinta-pista{animation-duration:130s}
html[data-apertura="normal"] .pt-cinta-pista,html[data-apertura="cerrado"] .pt-cinta-pista{animation-duration:110s}
@keyframes pt-cinta{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){
  .pt-cinta{white-space:normal;height:auto;min-height:2.75rem;line-height:1.3;padding:.5rem 1rem;text-align:center}
  .pt-cinta-pista{animation:none;display:block}
  .pt-cinta-grupo:not(:first-child),.pt-cinta-item:not(:first-child){display:none}
  .pt-cinta-item{display:inline;padding:0}
  .pt-cinta-item i{margin-inline:.5rem}
  html:not([data-apertura]) .ct-cola-antes,html[data-apertura] .ct-cola-otro{display:none}
}
@media (min-width:768px){
  .pt-pantalla{padding-top:2.75rem}
  .pt-hero{padding-top:5rem}
  .pt-hero-main{padding-block:clamp(.5rem,2.2vh,2.5rem)}
  .pt-h1{font-size:clamp(2.25rem,7vh,4.25rem);line-height:1.1;margin-top:clamp(.75rem,2.2vh,1.5rem)}
  .pt-bajada{font-size:clamp(1rem,2.2vh,1.125rem);line-height:1.5;margin-top:clamp(.625rem,2vh,1.5rem)}
}
@media (min-width:1024px) and (max-height:680px){.pt-panel{zoom:.8}}
`;

/*
 * 24-nov-2026 · testimonios. Un solo bloque y un solo estilo de tarjeta (17:33, Álvaro: «debe ser un solo bloque de
 * testimonios» e «ir poniéndolos entre las otras secciones»): van de a dos, en franjas angostas entre secciones (exentas
 * de la regla de una pantalla). Solo en español. Nunca dos franjas seguidas.
 *
 * Clientes (tipo 'cliente'): textos propuestos por nosotros (~/.claude/marca-alvaro/planes/testimonios-borradores-2026-11-24.md)
 * y validados por Álvaro con cada cliente: WhatsApp 24-nov-2026 17:20 «ya tengo el OK de los clientes» y 17:23 «me dijeron
 * que estaba bien así». Van tal cual, con el nombre del negocio y su logo (los de sus sitios y el de LPEM que mandó él),
 * sin recolorear, en pastilla blanca. Si un cliente pide un cambio o salir sin nombre, se edita aquí.
 *
 * Colegas (tipo 'colega'): extractos textuales de recomendaciones públicas del LinkedIn de Álvaro (2019; captura que mandó
 * él). Solo se corrigieron tildes y una errata; los cortes van con «…». Cada tarjeta dice su procedencia («Recomendación en
 * LinkedIn, 2019»): no se presentan como clientes. Sin empresas de terceros, sin fotos (iniciales), sin logos.
 * Sin cifras, estrellas ni «verificado».
 */
const LINKEDIN_RECOMENDACIONES = 'https://www.linkedin.com/in/alvarovillena/details/recommendations/';
type Testimonio = { nombre: string; cita: string; color: string } & (
  | { tipo: 'cliente'; logo?: { src: string; w: number; h: number } }
  | { tipo: 'colega'; cargo: string }
);
const TESTIMONIOS: Testimonio[] = [
  { tipo: 'cliente', nombre: 'Dra. Oyarzún', color: '#ff8fbd', logo: { src: '/portada/clientes/oyarzun.webp', w: 238, h: 240 }, cita: 'Antes respondía yo misma los mensajes de los pacientes, a la hora que fuera. Hoy las preguntas de siempre quedan contestadas y yo reviso lo que de verdad necesita mi criterio. Recuperé tiempo para atender.' },
  { tipo: 'cliente', nombre: 'SAT Car Wash', color: '#5fb2dd', logo: { src: '/portada/clientes/satcarwash.webp', w: 301, h: 240 }, cita: 'Nos ordenaron la comunicación con los clientes: las promociones salen a tiempo y la gente vuelve. Lo que más valoro es que nos acompañan; no nos dejaron solos con una herramienta.' },
  { tipo: 'cliente', nombre: 'Coppelia', color: '#fcd34d', logo: { src: '/portada/clientes/coppelia.webp', w: 547, h: 163 }, cita: 'Teníamos clientes fieles pero no sabíamos quiénes eran. Ahora los conocemos, les escribimos y vuelven. El equipo responde rápido cuando necesitamos algo.' },
  { tipo: 'colega', nombre: 'Diego Orrego', cargo: 'Emprendedor, ingeniero', color: '#ff8fbd', cita: '…busca constantemente gestionar contextos de alto riesgo en donde la creatividad y la innovación en tecnologías son su estandarte.' },
  { tipo: 'cliente', nombre: 'LPEM Producciones', color: '#6ee7b7', logo: { src: '/portada/clientes/lpem.webp', w: 318, h: 112 }, cita: 'Trabajar con Álvaro es tener a alguien que entiende el negocio antes de proponer tecnología. Nos ayudó a ordenar lo repetitivo para dedicarnos a producir.' },
  { tipo: 'colega', nombre: 'Claudio Aliaga', cargo: 'Senior Software Engineer', color: '#5fb2dd', cita: '…es un excelente profesional y un muy buen líder… Tiene un muy buen trato con el equipo y da espacios para la colaboración y la mejora continua de sus integrantes.' },
  { tipo: 'colega', nombre: 'Felipe Luna Guzmán', cargo: 'Agile Coach', color: '#fcd34d', cita: 'Álvaro es un profesional integral… Entregando todas las herramientas e instancias para tener una óptima transformación en nuestro equipo y organización.' },
  { tipo: 'colega', nombre: 'Andrés Felipe García Muñoz', cargo: 'Head of Digital Transformation', color: '#6ee7b7', cita: 'Álvaro es un profesional que gracias a sus habilidades de gestión y calidad humana le permitieron liderar varios tracks de proyectos de tecnología del área comercial.' },
];

const iniciales = (n: string) => {
  const p = n.split(' ');
  return (p[0][0] + (p.length > 2 ? p[p.length - 2][0] : p[p.length - 1][0])).toUpperCase();
};

// Lámina propia (dibujo de Álvaro y su ayudante), en marco claro como en el blog.
function Lamina({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-3xl bg-[#f4f7fb] ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={880} height={652} loading="lazy" decoding="async" className="block h-auto w-full" />
    </div>
  );
}

// Pasos numerados en línea (escritorio) o en columna (celular). Sin cajas.
function Pasos({ pasos }: { pasos: { n: string; titulo: string; texto: string }[] }) {
  return (
    <ol className="mt-4 grid gap-6 md:grid-cols-3 md:gap-0">
      {pasos.map((p, i) => (
        <li key={p.n} className="flex gap-4 md:block md:pr-8">
          <div className="flex shrink-0 items-start md:items-center">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#5fb2dd]/60 font-mono text-base text-[#5fb2dd]">{p.n}</span>
            {i < pasos.length - 1 ? <span className="ml-3 hidden h-px flex-1 bg-white/15 md:block" aria-hidden /> : null}
          </div>
          <div className="min-w-0 md:mt-4">
            <h4 className="text-lg font-semibold text-white">{p.titulo}</h4>
            <p className="mt-1 text-base leading-snug text-slate-300">{p.texto}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function Kicker({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{children}</p>;
}

function Ctas({ c, catalogo = true, hero = false }: { c: (typeof COPY)['en']; catalogo?: boolean; hero?: boolean }) {
  return (
    <div className={hero ? 'mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap md:mt-[clamp(.75rem,2.4vh,2rem)]' : 'mt-5 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap'}>
      <Link href="/diagnostic" className={`inline-flex items-center justify-center gap-2 rounded-full bg-rosa font-bold text-[#0f172a] hover:bg-[#ff5c9f] min-h-[52px] px-6 text-lg`}>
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
        className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-green-500/30 text-sm text-green-300 hover:border-green-500/60 px-6`}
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

/*
 * ===== PORTADA EN ESPAÑOL (24-nov-2026, décima ronda) =====
 * Álvaro (WhatsApp 18:15): «Aplica todas las sugerencias de Rodrigo». Informe:
 * ~/.claude/marca-alvaro/planes/rodrigo-lee-portada-2026-11-24.md (Rodrigo = cliente ideal: dueño de oficina chica, 45–50 años,
 * sin formación técnica, lee en el celular con lentes). Criterios:
 *  - «asistente» o «ayudante», nunca «agente»; «tu oficina» o «tu negocio», nunca «tu equipo»; sin jerga (implementación,
 *    licencia, demo, permisos por rol, alcance, operación).
 *  - Mandan los pedidos más recientes de Álvaro: hero solo con título y los dos botones que él definió; cinta del taller;
 *    Toptal con sus tres logos en «Prueba»; título de «Prueba» aprobado por él.
 *  - Arriba va lo que da confianza: historia del amigo, testimonio de la Dra. Oyarzún y la regla del freno.
 *  - Un solo bloque de caminos con precio. «CTO fraccional» sale de la portada (sigue en /catalogo y en el pie).
 *  - Logos de empresas grandes y recomendaciones de LinkedIn (2019) bajan juntos al final, compactos.
 *  - Sin cifras ni afirmaciones nuevas: todo sale de lo que la página y NARRATIVA-ALVARO.md ya decían.
 * La versión en inglés (HomeContent, más abajo) no cambia.
 */
const ES = {
  kicker: 'Ordeno la atención de clientes, los seguimientos y la operación de tu negocio',
  titulo: '¿Cuántas horas a la semana se te van en tareas que repites una y otra vez?',
  // 25-nov-2026 23:33 (Álvaro): «únete a la lista» pasa a «únete a la comunidad» y entra el descuento de lanzamiento Black
  // Friday. Única cifra aprobada: preventa USD 19 por 48 h (jue 26 19:00 → sáb 28 19:00). Antes de la apertura «se viene».
  cinta: {
    taller: 'Taller en vivo',
    fecha: 'miércoles 2 de diciembre',
    paso: 'Arma tu asistente paso a paso',
    comunidad: 'Únete a la comunidad y entérate de las novedades',
    seViene: 'Se viene el descuento de lanzamiento · Black Friday',
    yaEsta: 'Ya está el descuento de lanzamiento · Black Friday',
    precioPre: 'USD 19 hasta el sábado 28 a las 19:00',
  },
  quien: {
    titulo: 'Hola, soy Álvaro. Esto partió con un amigo agobiado.',
    lineas: [
      'Vi con un amigo cómo armar su propio ayudante le facilitó tremendamente la vida: se sacó de encima cosas que lo tenían agobiado, como responder Instagram y WhatsApp todo el rato.',
      'Hoy uso la IA para el trabajo repetitivo de mis negocios, y te enseño cómo hacerlo.',
    ],
    curriculum: 'Consultor de productos tecnológicos · máster en innovación y emprendimiento · 10 años en proyectos de desarrollo tecnológico.',
    cta: 'Conoce mi historia',
  },
  freno: {
    titulo: 'Tú mandas. El asistente pregunta antes.',
    texto: 'Nada que comprometa plata, lo prometido o una fecha sale sin que una persona diga que sí.',
  },
  cifrasTitulo: 'Lo que pasa en mis negocios',
  problema: {
    titulo: '¿Te suena?',
    lineas: [
      'Respondes lo mismo por WhatsApp y por correo, todos los días.',
      'Las propuestas y los seguimientos se arman a mano, uno por uno.',
      'Probaste ChatGPT: conversa, pero no conoce tu negocio ni hace el trabajo.',
    ],
  },
  dia: {
    titulo: 'Así se ve un día con tu asistente',
    bajada: 'Un ejemplo, con cuatro tareas de oficina.',
    colListo: 'Te lo deja listo',
    colTu: 'Tú',
    // Las cuatro tareas son las del panel del hero. Solo lo que la página ya afirmaba: deja las respuestas escritas, arma
    // propuestas con la lista de precios, hace seguimiento, prepara reportes; lo que compromete plata o una fecha, lo pregunta.
    tareas: [
      { icon: Inbox, tarea: 'Correo de un cliente', nota: 'Pregunta por plazos', listo: 'La respuesta escrita.', tu: 'La revisas y la envías: una fecha no sale sin tu sí.' },
      { icon: FileText, tarea: 'Propuesta por armar', nota: 'De la reunión de ayer', listo: 'La propuesta armada con tu lista de precios.', tu: 'La apruebas antes de que salga, porque compromete plata.' },
      { icon: Clock, tarea: 'Seguimiento pendiente', nota: 'Lleva días sin respuesta', listo: 'El aviso de a quién hay que volver a escribirle, con el mensaje escrito.', tu: 'Decides si sale.' },
      { icon: BarChart3, tarea: 'Reporte semanal', nota: 'Para el lunes', listo: 'El reporte preparado.', tu: 'Lo lees y decides.' },
    ],
  },
  caminos: {
    titulo: 'Tres maneras de partir. Elige la tuya.',
    paraQuien: 'Para oficinas y negocios chicos que responden lo mismo todos los días.',
    pasosTitulo: 'Si te lo armamos nosotros, partimos así',
    pasos: [
      { n: '01', titulo: 'Conversamos 30 minutos', texto: 'Sin costo. Vemos qué se repite en tu oficina y con qué asistente partir.' },
      { n: '02', titulo: 'Lo armamos contigo', texto: `Desde ${uf(PRECIOS_AGENTES.implementacionUF)}. Trabaja con lo que ya usas y cada persona ve solo lo que le corresponde. Cada uno termina usándolo en una tarea de verdad.` },
      { n: '03', titulo: 'Te acompañamos todos los meses', texto: `Desde ${uf(PRECIOS_AGENTES.mantenimientoUF)} al mes. Lo mantenemos, le sumamos tareas y lo mejoramos.` },
    ],
  },
  prueba: {
    kicker: 'Por qué creernos',
    titulo: 'Es el mismo método con el que trabajo todos los días.',
    bajada: 'En Ewaffle, en Fidelidapp y en los proyectos que dirijo. No te vendemos una muestra: te armamos lo mismo que usamos nosotros.',
    autor: 'Lo dirige Álvaro Villena · 10 años en proyectos de desarrollo tecnológico.',
  },
  respaldo: {
    kicker: 'Con quién he trabajado',
    titulo: 'También he dirigido proyectos para empresas grandes',
    bajada: 'Y hoy lo aplico en negocios chicos como los de arriba.',
    grupos: ['Grandes corporaciones', 'Con Ewaffle, mi empresa de cursos en línea para empresas', 'Empresas medianas y startups', 'Mis propios negocios'],
    colegas: 'Lo que dicen colegas con los que trabajé',
  },
  faqKicker: 'Preguntas',
  faqTitulo: 'Lo que todos preguntan',
  final: {
    titulo: 'Partamos por entender tu oficina, no por venderte nada.',
    bajada: 'En 30 minutos vemos qué se repite y si un asistente tiene sentido. Si no lo tiene, te lo decimos.',
  },
};

type Camino = { estado: string; titulo: string; texto: string; precio?: string; nota?: string; cta: string; href: string; externo?: boolean; destacado?: boolean };
const CAMINOS: Camino[] = [
  {
    estado: 'En vivo el miércoles 2 de diciembre',
    titulo: 'Aprende a armarlo tú',
    texto: 'Taller en vivo: armas tu asistente y lo pruebas en un WhatsApp de ensayo, que no es el tuyo. Son 90 minutos, a las 17:00 de Chile.',
    cta: 'Anótate en la lista',
    href: '/lista?src=portada',
  },
  {
    estado: 'En 5 negocios, medido en 30 días al 17 de noviembre',
    titulo: 'Úsalo ya armado',
    texto: 'Fidelidapp: un asistente ya armado que responde por WhatsApp con lo que tú le enseñas. Te lo dejamos funcionando.',
    cta: 'Conoce Fidelidapp',
    href: 'https://fidelidapp.cl/?utm_source=villelab.com&utm_medium=home&utm_campaign=por-donde-partir',
    externo: true,
  },
  {
    estado: 'Lo uso a diario en mis dos negocios',
    titulo: 'Te lo armamos nosotros',
    texto: 'Un asistente a medida para tu oficina, que trabaja con lo que ya usas.',
    precio: `Armado desde ${uf(PRECIOS_AGENTES.implementacionUF)} + acompañamiento desde ${uf(PRECIOS_AGENTES.mantenimientoUF)} al mes`,
    nota: `${uf(PRECIOS_AGENTES.mantenimientoUF)} al mes si ya pagas tu programa de IA (Claude), o ${uf(PRECIOS_AGENTES.mantenimientoConLicenciaUF)} al mes con el programa incluido. La primera conversación, de 30 minutos, no tiene costo.`,
    cta: 'Revisa si es para ti',
    href: '/diagnostic',
    destacado: true,
  },
];

const abrirChat = (origen: string) => window.dispatchEvent(new CustomEvent(EVENTO_ABRIR_CHAT, { detail: { origen } }));

// Tarjeta única de testimonio: borde dorado fino (17:46, Álvaro: «un dorado que combine con los colores de la marca»),
// cita y fila de identificación. Clientes: pastilla blanca con su logo, sin retocar. Colegas: iniciales + procedencia.
function TarjetaTestimonio({ nombre, compacta = false }: { nombre: string; compacta?: boolean }) {
  const x = TESTIMONIOS.find((t) => t.nombre === nombre);
  if (!x) return null;
  return (
    <div className="h-full rounded-3xl bg-[linear-gradient(135deg,#E8C36A_0%,#B8892E_50%,#E8C36A_100%)] p-[1.5px] shadow-[0_0_28px_-14px_rgba(232,195,106,0.6)]">
      <figure className={`flex h-full flex-col rounded-[calc(1.5rem-1.5px)] bg-[#070b18] ${compacta ? 'p-5' : 'p-6'}`}>
        <Quote className={compacta ? 'h-5 w-5 text-[#E8C36A]' : 'h-7 w-7 text-[#E8C36A]'} aria-hidden />
        <blockquote className={`flex-1 leading-snug text-slate-100 ${compacta ? 'mt-2 text-base' : 'mt-3 text-lg'}`}>«{x.cita}»</blockquote>
        <figcaption className={`flex items-center gap-3 ${compacta ? 'mt-3' : 'mt-5'}`}>
          {x.tipo === 'cliente' ? (
            <>
              <span className="flex h-14 w-28 shrink-0 items-center justify-center rounded-xl bg-white p-1.5">
                {x.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={x.logo.src} alt={`Logo de ${x.nombre}`} width={x.logo.w} height={x.logo.h} loading="lazy" decoding="async" className="max-h-full w-auto max-w-full object-contain" />
                ) : (
                  <span className="text-center text-sm font-semibold leading-tight text-[#0f172a]">{x.nombre}</span>
                )}
              </span>
              <span className="min-w-0 text-base font-semibold leading-tight text-white">{x.nombre}</span>
            </>
          ) : (
            <>
              <span className={`flex shrink-0 items-center justify-center rounded-full font-bold text-[#0f172a] ${compacta ? 'h-12 w-12 text-base' : 'h-14 w-14 text-base'}`} style={{ background: x.color }} aria-hidden>
                {iniciales(x.nombre)}
              </span>
              <span className="min-w-0 text-base font-semibold leading-tight text-white">
                {x.nombre}
                <span className="mt-0.5 block text-base font-normal leading-snug text-slate-300">{x.cargo}</span>
                <span className="block text-base font-normal leading-snug text-slate-400">Recomendación en LinkedIn, 2019</span>
              </span>
            </>
          )}
        </figcaption>
      </figure>
    </div>
  );
}

// Franja angosta con testimonios de clientes, entre secciones. Altura según contenido (exenta de la regla de una pantalla).
function FranjaTestimonios({ nombres }: { nombres: string[] }) {
  return (
    <section aria-label="Testimonios" className="border-y border-white/10 bg-white/[0.03]">
      <div className="mx-auto w-full max-w-6xl px-4 py-5 sm:px-6 sm:py-6">
        <ul className="grid gap-5 md:grid-cols-2">
          {nombres.map((n) => (
            <li key={n}>
              <TarjetaTestimonio nombre={n} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Botones del hero (24-nov-2026 18:03–18:13, Álvaro): el destacado, «Pruébalo en vivo», abre ahí mismo el chat del sitio
// como modal (EVENTO_ABRIR_CHAT → components/productos/ChatChibi.tsx); el otro lleva al flujo de 3 preguntas
// (/diagnostic → /agendar). Medición: cta_click «pruebalo_en_vivo» con origen `hero-pruebalo` (la registra el chat al abrirse).
function CtasHero() {
  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap md:mt-[clamp(1rem,3.4vh,2.5rem)]">
      <button
        type="button"
        onClick={() => abrirChat('hero-pruebalo')}
        data-track-location="hero-pruebalo"
        className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-rosa px-6 text-lg font-bold text-[#0f172a] hover:bg-[#ff5c9f]"
      >
        <MessageCircle className="h-5 w-5" aria-hidden /> Pruébalo en vivo
      </button>
      <Link href="/diagnostic" className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/25 px-6 text-base text-slate-100 hover:border-white/50 sm:min-h-[52px]">
        Revisa si esto es para ti <ArrowRight className="h-4 w-4" aria-hidden />
      </Link>
    </div>
  );
}

// Etiqueta de sección en letra legible (la mono de 12 px casi no se lee con lentes).
function Etiqueta({ children }: { children: React.ReactNode }) {
  return <p className="text-base font-semibold text-[#5fb2dd]">{children}</p>;
}

function LogoChico({ c }: { c: Cliente }) {
  return (
    <li className="flex min-h-[3.5rem] items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-2 py-1 text-center" title={c.nombre}>
      {c.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={c.logo} alt={c.nombre} loading="lazy" className={`max-h-7 max-w-full object-contain ${c.color ? '' : 'opacity-80 brightness-0 invert'}`} />
      ) : (
        <span className="text-base font-medium leading-tight text-slate-200">{c.nombre}</span>
      )}
    </li>
  );
}

function PortadaEs({ jooycar }: { jooycar?: { quote: string; name: string; company: string } }) {
  const C = ES.cinta;
  // El script de apertura va en línea en page.tsx (antes de pintar). Si se llega a la portada navegando dentro del sitio, ese
  // script no corre: se aplica aquí la misma regla (fecha, ?apertura= y APERTURA_FORZADA) para que la cinta muestre el modo vigente.
  useEffect(() => {
    try {
      if (!document.documentElement.hasAttribute(ATRIBUTO_APERTURA)) new Function(SCRIPT_APERTURA)();
    } catch {}
  }, []);
  const enlaceCamino = 'mt-5 inline-flex min-h-[48px] items-center gap-2 text-lg font-semibold text-white underline decoration-[#5fb2dd] underline-offset-4 hover:text-[#5fb2dd]';
  return (
    <main className="relative w-full overflow-x-hidden bg-slate-950" id="home" aria-label="Contenido principal">
      <style dangerouslySetInnerHTML={{ __html: PORTADA_CSS }} />

      {/* 1 · Hero: una pregunta, dos botones, el panel con el asistente y la cinta del taller al fondo. Mide una pantalla. */}
      <section className="pt-hero relative isolate overflow-hidden" data-hero>
        <HeroFondo />
        <div className="pt-hero-main mx-auto grid w-full max-w-6xl content-center gap-8 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-10">
          <div className="min-w-0">
            {/* En celular el panel no cabe: va solo el asistente de Álvaro tecleando, chico, sobre el texto. */}
            <AsistenteDibujo className="mb-3 w-[4.5rem] lg:hidden [@media(max-height:620px)]:hidden" />
            <p className="max-w-xl text-base font-medium leading-snug text-[#5fb2dd] [text-wrap:balance] sm:text-lg">{ES.kicker}</p>
            <h1 className="pt-h1 max-w-4xl font-serif text-white">{ES.titulo}</h1>
            <CtasHero />
          </div>
          <div className="hidden min-w-0 justify-end lg:flex">
            <div className="pt-panel flex w-full min-w-0 justify-end">
              {/* 25-nov-2026 15:00 (Álvaro): el asistente de Álvaro, el mismo del chat, tecleando frente a las tareas. */}
              <AgenteTrabajando lang="es" avatar={<AsistenteDibujo />} />
            </div>
          </div>
        </div>
        {/* Cinta a todo el ancho. 25-nov-2026 14:50 (Álvaro): baja del menú al borde inferior de la primera pantalla, para
            que se vea al abrir sin hacer scroll; mismo texto y link. Lenta, se detiene con el mouse o el foco, y con
            prefers-reduced-motion queda fija y centrada. */}
        <Link href="/lista?src=portada-cinta" className="pt-cinta">
          {/* Para lectores de pantalla, una sola frase según el modo (las otras quedan con display:none). */}
          <span className="sr-only">
            <span className="ct-v ct-antes">{`${C.taller}, ${C.fecha}. ${C.comunidad}. ${C.seViene}.`}</span>
            <span className="ct-v ct-pre">{`${C.yaEsta}: ${C.precioPre}. ${C.taller}, ${C.fecha}. ${C.comunidad}.`}</span>
            <span className="ct-v ct-despues">{`${C.taller}, ${C.fecha}. ${C.comunidad}.`}</span>
          </span>
          <span className="pt-cinta-pista" aria-hidden>
            {[0, 1].map((g) => (
              <span key={g} className="pt-cinta-grupo">
                {[0, 1, 2].map((r) => (
                  <span key={r} className="pt-cinta-item">
                    <span className="ct-v ct-pre">
                      <strong>{C.yaEsta}</strong>
                      <i>·</i>
                      {C.precioPre}
                      <i>·</i>
                    </span>
                    <strong>{C.taller}</strong>
                    <i>·</i>
                    {C.fecha}
                    <i>·</i>
                    <span className="ct-v ct-paso">
                      {C.paso}
                      <i>·</i>
                    </span>
                    <u>{C.comunidad}</u> <ArrowRight className="inline h-4 w-4" />
                    <i className="ct-cola-otro">·</i>
                    <span className="ct-v ct-antes">
                      <strong>{C.seViene}</strong>
                      <i className="ct-cola-antes">·</i>
                    </span>
                  </span>
                ))}
              </span>
            ))}
          </span>
        </Link>
      </section>

      {/* 2 · Lo que da confianza, en la segunda pantalla: la historia del amigo, una clienta y la regla del freno. */}
      <section id="quien" aria-labelledby="quien-titulo" className="pt-pantalla mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div className="min-w-0">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/portada/alvaro.webp" alt="Álvaro Villena" width={640} height={640} loading="lazy" decoding="async" className="h-24 w-24 shrink-0 rounded-2xl border border-white/10 object-cover sm:h-28 sm:w-28" />
              <h2 id="quien-titulo" className="font-serif text-3xl leading-tight text-white sm:text-4xl">{ES.quien.titulo}</h2>
            </div>
            {ES.quien.lineas.map((l, i) => (
              <p key={l} className={`max-w-2xl text-lg leading-snug ${i === 0 ? 'mt-5 text-white' : 'mt-3 text-slate-200'}`}>
                {l}
              </p>
            ))}
            <p className="mt-4 max-w-2xl text-base leading-snug text-slate-400">{ES.quien.curriculum}</p>
            <Link href="/sobre-mi" className="mt-1 inline-flex min-h-[48px] items-center gap-2 text-lg font-semibold text-[#5fb2dd] underline underline-offset-4 hover:text-white">
              {ES.quien.cta} <ArrowRight className="h-5 w-5" aria-hidden />
            </Link>
          </div>
          <div className="grid min-w-0 gap-5">
            <TarjetaTestimonio nombre="Dra. Oyarzún" />
            <div className="flex items-start gap-4 rounded-3xl border border-emerald-500/40 bg-emerald-500/[0.08] p-5 sm:p-6">
              <Shield className="mt-1 h-7 w-7 shrink-0 text-emerald-300" aria-hidden />
              <div className="min-w-0">
                <h3 className="text-xl font-semibold leading-snug text-white">{ES.freno.titulo}</h3>
                <p className="mt-2 text-lg leading-snug text-emerald-100">{ES.freno.texto}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 · Cifras propias: tres títulos cortos y todos sus límites en la nota. Las presenta el dibujo de Álvaro. */}
      <section id="cifras" aria-labelledby="cifras-titulo" className="pt-pantalla mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="flex items-end gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/portada/alvaro-chibi.webp" alt="Álvaro" width={290} height={346} loading="lazy" decoding="async" className="h-auto w-[72px] shrink-0 [filter:drop-shadow(0_0_1.5px_rgba(255,255,255,0.65))] sm:w-[112px]" />
          <h2 id="cifras-titulo" className="pb-2 font-serif text-2xl leading-tight text-white sm:text-4xl">{ES.cifrasTitulo}</h2>
        </div>
        <ul className="mt-3 grid divide-y divide-white/10 border-y border-white/10 md:mt-8 md:grid-cols-3 md:divide-x md:divide-y-0">
          {CIFRAS.map((x) => (
            <li key={x.cifra} className="py-3 md:px-8 md:py-6 md:first:pl-0 md:last:pr-0">
              <strong className="block font-serif text-[1.875rem] font-normal leading-[1.05] text-white md:text-[2.75rem]">{x.cifra}</strong>
              <span className="mt-1 block text-xl font-semibold leading-tight text-slate-100 md:mt-2 md:text-2xl">{x.resto}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 max-w-4xl text-base leading-[1.3] text-slate-400 md:mt-6">{CIFRAS_NOTA}</p>
      </section>

      {/* 4 · El problema, en tres líneas y en segunda persona */}
      <section className="pt-pantalla mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div className="min-w-0">
            <h2 className="font-serif text-4xl text-white sm:text-5xl">{ES.problema.titulo}</h2>
            <ul className="mt-8 space-y-5 border-l-2 border-rosa/60 pl-5">
              {ES.problema.lineas.map((p) => (
                <li key={p} className="text-xl leading-snug text-slate-100">
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <Lamina src="/blog/niveles/cierre.webp" alt="Álvaro y su ayudante frente a una pregunta" className="mx-auto w-full max-w-md lg:max-w-none" />
        </div>
      </section>

      <FranjaTestimonios nombres={['SAT Car Wash', 'Coppelia']} />

      {/* 5 · Un día de oficina de ejemplo: las cuatro tareas del panel del hero */}
      <section id="un-dia" aria-labelledby="dia-titulo" className="pt-pantalla mx-auto w-full max-w-6xl px-4 sm:px-6">
        <h2 id="dia-titulo" className="font-serif text-3xl text-white sm:text-4xl">{ES.dia.titulo}</h2>
        <p className="mt-2 text-lg text-slate-300">{ES.dia.bajada}</p>
        <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
          {ES.dia.tareas.map((x) => {
            const Icon = x.icon;
            return (
              <li key={x.tarea} className="grid gap-x-8 gap-y-3 py-5 md:grid-cols-[16rem_1fr_1fr] md:items-start">
                <div className="flex items-start gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-[#5fb2dd]">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-xl font-semibold leading-tight text-white">{x.tarea}</h3>
                    <p className="mt-0.5 text-base text-slate-400">{x.nota}</p>
                  </div>
                </div>
                <p className="text-lg leading-snug text-slate-100">
                  <span className="block text-base font-semibold text-[#5fb2dd]">{ES.dia.colListo}</span>
                  {x.listo}
                </p>
                <p className="text-lg leading-snug text-slate-100">
                  <span className="block text-base font-semibold text-emerald-300">{ES.dia.colTu}</span>
                  {x.tu}
                </p>
              </li>
            );
          })}
        </ul>
        <div className="mt-6 max-w-3xl">
          <TarjetaTestimonio nombre="LPEM Producciones" compacta />
        </div>
      </section>

      {/* 6 · Un solo bloque de caminos, con precio donde lo hay. Tarjetas: aquí sí se comparan tres opciones parejas. */}
      <section id="por-donde-partir" aria-labelledby="caminos-titulo" className="pt-pantalla mx-auto w-full max-w-6xl px-4 sm:px-6">
        <h2 id="caminos-titulo" className="font-serif text-3xl text-white sm:text-4xl">{ES.caminos.titulo}</h2>
        <p className="mt-2 text-lg text-slate-300">{ES.caminos.paraQuien}</p>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {CAMINOS.map((x) => (
            <article key={x.titulo} className={`flex flex-col rounded-3xl border p-6 ${x.destacado ? 'border-[#5fb2dd]/60 bg-[#5fb2dd]/[0.08]' : 'border-white/10 bg-white/[0.02]'}`}>
              <p className="text-base font-semibold leading-snug text-[#5fb2dd]">{x.estado}</p>
              <h3 className="mt-3 text-2xl text-white">{x.titulo}</h3>
              <p className="mt-3 flex-1 text-lg leading-snug text-slate-200">{x.texto}</p>
              {x.precio ? <p className="mt-4 text-lg font-semibold leading-snug text-white">{x.precio}</p> : null}
              {x.nota ? <p className="mt-2 text-base leading-snug text-slate-300">{x.nota}</p> : null}
              {x.externo ? (
                <a href={x.href} target="_blank" rel="noopener noreferrer" className={enlaceCamino}>
                  {x.cta} <ArrowRight className="h-5 w-5" aria-hidden />
                </a>
              ) : (
                <Link href={x.href} className={enlaceCamino}>
                  {x.cta} <ArrowRight className="h-5 w-5" aria-hidden />
                </Link>
              )}
            </article>
          ))}
        </div>
        <div className="mt-6 border-t border-white/10 pt-5">
          <h3 className="text-xl text-white">{ES.caminos.pasosTitulo}</h3>
          <Pasos pasos={ES.caminos.pasos} />
        </div>
        <p className="mt-3 text-base text-slate-400">{NOTA_IVA.es}</p>
      </section>

      {/* 7 · Prueba: lámina a un lado; Ewaffle, Fidelidapp y Toptal al otro */}
      <section id="prueba" className="pt-pantalla mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <Etiqueta>{ES.prueba.kicker}</Etiqueta>
          <h2 className="mx-auto mt-3 font-serif text-3xl text-white sm:text-4xl">{ES.prueba.titulo}</h2>
          <p className="mx-auto mt-3 max-w-3xl text-lg leading-snug text-slate-300">{ES.prueba.bajada}</p>
        </div>
        <div className="mx-auto mt-8 grid w-full max-w-5xl items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <Lamina src="/blog/niveles/avanzado.webp" alt="Álvaro revisa con lápiz un borrador que le dejó su ayudante" className="mx-auto w-full max-w-md lg:max-w-[min(100%,52vh)]" />
          <ul id="mini-casos" className="min-w-0 divide-y divide-white/10 border-y border-white/10">
            {MINI_CASOS.slice(0, 2).map((m) => (
              <li key={m.nombre} className="py-5">
                <h3 className="flex min-h-[28px] items-center gap-3 text-xl font-semibold text-white">
                  {m.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={m.logo} alt="" loading="lazy" className="h-6 w-auto max-w-[96px] object-contain opacity-90 brightness-0 invert" />
                  ) : null}
                  {m.nombre}
                </h3>
                <ul className="mt-2 space-y-1.5">
                  {m.lineas.map((l) => (
                    <li key={l} className="text-[1.0625rem] leading-snug text-slate-200">
                      {l}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
            <li className="py-5">
              <h3 className="flex min-h-[28px] items-center text-xl font-semibold text-white">{TOPTAL.nombre}</h3>
              {TOPTAL.lineas.map((l) => (
                <p key={l} className="mt-2 text-[1.0625rem] leading-snug text-slate-200">
                  {l}
                </p>
              ))}
              <ul className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
                {TOPTAL_CLIENTES.map((x) => (
                  <li key={x.nombre} className="flex h-8 items-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={x.logo} alt={x.nombre} loading="lazy" className="max-h-7 w-auto max-w-[120px] object-contain opacity-80 brightness-0 invert" />
                  </li>
                ))}
              </ul>
            </li>
          </ul>
        </div>
        <p className="mt-6 text-center text-base text-slate-400 lg:text-sm">{ES.prueba.autor}</p>
      </section>

      {/* 8 · Lo que me costó aprender: tres momentos en fila y el cierre como remate */}
      <section id="lo-que-me-costo" aria-labelledby="costo-titulo" className="pt-pantalla mx-auto w-full max-w-6xl px-4 sm:px-6">
        <h2 id="costo-titulo" className="font-serif text-3xl text-white sm:text-4xl">{MINI_CASOS[2].nombre}</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3 md:gap-8">
          {MINI_CASOS[2].lineas.map((l, i) => (
            <li key={l} className="border-t-2 pt-4" style={{ borderColor: ['#cbd5e1', '#5fb2dd', '#ff8fbd'][i] }}>
              <span className="block font-serif text-4xl leading-none" style={{ color: ['#cbd5e1', '#5fb2dd', '#ff8fbd'][i] }} aria-hidden>
                {i + 1}
              </span>
              <p className="mt-3 text-lg leading-snug text-slate-100">{l}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
          {MINI_CASOS_CIERRE.map((l, i) => (
            <p key={l} className={`font-serif text-xl leading-snug text-white sm:text-2xl ${i ? 'mt-3' : ''}`}>
              {l}
            </p>
          ))}
        </div>
      </section>

      {/* 9 · Cómo lo hago yo: dos notas del blog */}
      <section id="como-lo-hago" className="pt-pantalla mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-[0.6fr_1.4fr] lg:gap-14">
          <h2 className="font-serif text-3xl text-white sm:text-4xl">Cómo lo hago yo</h2>
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {NOTAS_BLOG.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="group block py-6">
                  <h3 className="text-2xl leading-snug text-white group-hover:text-[#5fb2dd]">{n.titulo}</h3>
                  <p className="mt-2 max-w-2xl text-lg leading-snug text-slate-200">{n.texto}</p>
                  <span className="mt-2 inline-flex min-h-[44px] items-center gap-2 text-lg font-semibold text-[#5fb2dd] group-hover:text-white">
                    Leer la nota <ArrowRight className="h-5 w-5" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 10 · Respaldo, al final y compacto: empresas grandes y recomendaciones de colegas (LinkedIn, 2019) */}
      <section id="respaldo" aria-labelledby="respaldo-titulo" className="pt-pantalla mx-auto w-full max-w-6xl px-4 sm:px-6">
        <Etiqueta>{ES.respaldo.kicker}</Etiqueta>
        <h2 id="respaldo-titulo" className="mt-3 max-w-3xl font-serif text-3xl text-white sm:text-4xl">{ES.respaldo.titulo}</h2>
        <p className="mt-2 text-lg text-slate-300">{ES.respaldo.bajada}</p>
        <div className="mt-6 grid gap-x-10 gap-y-5 lg:grid-cols-2">
          {[CORPORACIONES, CORPORACIONES_EWAFFLE, MEDIANAS, PROPIOS].map((grupo, i) => (
            <div key={ES.respaldo.grupos[i]} className="min-w-0">
              <h3 className="text-base font-semibold text-slate-300">{ES.respaldo.grupos[i]}</h3>
              <ul className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4">
                {grupo.map((x) => (
                  <LogoChico key={x.nombre} c={x} />
                ))}
              </ul>
            </div>
          ))}
        </div>
        <h3 className="mt-10 text-xl text-white">{ES.respaldo.colegas}</h3>
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {TESTIMONIOS.filter((x) => x.tipo === 'colega').map((x) => (
            <li key={x.nombre}>
              <TarjetaTestimonio nombre={x.nombre} compacta />
            </li>
          ))}
        </ul>
        {jooycar ? (
          <figure className="mt-4 rounded-3xl border border-white/10 bg-white/[0.02] p-5">
            <blockquote className="text-base leading-snug text-slate-200">«{jooycar.quote}»</blockquote>
            <figcaption className="mt-2 text-base text-slate-400">
              {jooycar.name} · {jooycar.company}
            </figcaption>
          </figure>
        ) : null}
        <a
          href={LINKEDIN_RECOMENDACIONES}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex min-h-[48px] items-center gap-2 text-base font-semibold text-[#5fb2dd] underline underline-offset-4 hover:text-white"
        >
          Ver las recomendaciones en LinkedIn <ArrowRight className="h-5 w-5" aria-hidden />
        </a>
      </section>

      {/* 11 · Preguntas (mismo texto que el JSON-LD: lib/faq.ts) */}
      <section className="pt-pantalla mx-auto w-full max-w-3xl px-4 sm:px-6">
        <Etiqueta>{ES.faqKicker}</Etiqueta>
        <h2 className="mt-3 font-serif text-3xl text-white sm:text-4xl">{ES.faqTitulo}</h2>
        <div className="mt-8 border-t border-white/10">
          {FAQ_HOME.es.map((f) => (
            <Pregunta key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
      </section>

      {/* 12 · Cierre */}
      <section className="pt-pantalla mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-accent/20 via-slate-900 to-slate-950 p-6 sm:p-10">
          <h2 className="max-w-2xl font-serif text-3xl text-white sm:text-4xl">{ES.final.titulo}</h2>
          <p className="mt-4 max-w-2xl text-lg leading-snug text-slate-300">{ES.final.bajada}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/diagnostic" className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-rosa px-6 text-lg font-bold text-[#0f172a] hover:bg-[#ff5c9f]">
              Revisa si es para ti <ArrowRight className="h-5 w-5" aria-hidden />
            </Link>
            <button
              type="button"
              onClick={() => abrirChat('final-pruebalo')}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/25 px-6 text-base text-slate-100 hover:border-white/50 sm:min-h-[52px]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden /> Pruébalo en vivo
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function HomeContent() {
  const { language, t } = useTranslation();
  const jooycar = t.trust.testimonials.find((x) => x.name === 'Jooycar');
  // La portada en español es otra página (PortadaEs); lo que sigue es la versión en inglés, que no cambió.
  if (language !== 'en') return <PortadaEs jooycar={jooycar} />;
  const c = COPY.en;

  return (
    <main className="relative w-full overflow-x-hidden bg-slate-950" id="home" aria-label="Main content">
      <style dangerouslySetInnerHTML={{ __html: PORTADA_CSS }} />
      {/* Promesa (fondo animado detrás, ver components/HeroFondo.tsx). Mide una pantalla: promesa + panel arriba, cifras abajo. */}
      <section className="pt-hero relative isolate overflow-hidden" data-hero>
        <HeroFondo />
        <div className="pt-hero-main mx-auto grid w-full max-w-6xl content-center gap-8 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-10">
          <div className="min-w-0">
            <Kicker>{c.kicker}</Kicker>
            <h1 className="pt-h1 max-w-4xl font-serif text-white">{c.titulo}</h1>
            <p className="pt-bajada max-w-2xl text-slate-300">{c.bajada}</p>
            <Ctas c={c} catalogo={false} hero />
          </div>
          {/* Panel "agente trabajando": a la derecha en escritorio. En celular (es) no va, para que entren las cifras. */}
          <div className="flex min-w-0 justify-center lg:justify-end">
            <div className="pt-panel flex w-full min-w-0 justify-center lg:justify-end">
              <AgenteTrabajando lang="en" />
            </div>
          </div>
        </div>
      </section>

      {/* Problema: texto a la izquierda, lámina a la derecha */}
      <section className="pt-pantalla mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div className="min-w-0">
            <Kicker>{c.problemaKicker}</Kicker>
            <h2 className="mt-3 max-w-3xl font-serif text-3xl text-white sm:text-4xl">{c.problemaTitulo}</h2>
            <ul className="mt-8 space-y-5 border-l-2 border-rosa/60 pl-5">
              {c.problemas.map((p) => (
                <li key={p} className="text-lg leading-snug text-slate-200">
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <Lamina src="/blog/niveles/cierre.webp" alt="Álvaro and his helper facing a question" className="mx-auto w-full max-w-md lg:max-w-none" />
        </div>
      </section>

      {/* Ofertas */}
      <section className="pt-pantalla mx-auto w-full max-w-6xl px-4 sm:px-6">
        <Kicker>{c.ofertasKicker}</Kicker>
        <h2 className="mt-3 font-serif text-3xl text-white sm:text-4xl">{c.ofertasTitulo}</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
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
        <p className="mt-4 text-sm text-slate-400">{NOTA_IVA.en}</p>
      </section>

      {/* How we work */}
      <section className="pt-pantalla mx-auto w-full max-w-6xl px-4 sm:px-6">
        <Kicker>{c.pasosKicker}</Kicker>
        <h2 className="mt-3 font-serif text-3xl text-white sm:text-4xl">{c.pasosTitulo}</h2>
        <Pasos pasos={c.pasos} />
      </section>

      {/* Prueba: encabezado centrado y dos columnas parejas (lámina + freno | Ewaffle y Fidelidapp), centradas en alto.
          17:46, Álvaro: «un poco desordenado, quizás alinear al centro»; «Lo que me costó aprender» pasa a su sección. */}
      <section className="pt-pantalla mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <Kicker>{c.pruebaKicker}</Kicker>
          <h2 className="mx-auto mt-3 font-serif text-3xl text-white sm:text-4xl">{c.pruebaTitulo}</h2>
          <p className="mx-auto mt-3 max-w-3xl text-lg leading-snug text-slate-300">{c.pruebaBajada}</p>
        </div>
        <div className="mx-auto mt-8 grid w-full max-w-5xl items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div className="mx-auto w-full min-w-0 max-w-md lg:max-w-[min(100%,46vh)]">
            <Lamina src="/blog/niveles/avanzado.webp" alt="Álvaro reviews a draft his helper left for him" />
            <p className="mt-4 flex items-start gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.06] p-4 text-base leading-snug text-emerald-200">
              <Shield className="mt-0.5 h-5 w-5 shrink-0" /> {c.freno}
            </p>
          </div>
          <ul className="min-w-0 space-y-4">
              {c.agentes.map((a) => {
                const Icon = a.icon;
                return (
                  <li key={a.texto} className="flex items-start gap-3 text-lg text-slate-200">
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-accent" /> {a.texto}
                  </li>
                );
              })}
          </ul>
        </div>
        <p className="mt-6 text-center text-base text-slate-400 lg:text-sm">{c.autor}</p>
      </section>

      {/* Con quién he trabajado */}
      <section className="pt-pantalla mx-auto w-full max-w-6xl px-4 sm:px-6">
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

      {/* Preguntas */}
      <section className="pt-pantalla mx-auto w-full max-w-3xl px-4 sm:px-6">
        <Kicker>{c.faqKicker}</Kicker>
        <h2 className="mt-3 font-serif text-3xl text-white sm:text-4xl">{c.faqTitulo}</h2>
        <div className="mt-8 border-t border-white/10">
          {c.faq.map((f) => (
            <Pregunta key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
      </section>

      {/* Llamado final */}
      <section className="pt-pantalla mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-accent/20 via-slate-900 to-slate-950 p-6 sm:p-10">
          <h2 className="max-w-2xl font-serif text-3xl text-white sm:text-4xl">{c.finalTitulo}</h2>
          <p className="mt-4 max-w-2xl text-slate-300">{c.finalBajada}</p>
          <Ctas c={c} />
        </div>
      </section>
    </main>
  );
}
