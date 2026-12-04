import type { Metadata } from 'next';
import DiagnosticContent from './DiagnosticContent';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://villelab.com';

export const metadata: Metadata = {
  title: 'Descubre cómo te podemos ayudar | Diagnóstico',
  description:
    'Responde 3 preguntas y mira al instante qué es lo que más le podría servir a tu negocio.',
  alternates: { canonical: `${siteUrl}/diagnostic` },
  robots: { index: true, follow: true },
};

export default function DiagnosticPage() {
  return <DiagnosticContent />;
}
