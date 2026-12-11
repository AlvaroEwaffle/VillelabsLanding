import type { Metadata } from 'next';
import { Fraunces } from 'next/font/google';
import { ArrowRight, Bot, CalendarDays, Instagram, Laptop, Radio } from 'lucide-react';
import { SITE_URL } from '@/lib/productos/seo';
import { linkTaller16 } from '@/lib/productos/taller';
import MedirListo from './MedirListo';

// /lista/listo?src=<origen> (23-nov-2026, sí de Álvaro en el chat): página de «ya estás en la lista» para quien dejó su correo
// en el formulario de Instagram (anuncio de Meta). Sin formulario, sin chat ni menú (vive fuera de app/(main), como /lista).
// Los hechos del taller salen de /lista (app/lista/page.tsx): Mié 2 dic · 17:00 Chile · 90 minutos · en vivo · armas tu asistente
// con las respuestas de tu negocio. Sin precio, sin «gratis», sin fecha de apertura de inscripciones y sin promesas de WhatsApp.
// 10-dic-2026 (OK del usuario en el chat): el taller del 2-dic ya pasó. «Qué viene» habla del Taller en vivo del mié 16-dic
// (YouTube Live, sin costo, 45 min) y el bloque del grupo de WhatsApp se cambia por el botón a armatuagente.cl/?src=lista-listo.

export const metadata: Metadata = {
  title: { absolute: 'Ya estás en la lista · Villelab' },
  description: 'El próximo taller en vivo es el miércoles 16 de diciembre a las 17:00 (Chile), sin costo. Reserva tu lugar en armatuagente.cl.',
  robots: { index: false, follow: false },
  alternates: { canonical: `${SITE_URL}/lista/listo` },
};

const fraunces = Fraunces({ variable: '--font-fraunces', subsets: ['latin'], weight: ['400', '600'] });

const BLOG = '/blog/cinco-niveles-ia-en-tu-negocio';
const INSTAGRAM = 'https://www.instagram.com/alvarovillena.ia/';

// 10-dic-2026: hechos del taller del 16-dic, tal cual la página de inscripción (app/inscripcion-taller).
const QUE_VIENE = [
  { icono: CalendarDays, texto: 'Miércoles 16 de diciembre, a las 17:00 (Chile).' },
  { icono: Radio, texto: 'En vivo por YouTube Live: 45 minutos + 15 de preguntas, sin costo.' },
  { icono: Bot, texto: 'Ahí armas tu agente: lo dejas en tu computador, conociendo tu negocio.' },
  { icono: Laptop, texto: 'Vas a necesitar un computador Mac o Windows y la app de Claude o ChatGPT.' },
];

export default function ListoPage() {
  return (
    <main className={`${fraunces.variable} min-h-[100svh] bg-[#0f172a] text-slate-200`}>
      <MedirListo />

      <section className="mx-auto max-w-sm px-4 pb-8 pt-8 text-center">
        <img
          src="/chat/chibi-feliz.webp"
          alt=""
          width={56}
          height={56}
          className="mx-auto h-14 w-14 rounded-full bg-[#162a44] ring-2 ring-[#2175a1]/60"
        />
        <h1 className="mt-4 font-serif text-[2rem] leading-[1.12] text-white">Listo, ya estás en la lista.</h1>
        <p className="mt-3 text-[17px] leading-snug text-slate-300">
          El próximo taller en vivo es el miércoles 16 de diciembre. Reserva tu lugar, es sin costo.
        </p>
      </section>

      <section className="border-y border-white/[0.06] bg-[#13233b]">
        <div className="mx-auto max-w-sm px-4 py-10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5fb2dd]">Qué viene</p>
          <h2 className="mt-2 font-serif text-[1.5rem] leading-tight text-white">El taller en vivo</h2>
          <ul className="mt-5 space-y-3">
            {QUE_VIENE.map(({ icono: Icono, texto }) => (
              <li key={texto} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-[#0f172a]/70 p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2175a1]/25 text-[#5fb2dd]">
                  <Icono className="h-5 w-5" aria-hidden />
                </span>
                <span className="pt-1.5 text-[17px] leading-snug text-white">{texto}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 10-dic-2026: antes, el grupo de avisos del taller del 2-dic (GrupoListo); ahora, la inscripción al del 16-dic. */}
      <section className="mx-auto max-w-sm px-4 pt-10">
        <a
          href={linkTaller16('lista-listo')}
          className="inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-full bg-[#FF3D8B] px-6 text-[18px] font-bold text-white transition-colors hover:bg-[#ff5c9f] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/70"
        >
          Reserva tu lugar sin costo
          <ArrowRight className="h-5 w-5" aria-hidden />
        </a>
        <p className="mt-2 text-center text-[13px] text-slate-400">La inscripción está en armatuagente.cl</p>
      </section>

      <section className="mx-auto max-w-sm px-4 py-10">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5fb2dd]">Mientras tanto</p>
        <h2 className="mt-2 font-serif text-[1.5rem] leading-tight text-white">Para ir preparándote</h2>
        <a
          href={BLOG}
          className="mt-5 block rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-colors hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/70"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">Artículo · 5 minutos</span>
          <span className="mt-1 block text-lg font-semibold leading-snug text-white">
            ¿En qué nivel usas la IA: básico, intermedio o avanzado?
          </span>
          <span className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 text-base font-semibold text-[#5fb2dd]">
            Leer el artículo <ArrowRight className="h-4 w-4" aria-hidden />
          </span>
        </a>
        <a
          href={INSTAGRAM}
          className="mt-4 inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-full bg-[#FF3D8B] px-6 text-[18px] font-bold text-white transition-colors hover:bg-[#ff5c9f] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/70"
        >
          <Instagram className="h-5 w-5" aria-hidden />
          Ver mis videos
        </a>
      </section>

      <section className="mx-auto max-w-sm px-4 pb-10">
        <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
          <img
            src="/fotos/alvaro-portrait.webp"
            alt="Álvaro Villena"
            width={64}
            height={64}
            loading="lazy"
            decoding="async"
            className="h-16 w-16 shrink-0 rounded-full object-cover object-[center_30%] ring-2 ring-[#2175a1]/60"
          />
          <p className="text-[15px] leading-snug text-slate-300">
            Soy Álvaro Villena, consultor de productos tecnológicos. Llevo 10 años en proyectos de tecnología y hoy enseño a dueños de
            negocio a armar su asistente de IA.
          </p>
        </div>
        <p className="mt-8 text-center text-sm">
          <a href="/privacidad" className="inline-flex min-h-[44px] items-center text-slate-400 underline underline-offset-4 hover:text-slate-200">
            Privacidad
          </a>
        </p>
      </section>
    </main>
  );
}
