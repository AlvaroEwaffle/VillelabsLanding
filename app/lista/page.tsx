import type { Metadata } from 'next';
import { Fraunces } from 'next/font/google';
import { SITE_URL } from '@/lib/productos/seo';
import { Bot, Clock, Laptop, Lightbulb, Map as Mapa, MessageSquareText, MonitorSmartphone } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import AnimarLista from './AnimarLista';
import { CSS_ANIMAR } from './animar';
import MedirLista from './MedirLista';
import ChibiGrande from './ChibiGrande';
import BotonTaller16 from './BotonTaller16';
import { SCRIPT_SORTEO } from './sorteo';

// /lista?src=<origen> — puerta medida al taller en vivo (nació el 18-nov-2026 para el grupo de WhatsApp del taller del 2-dic).
// 10-dic-2026 (OK del usuario en el chat, «sí a todo»): el taller del 2-dic ya pasó. La página invita al Taller en vivo
// «Paso 0: arma tu agente» del miércoles 16-dic-2026, 17:00 de Chile, 45 min, por YouTube Live, sin costo, y lleva a su
// inscripción en armatuagente.cl (?src=lista y ?src=lista-fin). Sin formulario propio, sin precio, sin «gratis» y sin
// testimonios (mismas reglas que la página de inscripción, app/inscripcion-taller). Textos tomados de esa página.
// Se mantiene la medición de siempre (MedirLista: carga, scroll y tiempo; medirToque en los dos botones) y el sorteo en línea
// solo para que la versión medida siga igual. La versión anterior (grupo, preventa y modo apertura) queda en
// page.tsx.bak-1210-taller16 y en el historial de git; sus componentes siguen en la carpeta, sin uso.

const TITULO = 'Taller en vivo · Paso 0: arma tu agente · miércoles 16 de diciembre';
const DESCRIPCION =
  'Arma tu agente en vivo: en 45 minutos lo dejas en tu computador, conociendo tu negocio. Miércoles 16 de diciembre, 17:00 (Chile), por YouTube Live, sin costo.';
const OG_IMAGEN = { url: `${SITE_URL}/og/armatuagente.jpg`, width: 1200, height: 630, alt: 'Arma tu agente · Álvaro Villena IA' };

export const metadata: Metadata = {
  title: { absolute: 'Taller en vivo · Villelab' },
  description: DESCRIPCION,
  robots: { index: false, follow: false },
  openGraph: {
    type: 'website',
    locale: 'es_CL',
    siteName: 'Villelab',
    title: TITULO,
    description: DESCRIPCION,
    url: `${SITE_URL}/lista`,
    images: [OG_IMAGEN],
  },
  twitter: { card: 'summary_large_image', title: TITULO, description: DESCRIPCION, images: [OG_IMAGEN.url] },
};

const fraunces = Fraunces({ variable: '--font-fraunces', subsets: ['latin'], weight: ['400', '600'] });

type Item = { icono: LucideIcon; texto: string };

const DATOS = ['Mié 16 dic', '17:00 Chile', '45 minutos', 'YouTube Live', 'Sin costo'];

// «Lo que logras» de app/inscripcion-taller.
const SALES_CON: Item[] = [
  { icono: Laptop, texto: 'Tu agente funcionando en tu computador' },
  { icono: Bot, texto: 'Un agente que ya conoce tu negocio' },
  { icono: Mapa, texto: 'Tu plan para que trabaje solo' },
];

// «Qué necesitas» de app/inscripcion-taller.
const NECESITAS: Item[] = [
  { icono: MonitorSmartphone, texto: 'Computador Mac o Windows' },
  { icono: MessageSquareText, texto: 'App de Claude o ChatGPT' },
  { icono: Lightbulb, texto: 'Mente abierta a nuevas tecnologías' },
];

function Lista({ titulo, antetitulo, items }: { titulo: string; antetitulo: string; items: Item[] }) {
  return (
    <div>
      <p data-aparece="" className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5fb2dd] md:text-sm">
        {antetitulo}
      </p>
      <h2 data-aparece="" className="mt-1 font-serif text-[1.65rem] leading-tight text-white md:text-[2rem]">
        {titulo}
      </h2>
      <ul className="mt-6 space-y-3">
        {items.map(({ icono: Icono, texto }, i) => (
          <li key={texto} data-aparece={i} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2175a1]/25 text-[#5fb2dd]">
              <Icono className="h-5 w-5" aria-hidden />
            </span>
            <span className="text-[17px] font-semibold leading-snug text-white">{texto}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ListaPage() {
  return (
    <main className={`${fraunces.variable} min-h-[100svh] bg-[#0f172a] text-slate-200`}>
      <script dangerouslySetInnerHTML={{ __html: SCRIPT_SORTEO }} />
      <style dangerouslySetInnerHTML={{ __html: CSS_ANIMAR }} />
      <MedirLista />

      {/* Primera pantalla: el botón tiene que quedar dentro de 360×640. Desde lg, dos columnas con el chibi grande a la derecha. */}
      <section className="mx-auto max-w-sm px-4 pb-10 pt-5 text-center lg:max-w-6xl lg:pb-14 lg:pt-16">
        <div className="lg:grid lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-7 lg:text-left">
            <img
              src="/chat/chibi-feliz.webp"
              alt=""
              width={56}
              height={56}
              className="lista-saludo mx-auto h-14 w-14 rounded-full bg-[#162a44] ring-2 ring-[#2175a1]/60 lg:hidden"
            />
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#5fb2dd] lg:mt-0 lg:text-sm">
              Taller en vivo · <span className="text-[#FF3D8B]">Paso 0: arma tu agente</span>
            </p>
            <ul className="mt-2 flex flex-wrap justify-center gap-1.5 text-[13px] font-medium text-white lg:justify-start lg:text-[15px]" aria-label="Cuándo, cuánto dura y dónde">
              {DATOS.map((d) => (
                <li key={d} className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1">
                  {d}
                </li>
              ))}
            </ul>
            <h1 className="mt-4 font-serif text-[2.1rem] leading-[1.1] text-white lg:text-6xl lg:leading-[1.05]">Arma tu agente en vivo</h1>
            <p className="mt-3 text-base leading-snug text-slate-300 lg:text-lg">
              En 45 minutos lo dejas en tu computador, conociendo tu negocio. Miércoles 16 de diciembre a las 17:00 (Chile).
            </p>
            <BotonTaller16 boton={1} className="mt-5 lg:max-w-md" />
          </div>
          <ChibiGrande className="lg:col-span-5 lg:max-w-[340px] [&_img]:w-[268px]" />
        </div>
      </section>

      <section className="border-y border-white/[0.06] bg-[#13233b]">
        <div className="mx-auto grid max-w-sm gap-12 px-4 py-12 md:max-w-4xl md:grid-cols-2 md:gap-8 md:py-16">
          <Lista antetitulo="Lo que logras" titulo="Sales del taller con esto" items={SALES_CON} />
          <Lista antetitulo="Qué necesitas" titulo="Llega con esto listo" items={NECESITAS} />
        </div>
      </section>

      <section className="mx-auto max-w-sm px-4 py-12 text-center md:max-w-md">
        <div className="flex items-center justify-center gap-2 text-[#5fb2dd]">
          <Clock className="h-5 w-5" aria-hidden />
          <p className="text-xs font-semibold uppercase tracking-[0.16em]">45 minutos + 15 de preguntas</p>
        </div>
        <p data-aparece="" className="mt-3 font-serif text-[1.5rem] leading-snug text-white">
          Nos vemos el miércoles 16 de diciembre a las 17:00 (Chile).
        </p>
        <BotonTaller16 boton={2} className="mt-6" />
        <p className="mt-8 text-sm">
          <a href="/privacidad" className="inline-flex min-h-[44px] items-center text-slate-400 underline underline-offset-4 hover:text-slate-200">
            Privacidad
          </a>
        </p>
      </section>

      <AnimarLista />
    </main>
  );
}
