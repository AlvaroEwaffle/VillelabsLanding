import type { Metadata } from 'next';
import AgendarContent from './AgendarContent';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://villelab.com';

// 24-nov-2026 (Álvaro: «deberíamos tener esa página embebida, similar a ewaffle.cl/agendar»): el agendador de Capu
// va dentro del sitio. Acepta ?ref=<origen> (popup, diagnostico…) para saber desde dónde llegó la persona.
export const metadata: Metadata = {
  title: 'Agenda una reunión con Álvaro',
  description:
    'Elige el día y la hora que te acomoden para conversar con Álvaro Villena sobre tu negocio y ver si un asistente de IA te sirve.',
  alternates: { canonical: `${siteUrl}/agendar` },
  robots: { index: true, follow: true },
};

export default function AgendarPage() {
  return <AgendarContent />;
}
