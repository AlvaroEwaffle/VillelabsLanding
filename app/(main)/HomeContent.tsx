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

/*
 * 24-nov-2026 (tarde) · pedido de Álvaro: «está muy plano», falta su ayudante y una foto suya; y «todas las secciones son
 * cards, ir variando, poner imágenes de apoyo». Cada sección cambia de molde: hero con franja de cifras, historia con foto, texto +
 * lámina, filas, tarjetas (solo las tres ofertas, que sí se comparan), pasos en línea, lámina + lista, muro de logos, lista.
 * El ayudante aparece dos veces, en las láminas (problema y prueba); junto a las cifras va el dibujo de Álvaro solo. Textos de «Quién está detrás»: solo hechos
 * de ~/.claude/marca-alvaro/NARRATIVA-ALVARO.md (secciones 1 y 11). Imágenes propias: public/portada y public/blog/niveles.
 */
const QUIEN = {
  titulo: 'Quién está detrás',
  lineas: [
    'Soy Álvaro Villena, consultor de productos tecnológicos. Tengo un máster en innovación y emprendimiento y llevo 10 años en proyectos de desarrollo tecnológico.',
    'Hago esto porque vi con un amigo cómo armar su propio ayudante le facilitó tremendamente la vida: se sacó de encima cosas que lo tenían agobiado, como responder Instagram y WhatsApp todo el rato.',
    'Hoy uso la IA para el trabajo repetitivo de mis negocios, y te enseño cómo hacerlo.',
  ],
  cta: 'Conoce mi historia',
};

/*
 * 24-nov-2026 (16:42, Álvaro): «los heros y todas las secciones deben usar 100 vh […] el hero debe tener abajo los
 * resultados, que no se corten». Cada sección mide al menos una pantalla (100svh, con respaldo 100vh) y centra su
 * contenido; el hero incluye las cifras como franja inferior y achica letra y espacios en pantallas bajas antes que cortar.
 * La barra de navegación es fija (64 px, 80 px desde 768): el hero la descuenta con padding-top.
 */
const PORTADA_CSS = `
.pt-pantalla{min-height:100vh;min-height:100svh;display:flex;flex-direction:column;justify-content:center;padding-top:4.5rem;padding-bottom:1.5rem}
.pt-hero{padding-top:4rem}
.pt-hero-main{min-height:calc(100vh - 4rem);min-height:calc(100svh - 4rem);padding-block:1.5rem}
.pt-h1{font-size:2rem;line-height:1.15;margin-top:.75rem}
.pt-bajada{font-size:1.0625rem;line-height:1.45;margin-top:1rem}
.pt-franja{margin-bottom:1.25rem;font-size:1rem}
.pt-cifras-caja{min-height:100vh;min-height:100svh;display:flex;flex-direction:column;justify-content:center}
.pt-cifras{padding-block:4.25rem 1rem}
.pt-cifra{padding-block:.625rem}
.pt-cifra dt{font-size:2rem;line-height:1.1}
.pt-cifra dd{font-size:1rem;line-height:1.35;margin-top:.25rem}
.pt-nota{font-size:1rem;line-height:1.35;margin-top:.5rem}
.pt-chibi-m{width:96px;flex:none}
@media (min-width:768px){
  .pt-pantalla{padding-top:5.5rem}
  .pt-hero{min-height:100vh;min-height:100svh;display:flex;flex-direction:column;padding-top:5rem}
  .pt-hero-main{flex:1 1 auto;min-height:0;padding-block:clamp(.5rem,2.2vh,2.5rem)}
  .pt-cifras-caja{min-height:0;display:block}
  .pt-h1{font-size:clamp(2rem,5.8vh,3.4rem);margin-top:clamp(.5rem,1.6vh,1.25rem)}
  .pt-bajada{font-size:clamp(1rem,2.2vh,1.125rem);line-height:1.5;margin-top:clamp(.625rem,2vh,1.5rem)}
  .pt-franja{margin-bottom:clamp(.625rem,2vh,1.5rem);font-size:.875rem}
  .pt-chibi-m{display:none}
  .pt-chibi-d{margin-bottom:calc(-1 * clamp(.625rem,1.8vh,1.25rem))}
  .pt-cifras{padding-block:clamp(.625rem,1.8vh,1.25rem)}
  .pt-cifra{padding-block:0}
  .pt-cifra dt{font-size:clamp(1.5rem,3.4vh,2rem)}
  .pt-cifra dd{font-size:.9375rem;line-height:1.3;margin-top:.25rem}
  .pt-nota{font-size:.875rem;line-height:1.3;margin-top:clamp(.375rem,1.2vh,.75rem)}
}
@media (min-width:1024px){.pt-cifras{padding-right:max(1.5rem,calc(190px - (100vw - 1152px) / 2))}}
@media (min-width:1024px) and (max-height:840px){.pt-panel{zoom:.8}}
@media (min-width:1024px) and (max-height:680px){.pt-panel{zoom:.68}}
`;

/*
 * 24-nov-2026 · recomendaciones públicas del perfil de LinkedIn de Álvaro (2019; captura que mandó él por WhatsApp).
 * Solo extractos textuales (se corrigieron tildes y una errata; los cortes van con «…»). Son de colegas y socios: no se
 * les llama clientes ni se relacionan con los asistentes. Sin empresas de terceros, sin fotos (iniciales).
 * 17:07 (Álvaro): se retiró una de las cinco; quedan cuatro.
 * 17:19 (Álvaro: «son demasiado de PM»): otros extractos textuales de la misma captura, sobre la persona, la tecnología
 * y el trato; la de Diego Orrego va destacada y la de Andrés Felipe García Muñoz (una sola frase) queda al final.
 * 17:04 (Álvaro: «les falta color y realidad»): color por persona, la relación y fecha que muestra LinkedIn, y enlace al perfil.
 */
const LINKEDIN_RECOMENDACIONES = 'https://www.linkedin.com/in/alvarovillena/details/recommendations/';
// `relacion`: la que muestra LinkedIn junto a cada recomendación, traducida tal cual. `color`: solo para dar vida (paleta del sitio).
type Recomendacion = { nombre: string; cargo: string; cita: string; relacion: string; color: string };
const MISMO_EQUIPO = 'Trabajó con Álvaro en el mismo equipo';
const CARGO_SUPERIOR = 'Con un cargo superior al de Álvaro, sin ser su jefe directo';
const RECOMENDACIONES: Recomendacion[] = [
  {
    nombre: 'Diego Orrego',
    cargo: 'Emprendedor, ingeniero',
    cita: '…busca constantemente gestionar contextos de alto riesgo en donde la creatividad y la innovación en tecnologías son su estandarte.',
    relacion: `${MISMO_EQUIPO} · julio 2019`,
    color: '#ff8fbd',
  },
  {
    nombre: 'Claudio Aliaga',
    cargo: 'Senior Software Engineer',
    cita: '…es un excelente profesional y un muy buen líder… Tiene un muy buen trato con el equipo y da espacios para la colaboración y la mejora continua de sus integrantes.',
    relacion: `${CARGO_SUPERIOR} · agosto 2019`,
    color: '#5fb2dd',
  },
  {
    nombre: 'Felipe Luna Guzmán',
    cargo: 'Agile Coach',
    cita: 'Álvaro es un profesional integral… Entregando todas las herramientas e instancias para tener una óptima transformación en nuestro equipo y organización.',
    relacion: `${MISMO_EQUIPO} · julio 2019`,
    color: '#fcd34d',
  },
  {
    nombre: 'Andrés Felipe García Muñoz',
    cargo: 'Head of Digital Transformation',
    cita: 'Álvaro es un profesional que gracias a sus habilidades de gestión y calidad humana le permitieron liderar varios tracks de proyectos de tecnología del área comercial.',
    relacion: `${CARGO_SUPERIOR} · agosto 2019`,
    color: '#6ee7b7',
  },
];
/*
 * Grupo «Clientes de Fidelidapp y Villelab»: va primero en la sección; con la lista vacía no se pinta nada.
 * Los textos los propusimos nosotros (~/.claude/marca-alvaro/planes/testimonios-borradores-2026-11-24.md) y Álvaro los
 * validó con cada cliente: WhatsApp 24-nov-2026 17:20 «ya tengo el OK de los clientes» y 17:23 «me dijeron que estaba bien
 * así». Van tal cual, solo con el nombre del negocio; si un cliente pide un cambio o salir sin nombre, se edita aquí.
 * Logos: los de sus sitios (pedido de Álvaro, 17:23) y el de LPEM que mandó él, sin recolorear, dentro de una pastilla
 * blanca; sin `logo`, la pastilla muestra el nombre en tipografía. Sin cifras, estrellas ni «verificado».
 * No poner logos junto a las recomendaciones de LinkedIn: no sabemos en qué empresa estaba cada persona al escribirla.
 */
type CitaCliente = { negocio: string; cita: string; color: string; logo?: { src: string; w: number; h: number } };
const RECOMENDACIONES_CLIENTES: CitaCliente[] = [
  {
    negocio: 'Dra. Oyarzún',
    color: '#ff8fbd',
    logo: { src: '/portada/clientes/oyarzun.webp', w: 238, h: 240 },
    cita: 'Antes respondía yo misma los mensajes de los pacientes, a la hora que fuera. Hoy las preguntas de siempre quedan contestadas y yo reviso lo que de verdad necesita mi criterio. Recuperé tiempo para atender.',
  },
  {
    negocio: 'SAT Car Wash',
    color: '#5fb2dd',
    logo: { src: '/portada/clientes/satcarwash.webp', w: 301, h: 240 },
    cita: 'Nos ordenaron la comunicación con los clientes: las promociones salen a tiempo y la gente vuelve. Lo que más valoro es que nos acompañan; no nos dejaron solos con una herramienta.',
  },
  {
    negocio: 'Coppelia',
    color: '#fcd34d',
    logo: { src: '/portada/clientes/coppelia.webp', w: 547, h: 163 },
    cita: 'Teníamos clientes fieles pero no sabíamos quiénes eran. Ahora los conocemos, les escribimos y vuelven. El equipo responde rápido cuando necesitamos algo.',
  },
  {
    negocio: 'LPEM Producciones',
    color: '#6ee7b7',
    logo: { src: '/portada/clientes/lpem.webp', w: 318, h: 112 },
    cita: 'Trabajar con Álvaro es tener a alguien que entiende el negocio antes de proponer tecnología. Nos ayudó a ordenar lo repetitivo para dedicarnos a producir.',
  },
];
const HAY_CLIENTES = RECOMENDACIONES_CLIENTES.length > 0;

const iniciales = (n: string) => {
  const p = n.split(' ');
  return (p[0][0] + (p.length > 2 ? p[p.length - 2][0] : p[p.length - 1][0])).toUpperCase();
};

function Firma({ r }: { r: Recomendacion }) {
  return (
    <figcaption className="mt-3 flex items-start gap-3">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold text-[#0f172a]" style={{ background: r.color }} aria-hidden>
        {iniciales(r.nombre)}
      </span>
      <span className="min-w-0 text-base leading-tight text-white">
        {r.nombre}
        <span className="mt-0.5 block text-sm leading-snug text-slate-300">{r.cargo}</span>
        <span className="mt-0.5 block text-sm leading-snug text-slate-400">{r.relacion}</span>
      </span>
    </figcaption>
  );
}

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

function Ctas({ c, catalogo = true, hero = false }: { c: (typeof COPY)['es']; catalogo?: boolean; hero?: boolean }) {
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

export default function HomeContent() {
  const { language, t } = useTranslation();
  const c = COPY[language === 'en' ? 'en' : 'es'];
  const jooycar = t.trust.testimonials.find((x) => x.name === 'Jooycar');
  const es = language !== 'en';

  return (
    <main className="relative w-full overflow-x-hidden bg-slate-950" id="home" aria-label="Main content">
      <style dangerouslySetInnerHTML={{ __html: PORTADA_CSS }} />
      {/* Promesa (fondo animado detrás, ver components/HeroFondo.tsx). Mide una pantalla: promesa + panel arriba, cifras abajo. */}
      <section className="pt-hero relative isolate overflow-hidden" data-hero>
        <HeroFondo />
        <div className="pt-hero-main mx-auto grid w-full max-w-6xl content-center gap-8 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-10">
          <div className="min-w-0">
            {/* Salida para el dueño de pyme (análisis UX «Rodrigo», 8-nov-2026). 24-nov-2026: lleva a la lista del taller, ya no al esqueleto. */}
            {language !== 'en' && (
              <Link
                href="/lista?src=portada-franja"
                className="pt-franja flex min-h-[48px] w-full max-w-2xl items-center gap-2 rounded-2xl border border-[#5fb2dd]/40 bg-[#5fb2dd]/10 px-3 py-1.5 leading-snug text-slate-100 hover:border-[#5fb2dd] sm:gap-3 sm:px-4 sm:py-2"
              >
                <MessageCircle className="hidden h-5 w-5 shrink-0 text-[#5fb2dd] sm:block" aria-hidden />
                <span className="min-w-0 flex-1">
                  <strong className="text-white">¿Respondes a mano lo mismo por WhatsApp?</strong> Taller en vivo el 2 de diciembre
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#5fb2dd]" aria-hidden />
              </Link>
            )}
            <Kicker>{c.kicker}</Kicker>
            <h1 className="pt-h1 max-w-4xl font-serif text-white">{c.titulo}</h1>
            <p className="pt-bajada max-w-2xl text-slate-300">{c.bajada}</p>
            <Ctas c={c} catalogo={false} hero />
          </div>
          {/* Panel "agente trabajando": a la derecha en escritorio. En celular (es) no va, para que entren las cifras. */}
          <div className={`min-w-0 justify-center lg:justify-end ${es ? 'hidden lg:flex' : 'flex'}`}>
            <div className="pt-panel flex w-full min-w-0 justify-center lg:justify-end">
              <AgenteTrabajando lang={language === 'en' ? 'en' : 'es'} />
            </div>
          </div>
        </div>
        {/* Cifras propias: en escritorio y tablet, franja inferior del hero dentro del primer pantallazo; en celular (17:03, Álvaro: «muy sobrecargado»), su propia pantalla justo debajo. Las presenta el dibujo de Álvaro. */}
        {es && (
          <section id="cifras" aria-labelledby="cifras-titulo" className="pt-cifras-caja border-t border-white/10 bg-slate-950/75">
            <div className="pt-cifras mx-auto flex w-full max-w-6xl items-center gap-6 px-4 sm:px-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/portada/alvaro-chibi.webp"
                alt="Álvaro"
                width={290}
                height={346}
                decoding="async"
                className="pt-chibi-d hidden h-auto w-[104px] shrink-0 self-end [filter:drop-shadow(0_0_1.5px_rgba(255,255,255,0.65))] md:block lg:w-[120px]"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-end gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/portada/alvaro-chibi.webp" alt="Álvaro" width={290} height={346} loading="lazy" decoding="async" className="pt-chibi-m h-auto [filter:drop-shadow(0_0_1.5px_rgba(255,255,255,0.65))]" />
                  <h2 id="cifras-titulo" className="pb-2 font-serif text-2xl leading-tight text-white md:pb-0 md:font-sans md:text-base md:font-semibold md:text-[#5fb2dd]">Lo que pasa en mis negocios</h2>
                </div>
                <dl className="mt-3 grid divide-y divide-white/10 md:mt-2 md:grid-cols-3 md:gap-x-8 md:divide-y-0">
                  {CIFRAS.map((x) => (
                    <div key={x.cifra} className="pt-cifra">
                      <dt className="font-serif text-white">{x.cifra}</dt>
                      <dd className="text-slate-200">{x.texto}</dd>
                    </div>
                  ))}
                </dl>
                <p className="pt-nota text-slate-300">{CIFRAS_NOTA}</p>
              </div>
            </div>
          </section>
        )}
      </section>

      {/* Quién está detrás: foto real de Álvaro + su historia en primera persona */}
      {es && (
        <section id="quien" aria-labelledby="quien-titulo" className="pt-pantalla mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-5 md:grid-cols-[minmax(0,300px)_1fr] md:gap-12">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/portada/alvaro.webp"
              alt="Álvaro Villena"
              width={640}
              height={640}
              loading="lazy"
              decoding="async"
              className="h-auto w-32 rounded-3xl border border-white/10 object-cover md:w-full"
            />
            <div className="min-w-0">
              <h2 id="quien-titulo" className="font-serif text-3xl text-white sm:text-4xl">{QUIEN.titulo}</h2>
              {QUIEN.lineas.map((l, i) => (
                <p key={l} className={`max-w-2xl text-lg leading-snug ${i === 0 ? 'mt-4 text-white' : 'mt-3 text-slate-200'}`}>
                  {l}
                </p>
              ))}
              <Link href="/sobre-mi" className="mt-2 inline-flex min-h-[48px] items-center gap-2 text-lg font-semibold text-[#5fb2dd] underline underline-offset-4 hover:text-white">
                {QUIEN.cta} <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
            </div>
          </div>
        </section>
      )}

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
          <Lamina src="/blog/niveles/cierre.webp" alt={es ? 'Álvaro y su ayudante frente a una pregunta' : 'Álvaro and his helper facing a question'} className="mx-auto w-full max-w-md lg:max-w-none" />
        </div>
      </section>

      {/* Por dónde partir: la escalera con estado real (24-nov-2026) */}
      {es && (
        <section id="por-donde-partir" className="pt-pantalla mx-auto w-full max-w-6xl px-4 sm:px-6">
          <h2 className="font-serif text-3xl text-white sm:text-4xl">Por dónde partir</h2>
          <ul className="mt-8 divide-y divide-white/10 border-y border-white/10">
            {CAMINOS.map((x) => {
              const clase = 'inline-flex min-h-[48px] items-center gap-2 text-lg font-semibold text-white underline decoration-[#5fb2dd] underline-offset-4 hover:text-[#5fb2dd]';
              return (
                <li key={x.titulo} className="grid gap-x-8 gap-y-2 py-6 md:grid-cols-[15rem_1fr_auto] md:items-center">
                  <p className="text-base font-semibold text-[#5fb2dd]">{x.estado}</p>
                  <div className="min-w-0">
                    <h3 className="text-2xl text-white">{x.titulo}</h3>
                    <p className="mt-2 max-w-xl text-lg leading-snug text-slate-200">{x.texto}</p>
                  </div>
                  <div className="pr-[4.5rem] sm:pr-0">
                    {x.externo ? (
                      <a href={x.href} target="_blank" rel="noopener noreferrer" className={clase}>
                        {x.cta} <ArrowRight className="h-5 w-5" aria-hidden />
                      </a>
                    ) : (
                      <Link href={x.href} className={clase}>
                        {x.cta} <ArrowRight className="h-5 w-5" aria-hidden />
                      </Link>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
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
        {es && (
          <div className="mt-6 border-t border-white/10 pt-6">
            <h3 className="text-xl text-white">{c.pasosTitulo}</h3>
            <Pasos pasos={c.pasos} />
          </div>
        )}
        <p className="mt-4 text-sm text-slate-400">{NOTA_IVA[language === 'en' ? 'en' : 'es']}</p>
      </section>

      {/* Cómo trabajamos (solo en inglés; en español va fusionado arriba, 24-nov-2026) */}
      {!es && (
      <section className="pt-pantalla mx-auto w-full max-w-6xl px-4 sm:px-6">
        <Kicker>{c.pasosKicker}</Kicker>
        <h2 className="mt-3 font-serif text-3xl text-white sm:text-4xl">{c.pasosTitulo}</h2>
        <Pasos pasos={c.pasos} />
      </section>
      )}

      {/* Prueba: lámina y freno a la izquierda, los tres casos en lista a la derecha (sin cajas) */}
      <section className="pt-pantalla mx-auto w-full max-w-6xl px-4 sm:px-6">
        <Kicker>{c.pruebaKicker}</Kicker>
        <h2 className="mt-3 max-w-3xl font-serif text-3xl text-white sm:text-4xl">{c.pruebaTitulo}</h2>
        <p className="mt-4 max-w-2xl text-lg leading-snug text-slate-300">{c.pruebaBajada}</p>
        <div className="mt-10 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <Lamina src="/blog/niveles/avanzado.webp" alt={es ? 'Álvaro revisa con lápiz un borrador que le dejó su ayudante' : 'Álvaro reviews a draft his helper left for him'} className="mx-auto max-w-md lg:max-w-none" />
            <p className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.06] p-4 text-base leading-snug text-emerald-200">
              <Shield className="mt-0.5 h-5 w-5 shrink-0" /> {c.freno}
            </p>
          </div>
          {es ? (
            <div id="mini-casos" className="min-w-0">
              <ul className="divide-y divide-white/10 border-y border-white/10">
                {MINI_CASOS.map((m) => (
                  <li key={m.nombre} className="py-6">
                    <h3 className="flex min-h-[28px] items-center gap-3 text-xl font-semibold text-white">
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
          )}
        </div>
        <p className="mt-8 text-sm text-slate-400">{c.autor}</p>
      </section>

      {/* Recomendaciones: clientes (si hay citas confirmadas) y colegas de LinkedIn; sin clientes, una destacada y tres en lista */}
      {es && (
        <section id="recomendaciones" aria-labelledby="recomendaciones-titulo" className="pt-pantalla mx-auto w-full max-w-6xl px-4 sm:px-6">
          <h2 id="recomendaciones-titulo" className="max-w-3xl font-serif text-3xl text-white sm:text-4xl">Lo que dicen quienes han trabajado conmigo</h2>
          {HAY_CLIENTES ? (
            <>
              {/* Clientes primero, en 2×2; colegas debajo, en lista compacta. La sección crece. */}
              <h3 className="mt-6 text-sm uppercase tracking-wider text-slate-300">Clientes de Fidelidapp y Villelab</h3>
              <ul className="mt-4 grid gap-5 md:grid-cols-2">
                {RECOMENDACIONES_CLIENTES.map((x) => (
                  <li key={x.negocio}>
                    <figure className="flex h-full flex-col rounded-3xl border-t-4 bg-white/[0.04] p-6" style={{ borderColor: x.color }}>
                      {/* Pastilla clara del mismo tamaño para todos: los logos van con sus colores, sin retocar. */}
                      <div className="flex h-24 w-48 items-center justify-center rounded-2xl bg-white p-2.5">
                        {x.logo ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={x.logo.src} alt={`Logo de ${x.negocio}`} width={x.logo.w} height={x.logo.h} loading="lazy" decoding="async" className="max-h-full w-auto max-w-full object-contain" />
                        ) : (
                          <span className="text-center font-serif text-lg font-semibold leading-tight text-[#0f172a]">{x.negocio}</span>
                        )}
                      </div>
                      <blockquote className="mt-4 flex-1 text-lg leading-snug text-slate-100">«{x.cita}»</blockquote>
                      <figcaption className="mt-3 text-base font-semibold" style={{ color: x.color }}>
                        {x.negocio}
                      </figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
              <h3 className="mt-10 text-sm uppercase tracking-wider text-slate-300">Colegas (LinkedIn, 2019)</h3>
              <ul className="mt-4 grid gap-x-10 gap-y-6 md:grid-cols-2">
                {RECOMENDACIONES.map((r) => (
                  <li key={r.nombre}>
                    <figure className="border-l-[3px] pl-4" style={{ borderColor: r.color }}>
                      <blockquote className="text-base leading-snug text-slate-100">«{r.cita}»</blockquote>
                      <Firma r={r} />
                    </figure>
                  </li>
                ))}
              </ul>
              <a
                href={LINKEDIN_RECOMENDACIONES}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-[48px] items-center gap-2 text-base font-semibold text-[#5fb2dd] underline underline-offset-4 hover:text-white"
              >
                Ver las recomendaciones en LinkedIn <ArrowRight className="h-5 w-5" aria-hidden />
              </a>
            </>
          ) : (
            <>
              <p className="mt-2 text-base text-slate-400">Recomendaciones públicas en mi perfil de LinkedIn (2019).</p>
              <div className="mt-6 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-10">
                <div className="min-w-0">
                  <figure className="rounded-3xl border border-rosa/40 bg-rosa/[0.08] p-6">
                    <Quote className="h-9 w-9 text-rosa" aria-hidden />
                    <blockquote className="mt-3 font-serif text-2xl leading-snug text-white">«{RECOMENDACIONES[0].cita}»</blockquote>
                    <Firma r={RECOMENDACIONES[0]} />
                  </figure>
                  <a
                href={LINKEDIN_RECOMENDACIONES}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-[48px] items-center gap-2 text-base font-semibold text-[#5fb2dd] underline underline-offset-4 hover:text-white"
              >
                Ver las recomendaciones en LinkedIn <ArrowRight className="h-5 w-5" aria-hidden />
              </a>
                </div>
                <ul className="grid gap-y-7">
                  {RECOMENDACIONES.slice(1).map((r) => (
                    <li key={r.nombre}>
                      <figure className="border-l-[3px] pl-4" style={{ borderColor: r.color }}>
                        <Quote className="h-5 w-5" style={{ color: r.color }} aria-hidden />
                        <blockquote className="mt-2 text-base leading-snug text-slate-100 sm:text-[1.0625rem]">«{r.cita}»</blockquote>
                        <Firma r={r} />
                      </figure>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </section>
      )}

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

      {/* Cómo lo hago yo: dos notas del blog (24-nov-2026) */}
      {es && (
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
      )}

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
