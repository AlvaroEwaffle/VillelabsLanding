import type { Metadata } from 'next';
import Arma from '../Arma';
import '../arma.css';

// /armatuagente/crear (9-dic-2026): el creador de agentes (conversación → archivo ArmaTuAgente.md) que antes vivía en
// /armatuagente. Desde el 8-dic /armatuagente muestra la inscripción al Taller, así que el ejercicio del deck del 16-dic
// («Entra a … y toca "Crear mi primer agente"») llevaba a la inscripción (Álvaro por WA 9-dic 11:57: «si voy a ese link me
// lleva al taller»). Misma conversación y mismos textos de app/armatuagente (Arma.tsx, conversacion.ts, textos.ts).
const TITULO = 'Crea tu agente · Arma tu agente';
const DESCRIPCION = 'Responde unas preguntas y te llevas tu ArmaTuAgente.md, el esqueleto de tu agente, para usarlo en Claude o ChatGPT.';

export const metadata: Metadata = {
  title: { absolute: TITULO },
  description: DESCRIPCION,
  alternates: { canonical: '/armatuagente/crear' },
  robots: { index: false, follow: true },
  openGraph: {
    type: 'website',
    locale: 'es_CL',
    siteName: 'Álvaro Villena IA',
    title: TITULO,
    description: DESCRIPCION,
    url: 'https://villelab.com/armatuagente/crear',
    images: [{ url: 'https://villelab.com/og/armatuagente.jpg', width: 1200, height: 630, alt: 'Arma tu agente' }],
  },
};

export default function CrearAgentePage() {
  return <Arma />;
}
