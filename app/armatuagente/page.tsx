import type { Metadata } from 'next';
import Arma from './Arma';
import './arma.css';

// /armatuagente (1-dic-2026): destino de armatuagente.cl. Conversación con un Haiku → archivo de texto → curso por correo.
// Flujo y textos aprobados por el usuario en el chat el 1-dic. Fuera de app/(main): sin menú, WhatsApp ni chat.
export const metadata: Metadata = {
  title: { absolute: 'Arma tu asistente en 3 pasos' },
  description: 'Conversas con un asistente de IA y te llevas, en un archivo de texto, la base de tu propio asistente.',
  alternates: { canonical: '/armatuagente' },
};

// 3-dic-2026 (Funnel v1.1): armatuagente.cl/taller y armatuagente.cl/live llegan aquí como ?tema=taller|live (regla de Cloudflare)
// y se pasan a /taller (mini landing del taller grabado) o a /live (inscripción al live del 16-dic). Va en línea para que corra
// antes de pintar la conversación. Conserva TODA la query original tal como llegó (utm_*, fbclid, src, qa…) menos `tema`, y el
// #ancla: de eso dependen el canal del registro, las etiquetas utm-*, el píxel de Meta (fbclid) y el modo ?qa. Acepta /Taller,
// /LIVE y /taller/ (tema en minúsculas y sin la barra final). Las demás rutas no cambian.
const A_LANDING = `(function(){try{var q=new URLSearchParams(location.search);var t=(q.get('tema')||'').toLowerCase().replace(/\\/+$/,'');if(t!=='taller'&&t!=='live')return;var s=location.search.slice(1).split('&').filter(function(p){return p&&p.split('=')[0]!=='tema'}).join('&');location.replace('/'+t+(s?'?'+s:'')+location.hash);}catch(e){}})();`;

export default function ArmaTuAgentePage() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: A_LANDING }} />
      <Arma />
    </>
  );
}
