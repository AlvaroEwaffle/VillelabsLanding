import type { Metadata } from 'next';
import InscripcionTallerPage from '../inscripcion-taller/page';

// /armatuagente (1-dic-2026): destino de armatuagente.cl. Conversación con un Haiku → archivo de texto → curso por correo.
// Flujo y textos aprobados por el usuario en el chat el 1-dic. Fuera de app/(main): sin menú, WhatsApp ni chat.
// 5-dic-2026: la ruta sin ?tema= abre con la bienvenida de Álvaro y 4 botones (textos.ts, PUERTAS); título y descripción al día.
// 5-dic-2026 (Álvaro vio la vista previa en WhatsApp: «Hay que mejorar esa foto y ese preview»): la página no tenía openGraph
// propio y heredaba el de Villelab del layout (título genérico + og-image.jpg recortada). Ahora lleva el suyo con public/og/armatuagente.jpg
// (1200×630, libro + «ARMA TU AGENTE»; script: ~/Dev/alvaro-reels/out/portadas/og-web/og.py). URL absoluta: los crawlers no la resuelven.
// Ojo: armatuagente.cl y armatuagente.cl/taller llegan aquí por 302 de Cloudflare; el paso a /taller es por JS, así que WhatsApp
// muestra ESTA vista previa también para armatuagente.cl/taller.
// 5-dic-2026 21:xx (Álvaro WA 20:56 «Aprobada la página del Landing del Taller» + OK usuario en el chat «Ok deploy taller»):
// armatuagente.cl deja de ser el chat y muestra la inscripción al Taller en vivo del 16-dic (app/inscripcion-taller). El chat (Arma.tsx)
// queda en el repo sin usar; respaldo page.tsx.bak-1205-deploy. ?tema=taller sigue yendo a /taller (taller grabado); el resto, incluido
// ?tema=live, muestra la inscripción.
const TITULO = 'Taller en vivo · Paso 0: arma tu agente · miércoles 16-dic';
const DESCRIPCION =
  'Arma tu agente en vivo: en 45 minutos lo dejas en tu computador, conociendo tu negocio. Miércoles 16-dic, 17:00 (Chile), por YouTube Live, sin costo.';
const OG_IMAGEN = {
  url: 'https://villelab.com/og/armatuagente.jpg',
  width: 1200,
  height: 630,
  alt: 'Arma tu agente: el libro del curso y el título en letras pixel',
};

export const metadata: Metadata = {
  title: { absolute: TITULO },
  description: DESCRIPCION,
  alternates: { canonical: '/armatuagente' },
  openGraph: {
    type: 'website',
    locale: 'es_CL',
    siteName: 'Álvaro Villena IA',
    title: TITULO,
    description: DESCRIPCION,
    url: 'https://villelab.com/armatuagente',
    images: [OG_IMAGEN],
  },
  twitter: { card: 'summary_large_image', title: TITULO, description: DESCRIPCION, images: [OG_IMAGEN.url] },
};

// 3-dic-2026 (Funnel v1.1): armatuagente.cl/taller y armatuagente.cl/live llegan aquí como ?tema=taller|live (regla de Cloudflare)
// y se pasan a /taller (mini landing del taller grabado) o a /live (inscripción al live del 16-dic). Va en línea para que corra
// antes de pintar la conversación. Conserva TODA la query original tal como llegó (utm_*, fbclid, src, qa…) menos `tema`, y el
// #ancla: de eso dependen el canal del registro, las etiquetas utm-*, el píxel de Meta (fbclid) y el modo ?qa. Acepta /Taller,
// /LIVE y /taller/ (tema en minúsculas y sin la barra final). Las demás rutas no cambian.
const A_LANDING = `(function(){try{var q=new URLSearchParams(location.search);var t=(q.get('tema')||'').toLowerCase().replace(/\\/+$/,'');if(t!=='taller')return;var s=location.search.slice(1).split('&').filter(function(p){return p&&p.split('=')[0]!=='tema'}).join('&');location.replace('/'+t+(s?'?'+s:'')+location.hash);}catch(e){}})();`;

export default function ArmaTuAgentePage() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: A_LANDING }} />
      <InscripcionTallerPage />
    </>
  );
}
