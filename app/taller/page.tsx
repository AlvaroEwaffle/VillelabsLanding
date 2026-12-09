import type { Metadata } from 'next';
import { fraunces } from '@/lib/productos/fuente';
import { SITE_URL } from '@/lib/productos/seo';
import FormularioTaller from './FormularioTaller';

/*
 * /taller — mini landing «deja tu correo y te mando el taller» (Funnel v1.1, brazo B de la prueba del lead magnet, 3-dic-2026;
 * deploy aprobado por Álvaro en el chat: «Sí a todo»). Link público: armatuagente.cl/taller (la regla de Cloudflare lo manda a
 * /armatuagente?tema=taller y esa página lo pasa aquí). Mensaje único: problema del one-liner 2 → promesa → correo → una autoridad.
 * Fuera de app/(main), como /curso-por-correo: sin menú, WhatsApp ni chat; una sola acción. Público 45+: texto ≥ 18 px, botón
 * #C2185B con texto blanco (contraste 5,9:1). Reglas: sin «gratis», sin precios ni fechas, sin testimonios, sin logos de IA.
 */

const TITULO = '¿Les escribes a tus potenciales clientes uno por uno, a mano, y el seguimiento queda a la suerte?';
const DESCRIPCION =
  'Déjame tu correo y te mando el taller grabado donde muestro cómo armo mi agente de prospección, paso a paso y sin programar.';

export const metadata: Metadata = {
  title: { absolute: 'Taller grabado: cómo armo mi agente de prospección' },
  description: DESCRIPCION,
  alternates: { canonical: `${SITE_URL}/taller` },
  openGraph: {
    type: 'website',
    locale: 'es_CL',
    siteName: 'Álvaro Villena IA',
    title: 'Taller grabado: cómo armo mi agente de prospección',
    description: DESCRIPCION,
    url: `${SITE_URL}/taller`,
  },
  twitter: { card: 'summary', title: 'Taller grabado: cómo armo mi agente de prospección', description: DESCRIPCION },
};

const PARTES = [
  'Qué es un agente de prospección y cómo escribir sus reglas en una hoja.',
  'La estructura de tu agente, armada en 3 preguntas.',
  'WhatsApp Web, un número de prueba y el primer mensaje.',
  'Cómo dejarlo andando, siempre con tu permiso antes de enviar.',
];

export default function TallerPage() {
  return (
    <main
      className={`${fraunces.variable} relative min-h-[100svh] overflow-x-hidden bg-[#0f172a] text-lg text-slate-200`}
      style={{
        backgroundImage:
          'radial-gradient(60% 40% at 70% 0%, rgba(28,58,134,.55) 0, transparent 70%), radial-gradient(40% 30% at 0% 100%, rgba(74,18,56,.55) 0, transparent 70%)',
      }}
    >
      <div className="mx-auto w-full max-w-xl px-4 pb-14 pt-6 sm:pt-12">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/armatuagente-robot.png" alt="" width={48} height={48} className="h-12 w-12 [image-rendering:pixelated]" />
          <p className="text-lg font-semibold text-white">Álvaro Villena IA</p>
        </div>

        <h1 className="mt-4 font-serif text-[1.9rem] leading-[1.15] text-white [text-wrap:balance] sm:text-[2.6rem]">{TITULO}</h1>
        <p className="mt-4 text-xl leading-snug text-slate-100">
          Déjame tu correo y te mando el <strong className="font-semibold text-white">taller grabado</strong> donde muestro cómo armo mi agente de
          prospección, paso a paso y sin programar.
        </p>
        <p className="mt-2 text-lg text-[#7dd3fc]">Taller grabado · 50 minutos · sin costo</p>

        <div className="mt-6 rounded-3xl border border-[#2b4686] bg-[#0c1738]/95 p-4 sm:p-6">
          <FormularioTaller />
        </div>

        <p className="mt-6 text-lg leading-relaxed text-slate-100">
          Soy Álvaro Villena. En 2026 tripliqué las ventas de mi agencia contra 2025.
        </p>

        <section className="mt-10" aria-labelledby="que-veras">
          <h2 id="que-veras" className="font-serif text-2xl text-white">
            Qué vas a ver
          </h2>
          <ol className="mt-4 space-y-3">
            {PARTES.map((p, i) => (
              <li key={p} className="flex gap-3 rounded-2xl border border-[#2b4686] bg-[#13224e]/60 p-4 text-lg leading-snug text-slate-100">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#C2185B] font-semibold text-white" aria-hidden>
                  {i + 1}
                </span>
                <span>{p}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-lg leading-relaxed text-slate-200">Tu agente prepara; tú revisas y tú envías.</p>
        </section>

        <p className="mt-12 text-center text-base text-slate-400">
          Arma tu Agente es un programa de{' '}
          <a href="https://villelab.com/?utm_source=armatuagente&utm_medium=pie&utm_campaign=taller" className="underline underline-offset-2 hover:text-white">
            Villelab
          </a>
          {' · '}
          <a href="/privacidad" className="underline underline-offset-2 hover:text-white">
            Privacidad
          </a>
        </p>
      </div>
    </main>
  );
}
