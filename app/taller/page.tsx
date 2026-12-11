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
 *
 * 5-dic-2026 (pedido de Álvaro por WhatsApp el 4-dic: «poner la foto que usamos hoy, con un mensaje similar pero explicando el
 * taller»): arriba la foto de Álvaro en su escritorio y una bienvenida que agradece; después qué es el taller y los 4 módulos del
 * live del 2-dic, y recién ahí el formulario (sin cambios: lm-taller, src:lm-taller y UTM). El titular anterior quedó anotado junto a BIENVENIDA.
 */

// Titular anterior (hasta el 4-dic), se conserva como referencia: '¿Les escribes a tus potenciales clientes uno por uno, a mano,
// y el seguimiento queda a la suerte?'.
const BIENVENIDA = '¡Hola! Gracias por estar aquí 🙏';
// Descripción anterior (hasta el 5-dic): 'Déjame tu correo y te mando el taller grabado donde muestro cómo armo mi agente de
// prospección, paso a paso y sin programar.'

// 5-dic-2026 (Álvaro vio la vista previa en WhatsApp: «Hay que mejorar esa foto y ese preview»): título, descripción e imagen propios
// para compartir. public/og/taller.jpg (1200×630, foto de Álvaro + «ARMA TU AGENTE»; script: ~/Dev/alvaro-reels/out/portadas/og-web/og.py).
// URL absoluta de la imagen: los crawlers no la resuelven. Antes: título «Taller grabado: cómo armo mi agente de prospección»,
// descripción anterior (arriba) y twitter:card summary, sin imagen (heredaba og-image.jpg del layout).
const OG_TITULO = 'Taller grabado · Arma tu agente de prospección';
const OG_DESCRIPCION =
  'Gracias por estar aquí 🙏 Unos 50 minutos, sin costo: armo mi agente de prospección paso a paso, sin programar. Te lo mando a tu correo.';
const OG_IMAGEN = {
  url: 'https://villelab.com/og/taller.jpg',
  width: 1200,
  height: 630,
  alt: 'Álvaro Villena en su escritorio y el título «Arma tu agente» del taller grabado',
};

export const metadata: Metadata = {
  title: { absolute: OG_TITULO },
  description: OG_DESCRIPCION,
  alternates: { canonical: `${SITE_URL}/taller` },
  openGraph: {
    type: 'website',
    locale: 'es_CL',
    siteName: 'Álvaro Villena IA',
    title: OG_TITULO,
    description: OG_DESCRIPCION,
    url: `${SITE_URL}/taller`,
    images: [OG_IMAGEN],
  },
  twitter: { card: 'summary_large_image', title: OG_TITULO, description: OG_DESCRIPCION, images: [OG_IMAGEN.url] },
};

// Los módulos del live del 2-dic (los mismos del correo del taller en la secuencia «taller» de correos.mjs).
const PARTES = [
  'Qué es un agente de prospección y cómo armar su estructura en 3 preguntas.',
  'Sus reglas, escritas en una hoja, para que sepa qué decir y qué no.',
  'Conectarlo a WhatsApp Web con un número de prueba y mandar el primer mensaje.',
  'Dejarlo andando, siempre con tu permiso antes de enviar.',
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
          <img src="/armatuagente-robot.png" alt="" width={40} height={40} className="h-10 w-10 [image-rendering:pixelated]" />
          <p className="text-lg font-semibold text-white">Álvaro Villena IA</p>
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/fotos/alvaro-escritorio-taller.webp"
          alt="Álvaro Villena en su escritorio"
          width={576}
          height={1024}
          fetchPriority="high"
          className="mt-5 aspect-[4/3] w-full rounded-3xl border border-[#2b4686] object-cover object-[center_22%] sm:aspect-[16/10]"
        />

        <h1 className="mt-5 font-serif text-[2rem] leading-[1.15] text-white [text-wrap:balance] sm:text-[2.6rem]">{BIENVENIDA}</h1>
        <p className="mt-3 text-xl leading-snug text-slate-100">
          Soy Álvaro. Te dejo el <strong className="font-semibold text-white">taller grabado</strong> donde armo mi agente de prospección para
          WhatsApp, paso a paso y sin programar. Es el live donde lo armé de principio a fin, para que lo veas cuando quieras.
        </p>
        <p className="mt-2 text-lg text-[#7dd3fc]">Taller grabado · unos 50 minutos · sin costo</p>
        {/* En el teléfono el formulario queda abajo de los módulos: este botón baja directo a él. */}
        <a
          href="#correo"
          className="mt-5 inline-flex min-h-[56px] w-full items-center justify-center rounded-full bg-[#C2185B] px-6 text-xl font-semibold text-white transition hover:bg-[#A3154D] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
        >
          Quiero el taller
        </a>

        <section className="mt-8" aria-labelledby="que-aprendes">
          <h2 id="que-aprendes" className="font-serif text-2xl text-white">
            Qué vas a aprender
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
          <p className="mt-4 text-lg leading-relaxed text-slate-200">Arma tu agente: él prepara; tú revisas y tú envías.</p>
        </section>

        <div className="mt-8 scroll-mt-4 rounded-3xl border border-[#2b4686] bg-[#0c1738]/95 p-4 sm:p-6" id="correo">
          <h2 className="pb-3 font-serif text-2xl leading-tight text-white">¿A qué correo te lo mando?</h2>
          <FormularioTaller />
        </div>

        <p className="mt-6 text-lg leading-relaxed text-slate-100">
          Soy Álvaro Villena. En 2026 tripliqué las ventas de mi agencia contra 2025. Gracias por darte el tiempo 🙏
        </p>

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
