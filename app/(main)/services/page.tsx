import type { Metadata } from 'next';
import ServicesContent from './ServicesContent';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://villelab.com';

export const metadata: Metadata = {
  title: 'Servicios | Agentes como servicio y CTO fraccional',
  description:
    'Tres formas de trabajar con Villelab: reunión de descubrimiento gratis, Agentes como servicio (implementación desde USD $480 y mantenimiento desde USD $120 al mes) y CTO fraccional.',
  alternates: { canonical: `${siteUrl}/services` },
  openGraph: {
    title: 'Servicios | Villelab',
    description: 'Reunión gratis → implementación desde USD $480 → mantenimiento desde USD $120 al mes. También CTO fraccional.',
    url: `${siteUrl}/services`,
  },
};

export default function ServicesPage() {
  return <ServicesContent />;
}
