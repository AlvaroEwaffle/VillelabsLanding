import Link from 'next/link';
import type { Metadata } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://villelab.com';

export const metadata: Metadata = {
  title: 'Política de Privacidad',
  description:
    'Política de privacidad de Villelabs. Cómo tratamos tus datos (nombre, email, teléfono) en el diagnóstico digital y servicios.',
  alternates: { canonical: `${siteUrl}/privacidad` },
  robots: { index: true, follow: true },
};

export default function PrivacidadPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white px-4 py-16 md:py-24" id="main">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl md:text-3xl font-light mb-8">Política de Privacidad</h1>
        <p className="text-white/70 font-light leading-relaxed mb-6">
          En Villelabs respetamos tu privacidad. Los datos que nos proporcionas (nombre, email, teléfono, negocio) se usan únicamente para contactarte en relación con el diagnóstico digital y los servicios solicitados, y, si te anotas en la lista del taller, para lo que explicamos más abajo. No compartimos tu información con terceros para fines de marketing.
        </p>
        <p className="text-white/70 font-light leading-relaxed mb-8">
          Si tienes preguntas sobre el tratamiento de tus datos, puedes escribirnos.
        </p>
        {/* 23-nov-2026: lista del taller en vivo (formulario de /lista y formularios de Instagram o Facebook → /lista/listo). */}
        <h2 id="lista-taller" className="text-xl font-light mb-4 scroll-mt-24">Lista del taller en vivo</h2>
        <p className="text-white/70 font-light leading-relaxed mb-4">
          Si dejas tu nombre y tu correo en la lista del taller, ya sea en este sitio o en un formulario de Instagram o Facebook, los
          guardamos para avisarte cuando abran las inscripciones y para enviarte contenido relacionado con el taller. Si respondes las tres preguntas que aparecen después (qué negocio tienes, qué tarea te quita más tiempo y qué te ha
          frenado), también guardamos tus respuestas junto a tu nombre y correo para preparar el taller.
        </p>
        <p className="text-white/70 font-light leading-relaxed mb-4">
          Si te anotas en un formulario de Instagram o Facebook, tus datos los recibe primero Meta, la empresa dueña de esas redes, y
          nosotros los pasamos a Fidelidapp, nuestra plataforma de mensajería y correo. No los vendemos ni los entregamos a terceros
          para otros fines.
        </p>
        <p className="text-white/70 font-light leading-relaxed mb-8">
          Si quieres que borremos tus datos, responde cualquiera de nuestros correos o escríbenos por mensaje directo en Instagram a @alvarovillena.ia, y pídelo.
        </p>
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center text-accent hover:text-accent/80 font-medium text-sm transition-colors"
        >
          ← Volver al inicio
        </Link>
      </div>
    </main>
  );
}
