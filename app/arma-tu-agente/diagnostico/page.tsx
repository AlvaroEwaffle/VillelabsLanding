import type { Metadata } from 'next';
import { fraunces } from '@/lib/productos/fuente';
import { SITE_URL } from '@/lib/productos/seo';
import Diagnostico from './Diagnostico';

/*
 * /arma-tu-agente/diagnostico — diagnóstico de «Arma tu agente». BORRADOR LOCAL, sin desplegar (el deploy necesita el OK de Álvaro).
 * Pedido de Álvaro por WhatsApp (8-dic-2026, 10:52): «un tipo assessment… alinearlo a nuestros procesos canónicos, así le decimos
 * "te conviene partir con esto"… en el nuevo brand style… alineado a los procesos canónicos y al funnel 2.0».
 * No reemplaza a /diagnostic (app/(main)/diagnostic) hasta que Álvaro lo apruebe.
 * Fuentes: ~/.claude/marca-alvaro/planes/funnel-2.0-programa-arma-tu-agente.md (módulo 0 Tecnología + 4 áreas, sección 7: primero en
 * persona y después como quiz) y planes/sesion-arma-tu-agente-90min.md (checklist de 19 ítems y matriz dolor × frecuencia × facilidad).
 * Diseño: el de la landing del Taller (app/inscripcion-taller): paleta exacta del Paso 0, pixel art de public/taller16/, letras pixel,
 * poco texto, primero celular (390 px) y ~1160 px en escritorio. Fuera de app/(main): sin menú, WhatsApp ni chat.
 */

const TITULO = 'Diagnóstico · Arma tu agente: ¿por dónde partes?';
const DESCRIPCION = 'Responde 14 preguntas en 3 minutos y te digo por dónde le conviene partir a tu agente: Marketing, Ventas, Operaciones o Finanzas.';
const OG_IMAGEN = {
  url: 'https://villelab.com/og/armatuagente.jpg',
  width: 1200,
  height: 630,
  alt: 'Arma tu agente · Álvaro Villena IA',
};

export const metadata: Metadata = {
  title: { absolute: TITULO },
  description: DESCRIPCION,
  alternates: { canonical: `${SITE_URL}/arma-tu-agente/diagnostico` },
  // Ruta de revisión: fuera del índice de buscadores hasta que Álvaro la apruebe.
  robots: { index: false, follow: false },
  openGraph: {
    type: 'website',
    locale: 'es_CL',
    siteName: 'Álvaro Villena IA',
    title: TITULO,
    description: DESCRIPCION,
    url: `${SITE_URL}/arma-tu-agente/diagnostico`,
    images: [OG_IMAGEN],
  },
  twitter: { card: 'summary_large_image', title: TITULO, description: DESCRIPCION, images: [OG_IMAGEN.url] },
};

export default function DiagnosticoArmaPage() {
  return (
    <div className={fraunces.variable}>
      <Diagnostico />
    </div>
  );
}
