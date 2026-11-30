import type { Metadata } from 'next';
import type { LucideIcon } from 'lucide-react';
import { ClipboardList, Hand, MessageSquareText, ShieldCheck } from 'lucide-react';
import { fraunces } from '@/lib/productos/fuente';
import { SITE_URL } from '@/lib/productos/seo';
import FormularioCurso from './FormularioCurso';

/*
 * /curso-por-correo — «5 días para armar tu primer asistente» (BORRADOR 30-nov-2026, rama curso-correo/landing, sin desplegar).
 * Álvaro por WhatsApp (30-nov 08:18): nombre aprobado; «la landing que sea como la de ella con esas secciones, solo que sin
 * número de inscritos aún». Patrón de referencia (no el texto ni el diseño): titular con pregunta + nombre del curso, promesa de
 * pasar de lo básico a algo concreto, «5 lecciones en 5 días» y un solo botón.
 * Desde el 29-nov la única acción de la marca es suscribirse al correo: por eso la página va fuera de app/(main), como /lista,
 * sin menú, sin botón de WhatsApp ni chat, y con un solo formulario (arriba y repetido abajo).
 * Reglas de texto: «asistente», nunca la otra palabra; sin «gratis» («sin costo»/«regalo»); sin cifras de inscritos, testimonios,
 * precios ni fechas. Las lecciones viven en ~/.claude/marca-alvaro/curso-correo/.
 */

const TITULO = '5 días para armar tu primer asistente';
const DESCRIPCION =
  'Curso corto por correo, sin costo, para dueños de pyme: 5 lecciones en 5 días, cada una con una tarea de 15 minutos. Al final tienes escrito tu primer asistente de IA, con tus reglas.';

export const metadata: Metadata = {
  title: { absolute: `${TITULO} · curso por correo` },
  description: DESCRIPCION,
  alternates: { canonical: `${SITE_URL}/curso-por-correo` },
  openGraph: {
    type: 'website',
    locale: 'es_CL',
    siteName: 'Villelab',
    title: `${TITULO} · curso por correo`,
    description: DESCRIPCION,
    url: `${SITE_URL}/curso-por-correo`,
  },
  twitter: { card: 'summary', title: `${TITULO} · curso por correo`, description: DESCRIPCION },
};

const LOGROS: { icono: LucideIcon; titulo: string; texto: string }[] = [
  { icono: ClipboardList, titulo: 'Una tarea elegida', texto: 'La pregunta que más se repite en tu negocio, lista para pasársela a tu asistente.' },
  { icono: MessageSquareText, titulo: 'La hoja de tu asistente', texto: 'Lo que sabe de tu negocio, lo que responde y lo que nunca promete, escrito por ti.' },
  { icono: Hand, titulo: 'Tus reglas de freno', texto: 'Los casos que siempre decides tú: precios, plazos, plata y reclamos.' },
  { icono: ShieldCheck, titulo: 'Una prueba hecha', texto: 'Lo pones a prueba con preguntas reales y con trampas, antes de que lo vea un cliente.' },
];

const LECCIONES: { dia: number; titulo: string; texto: string }[] = [
  { dia: 1, titulo: 'La tarea que más repites', texto: 'Eliges una sola tarea para partir, sacada de tus propios mensajes.' },
  { dia: 2, titulo: 'Lo que sabe y lo que nunca promete', texto: 'Le das tus datos para que no invente precios ni plazos.' },
  { dia: 3, titulo: 'Cuándo te pasa la conversación', texto: 'Escribes las reglas de lo que siempre decides tú.' },
  { dia: 4, titulo: 'Ponlo a prueba', texto: 'Le haces preguntas reales y preguntas trampa, y corriges la hoja.' },
  { dia: 5, titulo: 'Suéltale de a poco', texto: 'Lo usas con tres casos reales y decides qué le sumas después.' },
];

const PREGUNTAS: { p: string; r: React.ReactNode }[] = [
  { p: '¿Cuánto cuesta?', r: 'Nada. Es un regalo: dejas tu correo y te llegan las lecciones.' },
  {
    p: '¿Necesito saber de tecnología?',
    r: 'No. Si sabes copiar y pegar un mensaje, puedes hacerlo. Usas la IA que ya tengas a mano (ChatGPT, Claude o Gemini); la versión sin costo sirve.',
  },
  { p: '¿Cuánto tiempo me toma?', r: 'Unos 15 minutos al día, durante 5 días. Si un día no puedes, la lección te espera en tu correo.' },
  {
    p: '¿El asistente les va a responder solo a mis clientes?',
    r: 'No. En este curso tu asistente prepara las respuestas y tú las revisas y las mandas. Primero se prueba; después decides qué le sueltas.',
  },
  { p: '¿Y si tengo dudas en el camino?', r: 'Responde cualquier correo del curso. Cada lección termina con una pregunta para que me cuentes cómo te fue.' },
  {
    p: '¿Qué hacen con mi correo?',
    r: (
      <>
        Lo uso solo para mandarte el curso y, después, casos y ejemplos. Cada correo trae cómo darte de baja. Más detalle en{' '}
        <a href="/privacidad" className="text-[#5fb2dd] underline underline-offset-2 hover:text-white">
          Privacidad
        </a>
        .
      </>
    ),
  },
];

function Antetitulo({ children }: { children: React.ReactNode }) {
  return <p className="text-base font-medium uppercase tracking-[0.12em] text-[#5fb2dd]">{children}</p>;
}

export default function CursoPorCorreoPage() {
  return (
    <main className={`${fraunces.variable} min-h-[100svh] overflow-x-hidden bg-[#0f172a] text-base text-slate-200`}>
      {/* 1 · Titular con pregunta + nombre del curso, promesa y formulario */}
      <section className="mx-auto max-w-xl px-4 pb-12 pt-5 sm:pt-16" aria-labelledby="titulo-curso">
        <p className="text-base font-semibold text-white">Álvaro Villena IA</p>
        <p className="mt-4 text-xl leading-snug text-slate-200 sm:text-2xl">¿Quieres pasar de probar la IA a tener tu primer asistente, con tus reglas?</p>
        <h1 id="titulo-curso" className="mt-3 font-serif text-[2.25rem] leading-[1.1] text-white sm:text-5xl">
          {TITULO}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-300">
          Curso por correo para dueños de pyme: terminas con tu primer asistente de IA escrito y probado, con tus reglas.
        </p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="El curso en corto">
          {['5 lecciones en 5 días', '15 min al día', 'Sin costo'].map((c) => (
            <li key={c} className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-base text-slate-100">
              {c}
            </li>
          ))}
        </ul>
        <div className="mt-5 rounded-3xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
          <FormularioCurso posicion="arriba" />
        </div>
      </section>

      {/* 2 · Qué vas a lograr en 5 días */}
      <section className="border-y border-white/[0.06] bg-[#13233b]" aria-labelledby="logros">
        <div className="mx-auto max-w-xl px-4 py-12">
          <Antetitulo>Qué vas a lograr</Antetitulo>
          <h2 id="logros" className="mt-2 font-serif text-3xl leading-tight text-white">
            En 5 días, de la idea a un asistente probado
          </h2>
          <ul className="mt-6 space-y-3">
            {LOGROS.map(({ icono: Icono, titulo, texto }) => (
              <li key={titulo} className="flex gap-3 rounded-2xl border border-white/10 bg-[#0f172a]/70 p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#2175a1]/25 text-[#5fb2dd]">
                  <Icono className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="text-lg font-semibold text-white">{titulo}</p>
                  <p className="mt-1 text-base leading-relaxed text-slate-300">{texto}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-base leading-relaxed text-slate-300">
            Una regla en todo el curso: <strong className="text-white">el asistente prepara y tú decides.</strong> Él te deja el borrador listo; tú
            lo revisas y tú lo mandas.
          </p>
        </div>
      </section>

      {/* 3 · Las 5 lecciones */}
      <section className="mx-auto max-w-xl px-4 py-12" aria-labelledby="lecciones">
        <Antetitulo>Las 5 lecciones</Antetitulo>
        <h2 id="lecciones" className="mt-2 font-serif text-3xl leading-tight text-white">
          Una lección al día, con una tarea de 15 minutos
        </h2>
        <ol className="mt-6 space-y-4">
          {LECCIONES.map((l) => (
            <li key={l.dia} className="flex gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2175a1] text-base font-bold text-white" aria-hidden>
                {l.dia}
              </span>
              <div>
                <p className="text-lg font-semibold text-white">
                  <span className="sr-only">Día {l.dia}: </span>
                  {l.titulo}
                </p>
                <p className="mt-0.5 text-base leading-relaxed text-slate-300">{l.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 4 · Quién te escribe */}
      <section className="border-y border-white/[0.06] bg-[#13233b]" aria-labelledby="quien">
        <div className="mx-auto flex max-w-xl flex-col gap-5 px-4 py-12 sm:flex-row sm:items-start">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/fotos/alvaro-portrait.webp"
            alt="Álvaro Villena"
            width={96}
            height={96}
            className="h-24 w-24 shrink-0 rounded-full object-cover ring-2 ring-[#2175a1]/60"
          />
          <div>
            <Antetitulo>Quién te escribe</Antetitulo>
            <h2 id="quien" className="mt-2 font-serif text-3xl leading-tight text-white">
              Soy Álvaro Villena
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Ingeniero industrial de la Universidad de Chile, con más de 8 años liderando equipos de producto, en LATAM Airlines y en startups.
              Hoy dirijo Villelab y dos negocios propios, Ewaffle y Fidelidapp, que usan asistentes de IA todos los días. En este curso te enseño a
              dar el primer paso, con tus reglas y sin programar.
            </p>
          </div>
        </div>
      </section>

      {/* 5 · Preguntas frecuentes */}
      <section className="mx-auto max-w-xl px-4 py-12" aria-labelledby="preguntas">
        <Antetitulo>Preguntas</Antetitulo>
        <h2 id="preguntas" className="mt-2 font-serif text-3xl leading-tight text-white">
          Antes de suscribirte
        </h2>
        <div className="mt-6 divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03]">
          {PREGUNTAS.map((q) => (
            <details key={q.p} className="group">
              <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-left text-base font-medium text-white hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#5fb2dd] [&::-webkit-details-marker]:hidden">
                {q.p}
                <span className="shrink-0 text-xl leading-none text-[#5fb2dd] transition-transform group-open:rotate-45 motion-reduce:transition-none" aria-hidden>
                  +
                </span>
              </summary>
              <div className="px-4 pb-4 text-base leading-relaxed text-slate-300">{q.r}</div>
            </details>
          ))}
        </div>
      </section>

      {/* 6 · Formulario repetido abajo */}
      <section className="mx-auto max-w-xl px-4 pb-14" aria-labelledby="final">
        <div className="rounded-3xl border border-[#FF3D8B]/30 bg-gradient-to-b from-[#FF3D8B]/10 to-transparent px-4 py-7 sm:px-6">
          <h2 id="final" className="font-serif text-3xl leading-tight text-white">
            Empieza hoy con la bienvenida
          </h2>
          <p className="mt-2 text-base leading-relaxed text-slate-300">5 lecciones en 5 días, directo a tu correo. Sin costo.</p>
          <div className="mt-5">
            <FormularioCurso posicion="abajo" />
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[0.06] px-4 py-6 text-center text-base text-slate-400">
        Villelab ·{' '}
        <a href="/privacidad" className="underline underline-offset-2 hover:text-white">
          Privacidad
        </a>
      </footer>
    </main>
  );
}
