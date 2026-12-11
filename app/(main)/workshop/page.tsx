import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CalendarDays, Clock, PlayCircle, Radio } from 'lucide-react';
import { SITE_URL } from '@/lib/productos/seo';
import { fraunces } from '@/lib/productos/fuente';
import { linkTaller16 } from '@/lib/productos/taller';

/*
 * /workshop — índice de los talleres en vivo (10-dic-2026, OK del usuario en el chat, «sí a todo»).
 * Hasta el 10-dic esta ruta redirigía a /lista (public/_redirects, 18-nov-2026), que seguía hablando del taller del 2-dic.
 * Ahora es un índice corto: «Próximo: Taller en vivo 16-dic» con botón a la inscripción en armatuagente.cl/?src=workshop y la
 * grabación del workshop anterior (/workshop/grabacion), que ya estaba publicada. La presentación archivada del 2-dic
 * (public/workshop/02-dic/) no se enlaza desde aquí: es el registro de lo que se mostró.
 * La landing vieja «Workshop gratis por YouTube» queda en components/productos/workshop/WorkshopLanding.tsx, sin ruta.
 * Reglas: tuteo, «sin costo» (nunca «gratis»), sin precios.
 */

const TITULO = 'Taller en vivo · Paso 0: arma tu agente · miércoles 16 de diciembre';
const DESCRIPCION =
  'Próximo taller en vivo con Álvaro Villena: arma tu agente en 45 minutos y déjalo en tu computador, conociendo tu negocio. Miércoles 16 de diciembre, 17:00 (Chile), por YouTube Live, sin costo.';
const OG_IMAGEN = { url: `${SITE_URL}/og/armatuagente.jpg`, width: 1200, height: 630, alt: 'Arma tu agente · Álvaro Villena IA' };

export const metadata: Metadata = {
  title: { absolute: 'Talleres en vivo · Villelab' },
  description: DESCRIPCION,
  alternates: { canonical: `${SITE_URL}/workshop` },
  openGraph: {
    type: 'website',
    locale: 'es_CL',
    siteName: 'Villelab',
    title: TITULO,
    description: DESCRIPCION,
    url: `${SITE_URL}/workshop`,
    images: [OG_IMAGEN],
  },
  twitter: { card: 'summary_large_image', title: TITULO, description: DESCRIPCION, images: [OG_IMAGEN.url] },
};

const DATOS = [
  { icono: CalendarDays, texto: 'Miércoles 16 de diciembre' },
  { icono: Clock, texto: '17:00 (Chile) · 45 minutos + 15 de preguntas' },
  { icono: Radio, texto: 'Por YouTube Live, sin costo' },
];

export default function WorkshopPage() {
  return (
    <div className={fraunces.variable}>
      <main className="relative w-full overflow-x-hidden bg-[#0f172a] text-slate-200" aria-label="Talleres en vivo">
        <section className="mx-auto max-w-3xl px-4 pb-12 pt-32 sm:px-6 md:pt-40">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#5fb2dd]">Talleres en vivo</p>
          <h1 className="mt-4 font-serif text-4xl leading-tight text-white sm:text-5xl">Aprende a armar tu agente de IA, en vivo y conmigo</h1>

          <article
            aria-labelledby="proximo-titulo"
            className="mt-10 rounded-3xl border border-[#FF3D8B]/35 bg-gradient-to-b from-[#FF3D8B]/10 to-white/[0.02] p-5 sm:p-8"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF3D8B]">Próximo</p>
            <h2 id="proximo-titulo" className="mt-2 font-serif text-[1.75rem] leading-tight text-white sm:text-4xl">
              Taller en vivo · Paso 0: arma tu agente
            </h2>
            <p className="mt-3 text-base leading-snug text-slate-300 sm:text-lg">
              En 45 minutos lo dejas en tu computador, conociendo tu negocio. Solo necesitas un computador Mac o Windows y la app de
              Claude o ChatGPT.
            </p>
            <ul className="mt-5 space-y-2.5">
              {DATOS.map(({ icono: Icono, texto }) => (
                <li key={texto} className="flex items-center gap-3 text-base text-white sm:text-[17px]">
                  <Icono className="h-5 w-5 shrink-0 text-[#5fb2dd]" aria-hidden />
                  {texto}
                </li>
              ))}
            </ul>
            <a
              href={linkTaller16('workshop')}
              className="mt-7 inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-full bg-[#FF3D8B] px-6 text-lg font-bold text-white shadow-[0_8px_28px_rgba(255,61,139,0.35)] transition-colors hover:bg-[#ff5c9f] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/70 sm:w-auto"
            >
              Reserva tu lugar sin costo <ArrowRight className="h-5 w-5" aria-hidden />
            </a>
            <p className="mt-2 text-[13px] text-slate-400">La inscripción está en armatuagente.cl</p>
          </article>

          <section aria-labelledby="anteriores-titulo" className="mt-12">
            <h2 id="anteriores-titulo" className="font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
              Mientras tanto
            </h2>
            <Link
              href="/workshop/grabacion"
              className="mt-4 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-colors hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/70 sm:p-5"
            >
              <PlayCircle className="h-9 w-9 shrink-0 text-[#5fb2dd]" aria-hidden />
              <span>
                <span className="block text-lg font-semibold leading-snug text-white">Mira la grabación del workshop anterior</span>
                <span className="mt-0.5 block text-[15px] leading-snug text-slate-300">
                  Que ningún cliente se te quede sin respuesta, a tu ritmo.
                </span>
              </span>
              <ArrowRight className="ml-auto h-5 w-5 shrink-0 text-slate-400" aria-hidden />
            </Link>
          </section>
        </section>
      </main>
    </div>
  );
}
