import type { Metadata } from 'next';
import { fraunces } from '@/lib/productos/fuente';
import { SITE_URL } from '@/lib/productos/seo';
import FormularioInscripcion from './FormularioInscripcion';
import IntroJuego from './IntroJuego';
import RepartoTaller from './RepartoTaller';
import { SCRIPT_REPARTO_TALLER } from '@/lib/productos/exp-taller';
import { BajadaPerfil, SaludoPerfil } from './PerfilHero';
import PixelTexto from './PixelTexto';
import './taller.css';
import { PIXEL, type NombrePixel } from './taller16';

/*
 * /inscripcion-taller — inscripción al «Taller en vivo · Paso 0: arma tu agente», miércoles 16-dic-2026, 17:00 de Chile, 45 min,
 * por YouTube Live, sin costo. BORRADOR LOCAL, sin desplegar (el deploy necesita el OK de Álvaro).
 * v1 (5-dic 19:45, WA): primera versión con formulario arriba. v2 (5-dic 20:21, WA): «pondría el formulario un poco más bajo, como
 * la tercera sección; mi imagen como segunda sección, abajo del hero; más diagramas, más elementos gráficos… que siga la línea del
 * Instagram, más pixel art, más diagramas tipo infografía, esquemas. Es demasiado texto».
 * v3 (7-dic, usuario en el chat): formulario como 2.ª sección y Álvaro como 3.ª; desde 1024 px usa ~1160 px (hero | formulario lado a
 * lado, 3 niveles en 3 columnas). En celular solo cambia el orden. Respaldo: page.tsx.bak-1207-orden.
 * Orden: hero (franja, pregunta, titular, bajada + ilustración pixel) → formulario → Álvaro (foto real + 3 líneas) → infografías
 * (qué es un agente, 3 niveles, antes/después, con qué sales, agenda, para quién / qué necesitas, aviso del curso) → botón.
 * Regla de la v2: máximo 1–2 líneas de texto por bloque; el resto lo cuentan los gráficos.
 * Textos base: ~/.claude/marca-alvaro/planes/landing-taller-16dic.md. Paleta exacta: ~/.claude/marca-alvaro/GUIA-COLOR-MARCA.md
 * (fondo #070B18, marinos #111A2E y #1E2C48, azules #5FB2DD #7EC1E8 #2175A1, rosa #FF3D8B como único acento, blanco #F1F5F9,
 * amarillo #FFC850 solo en detalles). Pixel art: public/taller16/ (ver PIXEL en taller16.ts) y letras pixel (PixelTexto.tsx).
 * Registro: el mismo de /live (producto live-16dic), ver FormularioInscripcion.tsx.
 * Reglas: sin «gratis» (sin costo), «Arma tu agente» presente, gratitud, tuteo, sin precio, sin testimonios, sin duración del
 * curso del 22-dic, una sola cifra («tripliqué»). Sin niños, sin logos de IA, sin avatar HeyGen. Un solo objetivo: sin menú,
 * WhatsApp ni chat; el único enlace que saca de la página es «Privacidad» al pie. Primero celular (390 px).
 * v4 (8-dic 22:51, WA): primera pantalla al 100 % del alto (svh) con flechita abajo, intro «game starting» de ~3,5 s
 * (IntroJuego.tsx + taller.css) y «SOY ÁLVARO» pasa a «QUIÉN TE ACOMPAÑA», hablándole al cliente. En celular la primera pantalla
 * cierra con el botón «Quiero mi lugar» (baja al formulario); en escritorio el formulario completo queda a la vista.
 * Respaldo: *.bak-1208-hero.
 * v5 (10-dic 00:34, WA): orden hero+formulario → qué te soluciona → quién te acompaña → es para ti si / no es para ti si → antes y
 * después → lo que logras → qué necesitas → 45 minutos + 15 de preguntas → aviso del curso → cierre «Si llegaste hasta aquí,
 * gracias · Cuéntame qué te parece» con caja de comentario, nombre, correo y botón (FormularioInscripcion conComentario). Sale la
 * sección de los 3 niveles. Botón: «Me lanzo a armar mi agente». Respaldo: *.bak-1210-orden.
 */

// Apaga la intro antes del primer pintado (va en línea, antes de <IntroJuego/>): ya vista en la sesión, movimiento reducido, ?qa o
// ?sinintro. ?intro la fuerza; ?introt=<segundos> la congela en ese instante para las capturas.
const SCRIPT_INTRO = `(function(){try{var q=location.search,w=window,css='';
var t=(q.match(/[?&]introt=([0-9.]+)/)||[])[1];
var forzar=/[?&]intro(=|&|$)/.test(q)||!!t;
var visto=false;try{visto=sessionStorage.getItem('taller-intro')==='1'}catch(e){}
var reducido=w.matchMedia&&w.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!forzar&&(/[?&](qa|sinintro)(=|&|$)/.test(q)||visto||reducido)){w.__ijSaltar=true;
css='#intro-juego{display:none!important}.ij-titulo,.ij-personajes,.ij-aparece{animation:none!important}';}
else if(t){w.__ijCongelar=true;
css='#intro-juego,#intro-juego *,.ij-titulo,.ij-personajes,.ij-aparece{animation-play-state:paused!important;--ij-t:'+t+'s}';}
if(css){var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);}}catch(e){}})();`;

const TITULO_SEO = 'Taller en vivo · Paso 0: arma tu agente · miércoles 16-dic';
const DESCRIPCION =
  'Arma tu agente en vivo: en 45 minutos lo dejas en tu computador, conociendo tu negocio. Miércoles 16-dic, 17:00 (Chile), por YouTube Live, sin costo.';
const OG_IMAGEN = {
  url: 'https://villelab.com/og/armatuagente.jpg',
  width: 1200,
  height: 630,
  alt: 'Arma tu agente · Álvaro Villena IA',
};

export const metadata: Metadata = {
  title: { absolute: TITULO_SEO },
  description: DESCRIPCION,
  alternates: { canonical: `${SITE_URL}/inscripcion-taller` },
  // Ruta de revisión: fuera del índice de buscadores hasta que reemplace a armatuagente.cl.
  robots: { index: false, follow: false },
  openGraph: {
    type: 'website',
    locale: 'es_CL',
    siteName: 'Álvaro Villena IA',
    title: TITULO_SEO,
    description: DESCRIPCION,
    url: `${SITE_URL}/inscripcion-taller`,
    images: [OG_IMAGEN],
  },
  twitter: { card: 'summary_large_image', title: TITULO_SEO, description: DESCRIPCION, images: [OG_IMAGEN.url] },
};

/** PNG pixel a escala entera (1, 1,5 o 2 → 2×, 3× o 4× en celular), sin suavizar. */
function Pix({ n, e = 1, alt = '', className = '' }: { n: NombrePixel; e?: number; alt?: string; className?: string }) {
  const [w, h] = PIXEL[n];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/taller16/${n}.png`}
      width={w * e}
      height={h * e}
      alt={alt}
      aria-hidden={alt ? undefined : true}
      loading="lazy"
      decoding="async"
      style={{ imageRendering: 'pixelated' }}
      className={`block ${className}`}
    />
  );
}

/** Título de sección en letras pixel (como las portadas); el texto accesible va en sr-only. */
function Titulo({ id, pixel, texto }: { id: string; pixel: string; texto: string }) {
  return (
    <h2 id={id} className="flex justify-center">
      <span className="sr-only">{texto}</span>
      <PixelTexto texto={pixel} bloque={4} max={352} />
    </h2>
  );
}

/** Franja punteada de las portadas (Azul profundo, Marino, Azul cielo). */
function Franja({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`h-[6px] w-full ${className}`}
      style={{
        backgroundImage:
          'linear-gradient(90deg,#2175A1 0 16px,#111A2E 16px 24px,#5FB2DD 24px 32px,#111A2E 32px 40px)',
        backgroundSize: '40px 6px',
      }}
    />
  );
}

/** Flecha pixel hacia abajo. */
function FlechaAbajo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 7 7" width={28} height={28} shapeRendering="crispEdges" aria-hidden className={className}>
      <rect x={3} y={0} width={1} height={4} fill="#5FB2DD" />
      <rect x={0} y={3} width={7} height={1} fill="#5FB2DD" />
      <rect x={1} y={4} width={5} height={1} fill="#5FB2DD" />
      <rect x={2} y={5} width={3} height={1} fill="#5FB2DD" />
      <rect x={3} y={6} width={1} height={1} fill="#5FB2DD" />
    </svg>
  );
}

/** Tres entradas que se juntan en una flecha (esquema tarea + reglas + herramientas → agente). */
function Embudo() {
  return (
    <svg viewBox="0 0 90 12" className="mx-auto block h-auto w-full" shapeRendering="crispEdges" aria-hidden>
      {[14, 44, 74].map((x) => (
        <rect key={x} x={x} y={0} width={2} height={5} fill="#5FB2DD" />
      ))}
      <rect x={14} y={4} width={62} height={2} fill="#5FB2DD" />
      <rect x={44} y={5} width={2} height={3} fill="#5FB2DD" />
      <rect x={41} y={8} width={8} height={1} fill="#5FB2DD" />
      <rect x={42} y={9} width={6} height={1} fill="#5FB2DD" />
      <rect x={43} y={10} width={4} height={1} fill="#5FB2DD" />
      <rect x={44} y={11} width={2} height={1} fill="#5FB2DD" />
    </svg>
  );
}

/** Check pixel rosa (o gris si no aplica). */
function Check({ no = false }: { no?: boolean }) {
  const filas = no ? ['1...1', '.1.1.', '..1..', '.1.1.', '1...1'] : ['....1', '...11', '1.11.', '111..', '.1...'];
  return (
    <svg viewBox="0 0 7 7" width={21} height={21} shapeRendering="crispEdges" aria-hidden className="shrink-0">
      <rect x={0} y={0} width={7} height={7} fill={no ? '#1E2C48' : '#FF3D8B'} />
      {filas.flatMap((f, r) =>
        [...f].map((v, k) => (v === '1' ? <rect key={`${r}-${k}`} x={k + 1} y={r + 1} width={1} height={1} fill={no ? '#96AAC8' : '#F1F5F9'} /> : null)),
      )}
    </svg>
  );
}

// Caja pixel: borde recto + sombra dura desplazada (sin esquinas redondeadas).
const caja = 'border-2 border-[#1E2C48] bg-[#111A2E] shadow-[4px_4px_0_#1E2C48]';
const cajaClara = 'border-2 border-[#5FB2DD] bg-[#111A2E] shadow-[4px_4px_0_#2175A1]';

const ANTES: { n: NombrePixel; t: string }[] = [
  { n: 'ico-repetir', t: 'Le explicas todo, cada vez' },
  { n: 'ico-idea', t: 'Te da ideas' },
  { n: 'ico-cansado', t: 'Tú haces todo' },
];
const DESPUES: { n: NombrePixel; t: string }[] = [
  { n: 'ico-contexto', t: 'Ya sabe quién eres' },
  { n: 'ico-listo', t: 'Te deja el trabajo listo' },
  { n: 'ico-visto', t: 'Prepara; tú decides' },
];
const SALES: { n: NombrePixel; t: string }[] = [
  { n: 'ico-carpeta', t: 'Tu agente funcionando en tu computador' },
  { n: 'ico-contexto', t: 'Un agente que ya conoce tu negocio' },
  { n: 'ico-mensajes', t: '3 mensajes listos para conseguir clientes' },
  { n: 'ico-mapa', t: 'Tu plan para que trabaje solo' },
];
const AGENDA: { m: string; n: NombrePixel; t: string }[] = [
  // 8-dic 23:5x (Álvaro): orientado a resultados, misma diagramación.
  { m: '0', n: 'ico-pregunta', t: 'Ves qué tareas te puede quitar de encima' },
  { m: '5', n: 'ico-carpeta', t: 'Tu agente queda instalado en tu computador' },
  { m: '15', n: 'ico-contexto', t: 'Le enseñas tu negocio una sola vez' },
  { m: '30', n: 'ico-mensajes', t: 'Sales con 3 mensajes listos para conseguir clientes' },
  { m: '40', n: 'ico-mapa', t: 'Sabes cómo hacer que trabaje solo' },
];

export default function InscripcionTallerPage() {
  return (
    <main className={`${fraunces.variable} taller-pagina relative min-h-[100svh] overflow-x-hidden bg-[#070B18] text-lg text-[#F1F5F9]`}>
      {/* EXP-TALLER (10-dic-2026, A/B con /inscripcion-taller-juego): reparte 50/50 y, si toca B, redirige antes de pintar (lib/productos/exp-taller.ts). Va primero. */}
      <script dangerouslySetInnerHTML={{ __html: SCRIPT_REPARTO_TALLER }} />
      <RepartoTaller pagina="A" />
      <script dangerouslySetInnerHTML={{ __html: SCRIPT_INTRO }} />
      <IntroJuego />

      {/* Franja en UNA fila que gira de derecha a izquierda, lento (8-dic 23:5x, Álvaro). Alto fijo (--cinta) para descontarlo del 100 % de la pantalla. */}
      <div className="taller-cinta flex items-center overflow-hidden border-b border-[#1E2C48] bg-[#111A2E]" role="marquee" aria-label="Taller en vivo · Paso 0: arma tu agente · miércoles 16-dic, 17:00 (Chile), 45 min, sin costo, por YouTube Live">
        <div className="taller-cinta-pista whitespace-nowrap text-[#7EC1E8]" aria-hidden>
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="taller-cinta-item">
              <strong className="text-[#F1F5F9]">Taller en vivo</strong> · <span className="text-[#FF3D8B]">Paso 0: arma tu agente</span> · Miércoles 16-dic · 17:00 (Chile) · 45&nbsp;min · Sin costo · por YouTube Live&nbsp;·&nbsp;
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto w-full max-w-xl px-4 pb-12 lg:max-w-[1160px] lg:px-8">
        {/* 8-dic: primera pantalla = 100 % del alto menos la cinta. En escritorio, hero | formulario y la flechita abajo al centro. */}
        <div className="taller-pantalla lg:flex lg:flex-col">
        <div className="lg:grid lg:flex-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:items-center lg:gap-14 lg:pt-4">
        {/* 1 · HERO: pregunta, titular en letras pixel, bajada, ilustración y (en celular) el botón que baja al formulario. */}
        <section className="taller-hero flex flex-col items-center justify-between pb-2 pt-4 text-center lg:pb-0 lg:pt-0" aria-labelledby="titular">
          <div className="w-full">
            {/* 10-dic: «Hola, {nombre} 👋» solo con un link personalizado válido (?@usuario~clave). PerfilHero.tsx */}
            <SaludoPerfil />
            <p className="text-[1.05rem] font-semibold leading-snug text-[#7EC1E8] [text-wrap:balance]">
              ¿Les escribes a tus potenciales clientes uno por uno, a mano?
            </p>
            <h1 id="titular" className="mt-3">
              <span className="sr-only">Arma tu agente en vivo: en 45 minutos lo dejas en tu computador, conociendo tu negocio.</span>
              <span className="taller-titular ij-titulo block">
                <PixelTexto texto={'ARMA TU\n*AGENTE*'} bloque={8} />
              </span>
              <span aria-hidden className="mt-2 block font-serif text-[1.5rem] leading-tight text-[#F1F5F9] lg:text-[1.6rem]">
                en vivo, en 45 minutos
              </span>
            </h1>
            <BajadaPerfil className="mx-auto mt-1.5 max-w-[22rem] text-[1.05rem] leading-snug text-[#F1F5F9]/85 [text-wrap:balance]" />
          </div>
          <div className="ij-personajes my-3 hidden w-full justify-center lg:mb-0 lg:flex">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/taller16/hero.png"
              width={354}
              height={234}
              alt="El avatar pixel de Álvaro con el pulgar arriba y su robot asistente trayéndole el trabajo listo"
              fetchPriority="high"
              decoding="async"
              style={{ imageRendering: 'pixelated' }}
              className="taller-heroimg block"
            />
          </div>
          {/* 10-dic (Álvaro, WA): en celular el formulario va en la primera pantalla, con el CTA abajo; sin ilustración ni botón que baje. */}
        </section>

        {/* 2 · FORMULARIO (mismo registro live-16dic). En celular es la 2.ª pantalla; en escritorio va a la derecha del hero. */}
        <section id="reserva" className="ij-aparece scroll-mt-2 pt-1 lg:pt-0" aria-labelledby="reserva-titulo">
          <div className="hidden lg:block">
            <Titulo id="reserva-titulo" pixel={'RESERVA TU *LUGAR*'} texto="Reserva tu lugar" />
          </div>
          <h2 id="reserva-titulo-cel" className="sr-only lg:hidden">Reserva tu lugar</h2>
          <div id="inscripcion" className={`scroll-mt-3 px-4 pb-3 pt-2 lg:mt-4 lg:pb-4 lg:pt-3 ${cajaClara}`}>
            <FormularioInscripcion />
          </div>
          <a href="#para-ti" aria-label="Ver más" className="taller-flecha mx-auto mt-1 flex h-9 w-12 items-center justify-center lg:hidden">
            <FlechaAbajo className="h-5 w-5" />
          </a>
        </section>
        </div>

        {/* Escritorio: flechita abajo al centro que baja a la sección siguiente. */}
        <a
          href="#para-ti"
          aria-label="Ver más"
          className="taller-flecha ij-aparece mx-auto hidden h-11 w-14 items-center justify-center lg:flex"
        >
          <FlechaAbajo className="h-6 w-6" />
        </a>
        </div>

        {/* 2 · ES PARA TI SI / NO ES PARA TI SI (10-dic 08:47, WA de Álvaro: va segunda; «Claude Code» → miedo a la IA): íconos con checks rosa y equis gris. 5-dic (usuario en el chat): sin «celular» ni tarea
            de 10 minutos. 10-dic 00:34 (WA): sube a después de «quién te acompaña» y suma el «no es para ti si» (textos base, L63). */}
        <section id="para-ti" className="mt-10 scroll-mt-4 lg:mx-auto lg:mt-12 lg:grid lg:max-w-5xl lg:grid-cols-2 lg:gap-12 lg:pt-8" aria-labelledby="para-quien">
          <div>
          <Titulo id="para-quien" pixel={'ES PARA *TI* SI'} texto="Es para ti si" />
          <ul className="mt-5 grid grid-cols-3 gap-2 text-center">
            {[
              { n: 'ico-pyme' as const, t: 'Les escribes a tus clientes uno por uno' },
              { n: 'ico-equipo' as const, t: 'Tu equipo pierde horas en lo repetitivo' },
              { n: 'ico-sincodigo' as const, t: 'Quieres usar IA sin saber programar' },
            ].map((x) => (
              <li key={x.n} className={`relative flex flex-col items-center px-1 pb-2 pt-3 ${caja}`}>
                <span className="absolute -right-1.5 -top-1.5">
                  <Check />
                </span>
                <Pix n={x.n} e={1.5} />
                <span className="mt-1 text-[0.95rem] font-semibold leading-tight text-[#F1F5F9]">{x.t}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-center text-base leading-snug text-[#96AAC8]">
            Si el día no te alcanza para hacerle seguimiento a todos tus clientes, es para ti.
          </p>
          </div>


          <div>
          <h2 id="no-para-quien" className="mt-10 flex justify-center lg:mt-0">
            <span className="sr-only">No es para ti si</span>
            <PixelTexto texto={'*NO* ES PARA TI SI'} bloque={4} max={352} />
          </h2>
          <ul className="mt-5 grid grid-cols-3 gap-2 text-center">
            {[
              { n: 'ico-agente' as const, t: 'Le tienes miedo a la IA y no la ves como un aliado' },
              { n: 'ico-equipo' as const, t: 'Quieres que te lo armen' },
              { n: 'ico-grafico' as const, t: 'Buscas que te prometan clientes' },
            ].map((x) => (
              <li key={x.n} className={`relative flex flex-col items-center px-1 pb-2 pt-3 ${caja}`}>
                <span className="absolute -right-1.5 -top-1.5">
                  <Check no />
                </span>
                <span className="opacity-70">
                  <Pix n={x.n} e={1.5} />
                </span>
                <span className="mt-1 text-[0.95rem] font-semibold leading-tight text-[#96AAC8]">{x.t}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-center text-base leading-snug text-[#96AAC8]">
            No conozco tu negocio: armarlo lo haces tú, y clientes no te puedo prometer.
          </p>
          </div>
        </section>

        {/* 2 · QUÉ TE SOLUCIONA (8-dic 23:4x, Álvaro: hablar de los resultados, no de nosotros; misma diagramación). 10-dic 00:34 (WA):
            sube a la sección que sigue al hero; las flechitas «ver más» bajan aquí. */}
        <section id="soluciona" className="mt-14 scroll-mt-4 lg:mx-auto lg:mt-20 lg:max-w-2xl" aria-labelledby="agente">
          <Titulo id="agente" pixel={'¿QUÉ TE *SOLUCIONA*?'} texto="¿Qué te soluciona tu agente?" />
          <div className="mt-5 grid grid-cols-3 gap-2 text-center">
            {[
              { n: 'ico-tarea' as const, t: 'Cotizas en minutos' },
              { n: 'ico-reglas' as const, t: 'Cero seguimientos olvidados' },
              { n: 'ico-herramientas' as const, t: 'Horas libres cada semana' },
            ].map((x) => (
              <div key={x.n} className={`flex flex-col items-center px-1 pb-2 pt-3 ${caja}`}>
                <Pix n={x.n} e={2} />
                <span className="mt-1 text-base font-semibold leading-tight text-[#F1F5F9]">{x.t}</span>
              </div>
            ))}
          </div>
          <Embudo />
          <div className="mt-1 flex flex-col items-center">
            <Pix n="ico-robot" e={2} />
            <PixelTexto texto="*AGENTE*" bloque={3} className="mt-2" />
            <FlechaAbajo className="mt-2" />
            <div className="mt-1 flex items-center gap-2">
              <Pix n="ico-visto" e={1.5} />
              <span className="text-lg font-bold text-[#F1F5F9]">Tú solo apruebas</span>
            </div>
          </div>
          <p className="mt-3 text-center text-[1.05rem] leading-snug text-[#96AAC8]">Lo repetitivo sale solo y bien hecho. Tú revisas y das el visto.</p>
        </section>

        {/* 3 · QUIÉN TE ACOMPAÑA (10-dic: baja a después de «qué te soluciona») (ex «SOY ÁLVARO»): foto real + 3 líneas cortas (una sola cifra: «tripliqué»). 8-dic (WA): «ese SOY
            ÁLVARO podría ser un mejor texto, hablarle al cliente»; título y líneas parten por lo que gana quien llega. */}
        <section id="alvaro-seccion" className="mt-14 scroll-mt-4 lg:mt-20" aria-labelledby="alvaro">
          <Titulo id="alvaro" pixel={'QUIÉN TE *ACOMPAÑA*'} texto="Quién te acompaña: Álvaro Villena" />
          <p className="mx-auto mt-3 max-w-[30rem] text-center text-[1.1rem] leading-snug text-[#F1F5F9]/90 [text-wrap:balance]">
            Vas a armar tu agente con alguien que lo usa en su negocio todos los días.
          </p>
          <div className="lg:mx-auto lg:mt-8 lg:grid lg:max-w-5xl lg:grid-cols-2 lg:items-center lg:gap-12">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/fotos/alvaro-escritorio-taller.webp"
            alt="Álvaro Villena en su escritorio"
            width={576}
            height={1024}
            className="mt-5 aspect-[4/3] w-full border-[3px] lg:mt-0 border-[#5FB2DD] object-cover object-[center_22%] shadow-[6px_6px_0_#2175A1]"
          />
          <ul className="mt-6 space-y-3 lg:mt-0 lg:space-y-5">
            {[
              { n: 'ico-grafico' as const, t: <>Te muestro lo que a mí me sirvió: en 2026 <strong className="text-[#FF3D8B]">tripliqué las ventas</strong> de mi agencia.</> },
              { n: 'ico-listo' as const, t: <>Te llevas mi regla: <strong>el agente prepara, tú decides</strong>.</> },
              { n: 'ico-alvaro' as const, t: <><strong>No soy un gurú</strong>: todo lo aprendí probando, y así te lo explico.</> },
            ].map((x) => (
              <li key={x.n} className="flex items-center gap-3 text-[1.05rem] leading-snug text-[#F1F5F9]/90">
                <span className="flex w-[54px] shrink-0 justify-center">
                  <Pix n={x.n} e={1.5} />
                </span>
                <span>{x.t}</span>
              </li>
            ))}
          </ul>
          </div>
        </section>

        <Franja className="mt-12 lg:mt-20" />


        {/* 5 · ANTES Y DESPUÉS: la IA en el navegador contra tu agente en tu computador. */}
        <section className="mt-14 lg:mx-auto lg:mt-20 lg:max-w-3xl" aria-labelledby="antes">
          <Titulo id="antes" pixel={'ANTES Y *DESPUÉS*'} texto="Antes y después" />
          <div className="mt-5 grid grid-cols-2 gap-3">
            {[
              { titulo: 'IA en el navegador', img: 'antes' as const, filas: ANTES, clara: false },
              { titulo: 'Tu agente en tu computador', img: 'despues' as const, filas: DESPUES, clara: true },
            ].map((col) => (
              <div key={col.img} className={`flex flex-col pb-3 ${col.clara ? cajaClara : caja}`}>
                <p
                  className={`min-h-[3rem] px-2 pt-2 text-center text-base font-bold leading-tight ${col.clara ? 'text-[#7EC1E8]' : 'text-[#96AAC8]'}`}
                >
                  {col.titulo}
                </p>
                <div className="flex justify-center">
                  <Pix n={col.img} e={1.5} className="max-w-full" />
                </div>
                <ul className="mt-2 space-y-2 px-2">
                  {col.filas.map((f) => (
                    <li key={f.n} className="flex items-center gap-2 text-[0.95rem] leading-tight text-[#F1F5F9]/90">
                      <Pix n={f.n} e={1} className="shrink-0" />
                      <span>{f.t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 6 · LO QUE LOGRAS: 4 íconos (8-dic 23:4x, Álvaro: orientado a resultados, misma diagramación). */}
        <section className="mt-14 lg:mx-auto lg:mt-20 lg:max-w-5xl" aria-labelledby="sales">
          <Titulo id="sales" pixel={'LO QUE *LOGRAS*'} texto="Lo que logras en 45 minutos" />
          <ul className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            {SALES.map((s) => (
              <li key={s.n} className={`flex flex-col items-center px-2 pb-3 pt-3 text-center ${caja}`}>
                <Pix n={s.n} e={2} />
                <span className="mt-1 text-base font-semibold leading-tight text-[#F1F5F9]">{s.t}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 7 · QUÉ NECESITAS (10-dic: sección propia, separada de «es para ti»). */}
        <section className="mt-14 lg:mx-auto lg:mt-20 lg:max-w-2xl" aria-labelledby="necesitas">
          <div>
          <h2 id="necesitas" className="flex justify-center">
            <span className="sr-only">Qué necesitas</span>
            <PixelTexto texto={'QUÉ *NECESITAS*'} bloque={4} max={352} />
          </h2>
          <ul className="mt-5 grid grid-cols-3 gap-2 text-center">
            {[
              { n: 'ico-compu' as const, t: 'Computador Mac o Windows', no: false },
              { n: 'ico-app' as const, t: 'App de Claude o ChatGPT', no: false },
              { n: 'ico-idea' as const, t: 'Mente abierta a nuevas tecnologías', no: false },
            ].map((x) => (
              <li key={x.n} className={`relative flex flex-col items-center px-1 pb-2 pt-3 ${caja}`}>
                <span className="absolute -right-1.5 -top-1.5">
                  <Check no={x.no} />
                </span>
                <span className="flex h-[57px] items-center">
                  <Pix n={x.n} e={1.5} />
                </span>
                <span className={`mt-1 text-[0.95rem] font-semibold leading-tight ${x.no ? 'text-[#96AAC8]' : 'text-[#F1F5F9]'}`}>{x.t}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-center text-base leading-snug text-[#96AAC8]">
            Para armarlo en vivo necesitas un plan pago de Claude o ChatGPT; sin él, miras y lo armas después.
          </p>
          </div>

        </section>

        {/* 8 · AGENDA: 45 minutos + 15 de preguntas (10-dic 00:34, WA). Línea de tiempo con 5 hitos y el bloque de preguntas. */}
        <section className="mt-14 lg:mx-auto lg:mt-20 lg:max-w-xl" aria-labelledby="agenda">
          <Titulo id="agenda" pixel={'45 *MINUTOS*'} texto="45 minutos + 15 de preguntas" />
          <p className="mt-2 text-center text-[1.1rem] font-semibold text-[#7EC1E8]">45 minutos + 15 de preguntas</p>
          <ol className="relative mt-6">
            {/* riel punteado de la línea de tiempo */}
            <span
              aria-hidden
              className="absolute bottom-6 left-[78px] top-6 w-[6px]"
              style={{ backgroundImage: 'linear-gradient(#2175A1 0 12px,transparent 12px 18px)', backgroundSize: '6px 18px' }}
            />
            {AGENDA.map((a) => (
              <li key={a.m} className="relative flex items-center gap-3 py-1.5">
                <span className="w-[44px] shrink-0 text-right text-lg font-bold tabular-nums text-[#7EC1E8]">{a.m}&#8242;</span>
                <span className={`relative z-10 flex h-[48px] w-[48px] shrink-0 items-center justify-center ${caja}`}>
                  <Pix n={a.n} e={1} />
                </span>
                <span className="text-[1.05rem] font-semibold leading-tight text-[#F1F5F9]">{a.t}</span>
              </li>
            ))}
            <li className="relative flex items-center gap-3 py-1.5">
              <span className="w-[44px] shrink-0 text-right text-lg font-bold tabular-nums text-[#FF3D8B]">45&#8242;</span>
              <span className={`relative z-10 flex h-[48px] w-[48px] shrink-0 items-center justify-center ${cajaClara}`}>
                <Pix n="ico-pregunta" e={1} />
              </span>
              <span className="text-[1.05rem] font-semibold leading-tight text-[#F1F5F9]">+15 min de preguntas: resuelvo tus dudas en vivo</span>
            </li>
          </ol>
          <p className="mt-2 text-center text-base text-[#96AAC8]">Partimos a las 17:00 (Chile).</p>
        </section>

        {/* 9 · AVISO DEL CURSO 22-dic: una línea, sin precio ni duración. Justo antes del cierre. */}
        <section className={`mt-12 flex items-center gap-3 p-3 lg:mx-auto lg:mt-20 lg:max-w-2xl ${caja}`} aria-label="Aviso del curso del 22 de diciembre">
          <Pix n="ico-curso" e={1.5} className="shrink-0" />
          <p className="text-[1.05rem] leading-snug text-[#F1F5F9]/90">
            Al final te invito a mi programa de 2 semanas. <strong>El taller igual es tuyo.</strong>
          </p>
        </section>

        {/* 10 · CIERRE (10-dic 00:34, WA): «Si llegaste hasta aquí, gracias. Cuéntame qué te parece», caja de comentario grande arriba,
            nombre, correo y botón. Es el mismo registro live-16dic (FormularioInscripcion con conComentario); reemplaza al cierre viejo. */}
        <section id="cierre" className="mt-12 scroll-mt-4 lg:mx-auto lg:mt-16 lg:max-w-xl" aria-labelledby="cierre-titulo">
          <div className="flex justify-center">
            <Pix n="gracias" e={1.5} />
          </div>
          <h2 id="cierre-titulo" className="mt-3 text-center font-serif text-[1.7rem] leading-tight text-[#F1F5F9] [text-wrap:balance]">
            Si llegaste hasta aquí, <span className="text-[#FF3D8B]">gracias</span>.
          </h2>
          <p className="mt-2 text-center text-xl leading-snug text-[#7EC1E8]">Cuéntame qué te parece.</p>
          <div className={`mt-5 px-4 pb-3 pt-3 ${cajaClara}`}>
            <FormularioInscripcion conComentario />
          </div>
          <p className="mt-3 text-center text-base leading-snug text-[#96AAC8]">Miércoles 16-dic · 17:00 (Chile) · por YouTube Live</p>
        </section>

        <p className="mt-12 text-center text-base text-[#96AAC8]">
          <a href="/privacidad" className="underline underline-offset-2 hover:text-[#F1F5F9]">
            Privacidad
          </a>
        </p>
      </div>
    </main>
  );
}
