import type { Metadata } from 'next';
import { fraunces } from '@/lib/productos/fuente';
import { SITE_URL } from '@/lib/productos/seo';
import Landing from './Landing';
import './empresas.css';

/*
 * /arma-tu-agente/empresas — Taller Enterprise «Arma tu agente» para CTO y líderes técnicos. BORRADOR LOCAL, sin desplegar (el
 * deploy necesita el OK de Álvaro). Pedido del usuario en el chat el 9-dic-2026; definición del programa en
 * ~/.claude/marca-alvaro/planes/funnel-2.0-programa-arma-tu-agente.md §8 y §8.1 (un día de 8 h, intensivo y por áreas; trabajo
 * previo, sesión y un mes de seguimiento por Meet; se sale con un agente orquestador; incluye guías y materiales).
 * Capta hacia la guía interactiva del método (lead magnet, producto «enterprise-guia»). SIN PRECIO: lo decide Álvaro por canal.
 * Diseño: el de /inscripcion-taller y /arma-tu-agente/diagnostico (paleta exacta del Paso 0, pixel art de public/taller16/, letras
 * pixel), una escena por sección a 100svh con flechita, banners de resultados reales entre secciones. Primero celular (360 px).
 * Textos y variantes por rubro: variantes.ts. Fuera de app/(main): sin menú, WhatsApp ni chat.
 */

// Entrada animada sutil: se activa antes del primer pintado salvo con ?qa / ?sinanim o movimiento reducido.
const SCRIPT_ANIM = `(function(){try{var q=location.search;
if(/[?&](qa|sinanim)(=|&|$)/.test(q))return;
if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
document.documentElement.classList.add('emp-anim');}catch(e){}})();`;

const TITULO = 'Taller Enterprise · Arma tu agente con todo tu equipo, en un día';
const DESCRIPCION =
  'Un día intensivo por áreas para CTO y líderes: trabajo previo, 8 horas con tu equipo y un mes de seguimiento. Sales con un agente orquestador funcionando.';
const OG_IMAGEN = {
  url: 'https://villelab.com/og/armatuagente.jpg',
  width: 1200,
  height: 630,
  alt: 'Arma tu agente · Álvaro Villena IA',
};

export const metadata: Metadata = {
  title: { absolute: TITULO },
  description: DESCRIPCION,
  alternates: { canonical: `${SITE_URL}/arma-tu-agente/empresas` },
  // Borrador: fuera del índice de buscadores hasta que Álvaro lo apruebe.
  robots: { index: false, follow: false },
  openGraph: {
    type: 'website',
    locale: 'es_CL',
    siteName: 'Álvaro Villena IA',
    title: TITULO,
    description: DESCRIPCION,
    url: `${SITE_URL}/arma-tu-agente/empresas`,
    images: [OG_IMAGEN],
  },
  twitter: { card: 'summary_large_image', title: TITULO, description: DESCRIPCION, images: [OG_IMAGEN.url] },
};

export default function EmpresasPage() {
  return (
    <main className={`${fraunces.variable} emp-pagina relative min-h-[100svh] overflow-x-hidden bg-[#070B18] text-lg text-[#F1F5F9]`}>
      <script dangerouslySetInnerHTML={{ __html: SCRIPT_ANIM }} />
      <Landing />
    </main>
  );
}
