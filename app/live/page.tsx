import type { Metadata } from 'next';
import { fraunces } from '@/lib/productos/fuente';
import { SITE_URL } from '@/lib/productos/seo';
import FormularioLive from './FormularioLive';

/*
 * /live — inscripción al live del miércoles 16 de diciembre de 2026, 17:00 hora de Chile, por YouTube Live, sin costo
 * (Funnel v1.1, peldaño «venta en el live»; 3-dic-2026, auditoría del Funnel v1.1, hallazgos sitio-2 y correo-3; OK de
 * Álvaro en el chat: «Yes to all»). Link público: armatuagente.cl/live (la regla de Cloudflare lo manda a
 * /armatuagente?tema=live y esa página lo pasa aquí con toda su query). Mismo estilo y componentes que /taller: fuera de
 * app/(main), sin menú, WhatsApp ni chat; una sola acción. Público 45+: texto ≥ 18 px, botón #C2185B con texto blanco.
 * Reglas: sin «gratis», sin precio ni oferta (no están decididos), sin agenda detallada, sin testimonios.
 */

const TITULO = '¿Les escribes a tus potenciales clientes uno por uno, a mano, y el seguimiento queda a la suerte?';
const TITULO_SEO = 'Live del 16 de diciembre: armo en vivo un agente IA de prospección';
const DESCRIPCION =
  'El miércoles 16 de diciembre, a las 17:00 hora de Chile, armo en vivo un agente IA de prospección, paso a paso y sin programar. Por YouTube Live, sin costo. Inscríbete con tu correo.';

export const metadata: Metadata = {
  title: { absolute: TITULO_SEO },
  description: DESCRIPCION,
  alternates: { canonical: `${SITE_URL}/live` },
  openGraph: {
    type: 'website',
    locale: 'es_CL',
    siteName: 'Álvaro Villena IA',
    title: TITULO_SEO,
    description: DESCRIPCION,
    url: `${SITE_URL}/live`,
  },
  twitter: { card: 'summary', title: TITULO_SEO, description: DESCRIPCION },
};

export default function LivePage() {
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
          El miércoles 16 de diciembre armo <strong className="font-semibold text-white">en vivo</strong> un agente IA de prospección, paso a
          paso y sin programar.
        </p>
        <p className="mt-2 text-lg text-[#7dd3fc] [text-wrap:balance]">Miércoles 16 de diciembre · 17:00 hora de Chile · YouTube Live · sin costo</p>

        <div className="mt-6 rounded-3xl border border-[#2b4686] bg-[#0c1738]/95 p-4 sm:p-6">
          <FormularioLive />
        </div>

        <p className="mt-6 text-lg leading-relaxed text-slate-100">
          Soy Álvaro Villena. En 2026 tripliqué las ventas de mi agencia contra 2025.
        </p>

        <p className="mt-12 text-center text-base text-slate-400">
          Arma tu Agente es un programa de{' '}
          <a href="https://villelab.com/?utm_source=armatuagente&utm_medium=pie&utm_campaign=live" className="underline underline-offset-2 hover:text-white">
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
