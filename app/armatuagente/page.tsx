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

// 3-dic-2026 (Funnel v1.1): armatuagente.cl/taller llega aquí como ?tema=taller (regla de Cloudflare) y se pasa a /taller, la mini
// landing del taller grabado. Va en línea para que corra antes de pintar la conversación. Las demás rutas no cambian.
const A_TALLER = `(function(){try{var q=new URLSearchParams(location.search);if(q.get('tema')!=='taller')return;q.delete('tema');location.replace('/taller'+(q.toString()?'?'+q.toString():''));}catch(e){}})();`;

export default function ArmaTuAgentePage() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: A_TALLER }} />
      <Arma />
    </>
  );
}
