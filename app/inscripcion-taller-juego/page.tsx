import type { Metadata } from 'next';
import { fraunces } from '@/lib/productos/fuente';
import { SITE_URL } from '@/lib/productos/seo';
import GuiaTaller from './GuiaTaller';
import IntroJuego from '../inscripcion-taller/IntroJuego';
import RepartoTaller from '../inscripcion-taller/RepartoTaller';
import { SCRIPT_MARCA_TALLER_B } from '@/lib/productos/exp-taller';
import '../inscripcion-taller/taller.css';
import './juego.css';

/*
 * /inscripcion-taller-juego — versión PARALELA, estilo guía interactiva gamificada, de /inscripcion-taller (Taller en vivo «Arma tu
 * agente», miércoles 16-dic-2026, 17:00 de Chile, 45 min + 15 de preguntas, por YouTube Live, sin costo).
 * Pedido de Álvaro por WhatsApp, 10-dic-2026 00:34: «Haz una versión paralela estilo guía interactiva gamificada para que esta
 * landing se sienta así» (las guías de ~/.claude/marca-alvaro/curso/guia-prospeccion y guia-enterprise).
 * BORRADOR LOCAL, sin desplegar ni comitear (el deploy necesita el OK de Álvaro).
 *
 * - Mismo contenido que la landing, en el orden nuevo que pidió Álvaro (hero → qué te soluciona → quién te acompaña → es / no es
 *   para ti → antes y después → lo que logras → qué necesitas → 45 min + 15 de preguntas → cierre con comentario, nombre, correo y
 *   «Me lanzo a armar mi agente»), sin la sección de los 3 niveles. Una pantalla por sección, con un micro-reto que suma XP y
 *   nunca bloquea ni penaliza. «Saltar e inscribirme» siempre arriba.
 * - Mismo registro que la landing (producto live-16dic) con el detalle `variante: juego` para comparar cuál convierte más
 *   (FormularioJuego.tsx). Cada pantalla vista deja un «paso» en el hilo de Slack de la visita, para ver dónde se cae la gente.
 * - Reusa de /inscripcion-taller (sin tocarlos): PixelTexto, SaludoPerfil, el mapa de sprites PIXEL y public/taller16/.
 * - Cada pantalla cabe en 100svh desde 360×660 sin scroll. Paleta exacta: ~/.claude/marca-alvaro/GUIA-COLOR-MARCA.md, rosa solo en
 *   el botón principal y en una palabra por título.
 * - README y capturas: ~/Dev/alvaro-reels/out/trabajos/landing-taller-juego/.
 */

const TITULO_SEO = 'Arma tu agente · Taller en vivo del miércoles 16-dic (versión juego)';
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
  alternates: { canonical: `${SITE_URL}/inscripcion-taller-juego` },
  // Variante de prueba: fuera del índice de buscadores.
  robots: { index: false, follow: false },
  openGraph: {
    type: 'website',
    locale: 'es_CL',
    siteName: 'Álvaro Villena IA',
    title: TITULO_SEO,
    description: DESCRIPCION,
    url: `${SITE_URL}/inscripcion-taller-juego`,
    images: [OG_IMAGEN],
  },
  twitter: { card: 'summary_large_image', title: TITULO_SEO, description: DESCRIPCION, images: [OG_IMAGEN.url] },
};

// Intro «loading» igual a la landing normal (10-dic 08:49, WA de Álvaro: «solo falta poner el LOADING»). Mismo script y misma marca de sesión.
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

export default function InscripcionTallerJuegoPage() {
  return (
    <main className={`${fraunces.variable} gj-raiz bg-[#070B18] text-[#F1F5F9]`}>
      {/* EXP-TALLER (10-dic-2026): esta página es la variante B del A/B con /armatuagente; marca la visita (lib/productos/exp-taller.ts). */}
      <script dangerouslySetInnerHTML={{ __html: SCRIPT_MARCA_TALLER_B }} />
      <RepartoTaller pagina="B" />
      <script dangerouslySetInnerHTML={{ __html: SCRIPT_INTRO }} />
      <IntroJuego />
      <GuiaTaller />
    </main>
  );
}
