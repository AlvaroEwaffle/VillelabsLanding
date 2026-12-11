'use client';

// Diagnóstico «Arma tu agente» (borrador 8-dic-2026, sin desplegar). Portada → 14 preguntas (una por pantalla) → resultado.
// Preguntas y puntajes: preguntas.ts. Piezas pixel: pixel.tsx. Registro del correo: lib/productos/leads.ts → registrarLead con el
// producto «diagnostico-arma» (el mismo camino que /diagnostic, /live y /inscripcion-taller: contacto en Fidelidapp, cuenta «Alvaro
// Villena», aviso a Slack y Lead del píxel de Meta). Con ?qa, src=qa…, utm_source=qa… o navegador automatizado NO registra.
// «Regalar primero»: el resultado sale completo sin pedir nada; nombre y correo son opcionales y van después.
// Resultado v2 (Álvaro, chat 8-dic 21:48): la tarjeta de la base dice su conclusión, «Tu paso siguiente» es una recomendación de 5 a 8
// puntos sacada de sus respuestas (preguntas.ts → recomendaciones), el ÚNICO botón destacado es «Quiero un diagnóstico personalizado»
// (nombre, correo y web o Instagram; mismo registrarLead, con la etiqueta producto:diagnostico-personalizado y el sitio en el aviso de
// Slack) y el Taller del 16-dic queda abajo como invitación secundaria.
// ?r=<14 dígitos: el 1º es el tipo de negocio (0–5), el resto el índice de la opción (0–3)> abre directo el resultado de esas respuestas (sirve para el correo con el resultado y para QA).

import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, ArrowRight, ChevronDown, RotateCcw } from 'lucide-react';
import { registrarLead } from '@/lib/productos/leads';
import { correoValido } from '@/lib/productos/esqueleto/parcial';
import { origenVisita } from '@/lib/productos/origen';
import PixelTexto from '../../inscripcion-taller/PixelTexto';
import {
  AREAS,
  BLOQUES,
  PREGUNTAS,
  PRIMERA_SKILL,
  QUE_LOGRAS,
  SEMAFORO,
  SKILLS,
  TITULO_BASE,
  analisis,
  calcular,
  porcentajes,
  recomendaciones,
  type Area,
  type Bloque,
} from './preguntas';
import { BarraSkill, Check, Franja, Pix, SemaforoPixel, caja, cajaClara, claseBoton } from './pixel';

/** Paso siguiente: el Taller en vivo (módulo 0). Fecha fijada por Álvaro (landing aprobada el 5-dic). Cambiar después del 16-dic. */
const TALLER = {
  url: 'https://armatuagente.cl/?utm_source=diagnostico-arma&utm_medium=resultado',
  cuando: 'Miércoles 16-dic · 17:00 (Chile)',
};

/** Reunión directa con Álvaro (su calendario; ewaffle.cl/agendar envuelve este mismo, pero es marca Ewaffle). Álvaro, 8-dic 12:53. */
const REUNION = 'https://capu.villelab.com/schedule/reunion-descubrimiento-con-alvaro?ref=diagnostico-arma';

/** Banner de arriba = aviso del Taller (Álvaro, 8-dic): todo clickeable, frases que corren de derecha a izquierda. */
const BANNER = {
  url: 'https://armatuagente.cl?src=diagnostico-arma',
  mensajes: [
    'Taller en vivo · miércoles 16-dic, 17:00 (Chile) · Regístrate aquí →',
    'Arma tu agente en vivo, en 45 minutos · sin costo →',
    'Paso 0: arma tu agente · miércoles 16-dic →',
  ],
};
/** Alto fijo del banner (una línea, marquesina); el primer pantallazo resta este alto: calc(100svh − ALTO_BANNER). */
const ALTO_BANNER = '2.75rem';

const ORDEN_BLOQUES: Bloque[] = ['negocio', 'tecnologia', ...AREAS];
const TOTAL = PREGUNTAS.length;
const ABREV: Record<Area, string> = {
  marketing: 'mk',
  ventas: 've',
  operacion: 'op',
  finanzas: 'fi',
};

type Paso = 'portada' | number | 'resultado';

function empujar(evento: Record<string, unknown>) {
  try {
    const w = window as Window & { dataLayer?: unknown[] };
    (w.dataLayer = w.dataLayer ?? []).push(evento);
  } catch {
    /* sin dataLayer */
  }
}

/* ------------------------------------------------------------------ */

export default function Diagnostico() {
  const [paso, setPaso] = useState<Paso>('portada');
  const [respuestas, setRespuestas] = useState<(number | null)[]>(() => Array(TOTAL).fill(null));
  // Texto del «Otro (escríbelo)» del tipo de negocio.
  const [otro, setOtro] = useState('');
  const titulo = useRef<HTMLHeadingElement>(null);
  const avanzando = useRef(false);

  // ?r=… abre el resultado directo.
  useEffect(() => {
    try {
      const r = new URLSearchParams(window.location.search).get('r') ?? '';
      if (new RegExp(`^[0-5][0-3]{${TOTAL - 1}}$`).test(r)) {
        setRespuestas([...r].map(Number));
        setPaso('resultado');
      }
    } catch {
      /* sin query */
    }
  }, []);

  // Al cambiar de pantalla: arriba y el foco en el título (lectores de pantalla y teclado).
  useEffect(() => {
    try {
      window.scrollTo({ top: 0 });
    } catch {
      /* sin scroll */
    }
    if (paso !== 'portada') titulo.current?.focus({ preventScroll: true });
  }, [paso]);

  const resultado = useMemo(() => calcular(respuestas), [respuestas]);

  const empezar = () => {
    setRespuestas(Array(TOTAL).fill(null));
    setPaso(0);
    empujar({ event: 'diagnostico_arma_inicio' });
  };

  const responder = (i: number, opcion: number) => {
    if (avanzando.current) return;
    avanzando.current = true;
    const nuevas = [...respuestas];
    nuevas[i] = opcion;
    setRespuestas(nuevas);
    window.setTimeout(() => {
      avanzando.current = false;
      if (i < TOTAL - 1) setPaso(i + 1);
      else {
        setPaso('resultado');
        const r = calcular(nuevas);
        empujar({
          event: 'diagnostico_arma_resultado',
          empieza: r.empieza,
          semaforo: r.semaforo,
          preparacion: r.preparacion,
        });
      }
    }, 260);
  };

  const atras = () => {
    if (typeof paso === 'number') setPaso(paso === 0 ? 'portada' : paso - 1);
    else if (paso === 'resultado') setPaso(TOTAL - 1);
  };

  return (
    <main className="relative min-h-[100svh] overflow-x-hidden bg-[#070B18] text-lg text-[#F1F5F9]">
      <style>{`
        @keyframes diag-entra { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
        .diag-entra { animation: diag-entra .32s ease-out both; }
        @keyframes diag-seg { from { opacity: 0; transform: scaleY(.3); } to { opacity: 1; transform: none; } }
        .diag-seg { animation: diag-seg .22s steps(3) both; }
        @media (prefers-reduced-motion: reduce) { .diag-entra, .diag-seg { animation: none; } }
      `}</style>

      <BannerTaller />

      <div className="mx-auto w-full max-w-xl px-4 pb-12 lg:max-w-[1160px] lg:px-8">
        {paso === 'portada' && <Portada onEmpezar={empezar} />}
        {typeof paso === 'number' && (
          <PantallaPregunta
            key={paso}
            i={paso}
            elegida={respuestas[paso]}
            respuestas={respuestas}
            onResponder={(o) => responder(paso, o)}
            otro={otro}
            onOtro={setOtro}
            onAtras={atras}
            titulo={titulo}
          />
        )}
        {paso === 'resultado' && (
          <PantallaResultado respuestas={respuestas} resultado={resultado} titulo={titulo} onAtras={atras} onRepetir={empezar} otro={otro} />
        )}

        <p className="mt-14 text-center text-base text-[#96AAC8]">
          <a href="/privacidad" className="inline-flex min-h-[44px] items-center px-3 underline underline-offset-2 hover:text-[#F1F5F9]">
            Privacidad
          </a>
        </p>
      </div>
    </main>
  );
}

/* ------------------------------------------------------------------ */
/*  Banner del Taller (todas las pantallas)                            */
/* ------------------------------------------------------------------ */

function BannerTaller() {
  // Álvaro, 8-dic 13:35: las frases corren de derecha a izquierda (marquesina), no con fundido.
  // La pista lleva dos copias iguales y se desplaza −50 %: así el giro no tiene corte. Cada copia repite las frases dos veces
  // (≈2760 px) para que la pista mida más del doble de una pantalla de 1920 y no quede hueco a la derecha (QA visual, 8-dic).
  // Con «reducir movimiento» no se mueve: queda el primer mensaje centrado.
  const frases = BANNER.mensajes.join('   ★   ');
  const copia = `${frases}   ★   ${frases}   ★   `;
  return (
    <a
      href={BANNER.url}
      onClick={() => empujar({ event: 'diagnostico_arma_banner_taller' })}
      data-track-location="diagnostico_arma_banner_taller"
      className="block overflow-hidden bg-[#7EC1E8] text-[#070B18] hover:bg-[#9BD0EE] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#070B18]"
      style={{ height: ALTO_BANNER }}
    >
      <style>{`
        @keyframes diag-marquesina { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .diag-marquesina { animation: diag-marquesina 64s linear infinite; }
        a:hover .diag-marquesina { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .diag-marquesina { animation: none; } .diag-pista-movil { display: none; } .diag-pista-fija { display: flex !important; } }
      `}</style>
      <span className="sr-only">Taller en vivo Paso 0: arma tu agente, miércoles 16 de diciembre a las 17:00 (Chile). Regístrate.</span>
      <span aria-hidden className="diag-pista-movil flex h-full items-center">
        <span className="diag-marquesina flex shrink-0 whitespace-pre text-base font-bold">
          <span className="px-6">{copia}</span>
          <span className="px-6">{copia}</span>
        </span>
      </span>
      <span aria-hidden className="diag-pista-fija hidden h-full items-center justify-center px-3 text-center text-base font-bold">
        {BANNER.mensajes[0]}
      </span>
    </a>
  );
}

/* ------------------------------------------------------------------ */
/*  Portada                                                            */
/* ------------------------------------------------------------------ */

function Portada({ onEmpezar }: { onEmpezar: () => void }) {
  // Regla de QA (Álvaro, 8-dic): al abrir, todo hasta el botón «Empezar» cabe en el 100 % del alto de la pantalla,
  // con una flechita abajo que avisa que hay más contenido. Por eso el héroe se achica con el alto (svh) y no con el ancho.
  return (
    <section className="diag-entra lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:items-center lg:gap-14">
      <div
        className="flex flex-col justify-center py-3 text-center lg:col-span-2 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:items-center lg:gap-14 lg:py-6 lg:text-left"
        style={{ minHeight: `calc(100svh - ${ALTO_BANNER})` }}
      >
        <div className="text-center">
          {/* Álvaro, 8-dic: un solo título (antes eran dos preguntas redundantes). */}
          <h1>
            <span className="sr-only">¿Quieres un agente de IA y no sabes por dónde partir? Diagnóstico de Arma tu agente</span>
            {/* Álvaro, 8-dic 12:53: el título y el héroe usan el mismo ancho que las tarjetas y el botón. */}
            <PixelTexto texto={'¿QUIERES UN AGENTE\nDE IA Y NO SABES\nPOR DÓNDE *PARTIR*?'} bloque={4} className="mx-auto w-full" />
          </h1>
          <p className="mx-auto mt-2 max-w-[24rem] text-[1.1rem] leading-snug text-[#F1F5F9]/90 [text-wrap:balance]">
            Responde 14 preguntas y te digo por dónde le conviene partir a tu agente.
          </p>
          <div className="mt-2 flex justify-center">
            {/* Héroe animado (GIF pixel, 236×156 escalado sin suavizar). Con «reducir movimiento», la imagen quieta. */}
            <picture className="block w-full">
              <source srcSet="/taller16/hero.png" media="(prefers-reduced-motion: reduce)" />
              <img
                src="/taller16/hero-animado.gif"
                alt="El avatar pixel de Álvaro con su robot asistente"
                width={236}
                height={156}
                className="mx-auto h-auto max-h-[calc(100svh-400px-min(29vw,160px))] w-full object-contain lg:max-h-[calc(100svh-330px)]"
                style={{ imageRendering: 'pixelated' }}
              />
            </picture>
          </div>
        </div>

        <div className="mt-3 lg:mt-0">
          <ul className="grid grid-cols-3 gap-2 text-center">
            {[
              { n: 'ico-pregunta' as const, t: '14 preguntas' },
              { n: 'ico-reloj' as const, t: '3 minutos' },
              { n: 'ico-mapa' as const, t: 'Tu ruta al final' },
            ].map((x) => (
              <li key={x.n} className={`flex flex-col items-center px-1 pb-2 pt-2 ${caja}`}>
                <Pix n={x.n} e={1.25} />
                <span className="mt-1 text-base font-semibold leading-tight">{x.t}</span>
              </li>
            ))}
          </ul>
          <button type="button" onClick={onEmpezar} className={`mt-4 ${claseBoton}`}>
            Empezar
            <ArrowRight className="h-6 w-6" aria-hidden />
          </button>
          <p className="mt-2 text-center text-base text-[#96AAC8]">Sin registro: ves tu resultado al tiro.</p>
          <a
            href="#un-agente"
            aria-label="Ver más: 1 agente, 5 áreas"
            className="mx-auto -mb-2.5 -mt-0.5 flex w-fit animate-bounce justify-center p-2.5 text-[#7EC1E8] motion-reduce:animate-none"
          >
            <ChevronDown className="h-6 w-6" aria-hidden />
          </a>
        </div>
      </div>

      {/* UN agente que cubre 5 áreas (Álvaro, 8-dic). Tabla quién-qué-cuándo (12:52): el «quién» es tu agente y se vende el
          RESULTADO (grande, en blanco), no la acción (chica). Celular: tarjetas apiladas. Escritorio: tabla de 3 columnas. */}
      <div id="un-agente" className={`mb-8 mt-2 scroll-mt-16 px-4 pb-5 pt-5 lg:col-span-2 lg:mx-auto lg:w-full lg:max-w-5xl lg:px-8 ${caja}`}>
        <h2 className="flex justify-center">
          <span className="sr-only">Un agente para 5 áreas de tu negocio</span>
          <PixelTexto texto={'1 AGENTE PARA 5 *ÁREAS*'} bloque={3} max={330} />
        </h2>
        <p className="mx-auto mt-3 max-w-md text-center text-base leading-snug text-[#F1F5F9]/90 [text-wrap:balance]">
          No son 5 agentes: es uno solo, el tuyo, que va aprendiendo un área de tu negocio a la vez.
        </p>

        {/* Celular y tablet: una tarjeta por área. */}
        <ul className="mt-4 space-y-3 lg:hidden">
          {SKILLS.map((b, k) => {
            const q = QUE_LOGRAS[b];
            return (
              <li key={b} className={`px-3 pb-3 pt-2 ${k === 0 ? 'border-2 border-[#5FB2DD]' : 'border-2 border-[#1E2C48]'}`}>
                <p className="flex items-center gap-2 text-base font-bold text-[#7EC1E8]">
                  <span className="flex w-[40px] shrink-0 justify-center">
                    <Pix n={BLOQUES[b].icono} e={1} />
                  </span>
                  {BLOQUES[b].nombre}
                  {k === 0 && <span className="font-normal"> · la base</span>}
                </p>
                <p className="mt-1 text-base font-semibold uppercase tracking-wide text-[#96AAC8]">Tú logras</p>
                <p className="text-[1.2rem] font-bold leading-snug text-[#F1F5F9]">{q.logras}</p>
                <p className="mt-1 text-base leading-snug text-[#96AAC8]">
                  <span className="font-semibold text-[#F1F5F9]/80">Tu agente</span> {q.agente.charAt(0).toLowerCase() + q.agente.slice(1)} ·{' '}
                  <span className="text-[#7EC1E8]">{q.cuando.toLowerCase()}</span>
                </p>
              </li>
            );
          })}
        </ul>

        {/* Escritorio: tabla Área | Tu agente… | Tú logras… */}
        <table className="mt-5 hidden w-full border-collapse text-left lg:table">
          <thead>
            <tr className="text-base text-[#96AAC8]">
              <th scope="col" className="w-[210px] px-3 pb-2 font-semibold">
                Área
              </th>
              <th scope="col" className="w-[38%] px-3 pb-2 font-semibold">
                Tu agente…
              </th>
              <th scope="col" className="px-3 pb-2 font-semibold">
                Tú logras…
              </th>
            </tr>
          </thead>
          <tbody>
            {SKILLS.map((b, k) => {
              const q = QUE_LOGRAS[b];
              return (
                <tr key={b} className={`border-2 ${k === 0 ? 'border-[#5FB2DD]' : 'border-[#1E2C48]'}`}>
                  <th scope="row" className="px-3 py-3 align-middle">
                    <span className="flex items-center gap-3">
                      <span className="flex w-[44px] shrink-0 justify-center">
                        <Pix n={BLOQUES[b].icono} e={1} />
                      </span>
                      <span className="leading-tight">
                        <span className="block text-[1.05rem] font-bold">{BLOQUES[b].nombre}</span>
                        {k === 0 && <span className="block text-base font-normal text-[#7EC1E8]">la base</span>}
                      </span>
                    </span>
                  </th>
                  <td className="px-3 py-3 align-middle text-base leading-snug text-[#96AAC8]">
                    {q.agente}
                    <span className="mt-0.5 block font-semibold text-[#7EC1E8]">{q.cuando}</span>
                  </td>
                  <td className="px-3 py-3 align-middle text-[1.2rem] font-bold leading-snug text-[#F1F5F9]">{q.logras}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="mt-4 text-center text-base leading-snug text-[#96AAC8] [text-wrap:balance]">
          Tu agente parte por Tecnología. Al final te digo qué área le conviene aprender después.
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Una pregunta por pantalla                                          */
/* ------------------------------------------------------------------ */

function Avance({ hechas }: { hechas: number }) {
  return (
    <div
      className="flex gap-[3px]"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={TOTAL}
      aria-valuenow={hechas}
      aria-label="Avance del diagnóstico"
    >
      {PREGUNTAS.map((p, k) => (
        <span
          key={k}
          className={`h-[10px] flex-1 ${k > 0 && PREGUNTAS[k - 1].bloque !== p.bloque ? 'ml-[5px]' : ''}`}
          style={{
            background: k < hechas ? '#5FB2DD' : k === hechas ? '#FF3D8B' : '#1E2C48',
          }}
        />
      ))}
    </div>
  );
}

function PantallaPregunta({
  i,
  elegida,
  respuestas,
  onResponder,
  onAtras,
  titulo,
  otro,
  onOtro,
}: {
  i: number;
  elegida: number | null;
  respuestas: (number | null)[];
  onResponder: (opcion: number) => void;
  otro: string;
  onOtro: (texto: string) => void;
  onAtras: () => void;
  titulo: React.RefObject<HTMLHeadingElement | null>;
}) {
  const p = PREGUNTAS[i];
  const bloque = BLOQUES[p.bloque];
  const bloqueActual = ORDEN_BLOQUES.indexOf(p.bloque);
  // Opción «escribir»: primero se abre el campo; se avanza con «Seguir».
  const [escribiendo, setEscribiendo] = useState<number | null>(null);
  // Red de seguridad (QA visual, 8-dic): si la última opción queda bajo el borde de la pantalla, aparece la flechita de «hay más».
  const lista = useRef<HTMLUListElement>(null);
  const [hayMas, setHayMas] = useState(false);
  useEffect(() => {
    const medir = () => {
      const ultima = lista.current?.lastElementChild;
      setHayMas(Boolean(ultima && ultima.getBoundingClientRect().bottom > window.innerHeight + 1));
    };
    medir();
    const t = window.setTimeout(medir, 400); // después de la animación de entrada
    window.addEventListener('resize', medir);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('resize', medir);
    };
  }, [escribiendo]);

  return (
    <section className="pt-3 lg:pt-4" aria-labelledby="pregunta">
      {/* Atrás + número + avance */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onAtras}
          className="-ml-2 inline-flex min-h-[44px] items-center gap-1 px-2 text-base font-semibold text-[#7EC1E8] hover:text-[#F1F5F9]"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden />
          Atrás
        </button>
        <span className="text-base font-bold tabular-nums text-[#96AAC8]">
          {i + 1} de {TOTAL}
        </span>
      </div>
      <div className="mt-2">
        <Avance hechas={i} />
      </div>

      <div className="lg:mt-4 lg:grid lg:grid-cols-[280px_minmax(0,1fr)] lg:items-start lg:gap-12">
        {/* Escritorio: el mapa de los 5 bloques con el actual marcado. Celular: solo el bloque actual. */}
        <aside aria-label="Área de esta pregunta">
          <div className="mt-4 flex items-center gap-3 lg:hidden">
            <Pix n={bloque.icono} e={1} />
            <p className="leading-tight">
              <span className="block text-base font-bold text-[#F1F5F9]">{bloque.nombre}</span>
              <span className="block text-base text-[#96AAC8]">{bloque.bajada}</span>
            </p>
          </div>
          <ol className="hidden space-y-3 lg:block">
            {ORDEN_BLOQUES.map((b, k) => {
              const actual = k === bloqueActual;
              const hecho = k < bloqueActual;
              return (
                <li key={b} className={`flex items-center gap-3 px-3 py-2 ${actual ? cajaClara : hecho ? caja : 'border-2 border-transparent'}`}>
                  <span className="flex w-[40px] shrink-0 justify-center">
                    <Pix n={BLOQUES[b].icono} e={1} className={!actual && !hecho ? 'opacity-50' : ''} />
                  </span>
                  <span className="min-w-0 flex-1 leading-tight">
                    <span className={`block text-base font-bold ${actual ? 'text-[#F1F5F9]' : 'text-[#96AAC8]'}`}>{BLOQUES[b].nombre}</span>
                    {actual && <span className="block text-base text-[#7EC1E8]">{BLOQUES[b].bajada}</span>}
                  </span>
                  {hecho && <Check size={18} />}
                </li>
              );
            })}
          </ol>
        </aside>

        <div key={i} className={`diag-entra mt-3 px-4 pb-4 pt-4 lg:mt-0 lg:px-8 lg:pb-5 lg:pt-5 ${caja}`}>
          {/* En pantallas bajas (≤700 px de alto) se esconde el ícono grande para que quepan todas las opciones (QA visual, 8-dic). */}
          <div className="flex justify-center [@media(max-height:700px)]:hidden">
            <Pix n={p.icono} e={2} className="h-auto max-h-[9svh] w-auto" />
          </div>
          <h2
            id="pregunta"
            ref={titulo}
            tabIndex={-1}
            className="mt-2 text-center text-[1.4rem] font-bold leading-tight outline-none [text-wrap:balance] lg:text-[1.6rem] [@media(max-height:700px)]:mt-0 [@media(min-height:900px)]:text-[1.55rem] [@media(min-height:900px)]:lg:text-[1.9rem]"
          >
            {p.texto}
          </h2>
          {p.ayuda && <p className="mt-2 text-center text-[1.05rem] leading-snug text-[#96AAC8]">{p.ayuda}</p>}

          <ul ref={lista} className="mt-3 space-y-2 [@media(min-height:900px)]:mt-5 [@media(min-height:900px)]:space-y-3">
            {p.opciones.map((o, k) => {
              const sel = elegida === k || escribiendo === k;
              return (
                <li key={o.t} id={k === p.opciones.length - 1 ? 'pregunta-ultima' : undefined}>
                  <button
                    type="button"
                    onClick={() => (o.escribir ? setEscribiendo(k) : onResponder(k))}
                    aria-pressed={sel}
                    className={`flex min-h-[50px] w-full cursor-pointer items-center gap-3 border-2 px-3 py-2 text-left text-[1.05rem] font-semibold leading-snug transition [@media(min-height:900px)]:min-h-[64px] [@media(min-height:900px)]:py-3 [@media(min-height:900px)]:text-[1.15rem] [@media(max-height:700px)]:min-h-[46px] [@media(max-height:700px)]:py-1.5 [@media(max-height:700px)]:text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7EC1E8] ${
                      sel
                        ? 'border-[#FF3D8B] bg-[#1E2C48] shadow-[4px_4px_0_#2175A1]'
                        : 'border-[#1E2C48] bg-[#070B18] shadow-[4px_4px_0_#1E2C48] hover:border-[#5FB2DD]'
                    }`}
                  >
                    <span
                      aria-hidden
                      className={`flex h-[30px] w-[30px] shrink-0 items-center justify-center text-base font-bold ${
                        sel ? 'bg-[#FF3D8B] text-[#070B18]' : 'bg-[#1E2C48] text-[#7EC1E8]'
                      }`}
                    >
                      {k + 1}
                    </span>
                    <span>{o.t}</span>
                  </button>
                  {o.escribir && escribiendo === k && (
                    <form
                      className="mt-2 flex gap-2"
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (otro.trim()) onResponder(k);
                      }}
                    >
                      <input
                        autoFocus
                        value={otro}
                        onChange={(e) => onOtro(e.target.value.slice(0, 60))}
                        placeholder="Ej.: transporte, inmobiliaria…"
                        aria-label="Tu tipo de negocio"
                        className="min-h-[52px] min-w-0 flex-1 border-2 border-[#5FB2DD] bg-[#070B18] px-3 text-[1.1rem] text-[#F1F5F9] placeholder:text-[#96AAC8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7EC1E8]"
                      />
                      <button
                        type="submit"
                        disabled={!otro.trim()}
                        className="min-h-[52px] bg-[#FF3D8B] px-4 font-bold text-[#070B18] disabled:opacity-50"
                      >
                        Seguir
                      </button>
                    </form>
                  )}
                </li>
              );
            })}
          </ul>
          {respuestas.slice(i + 1).some((r) => r !== null) && (
            <p className="mt-4 text-center text-base text-[#96AAC8]">Puedes cambiar tu respuesta.</p>
          )}
        </div>
      </div>
      {hayMas && <FlechitaAbajo destino="pregunta-ultima" etiqueta="Ver las demás opciones" />}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Resultado                                                          */
/* ------------------------------------------------------------------ */

/** Nombre corto del tipo de negocio que eligió (para la ficha): «Servicios profesionales», o lo que escribió en «Otro». */
function tipoNegocio(respuestas: (number | null)[], otro: string): string {
  const r = respuestas[0];
  if (r === null || r === undefined) return '';
  const o = PREGUNTAS[0].opciones[r];
  if (!o) return '';
  if (o.escribir) return otro.trim().slice(0, 40);
  return o.t.split(' (')[0];
}

/** Flechita fija abajo en el primer pantallazo (se va al hacer scroll): avisa que hay más resultado. */
function FlechitaAbajo({ destino, etiqueta = 'Ver el resto de tu resultado' }: { destino: string; etiqueta?: string }) {
  // Va en un portal al <body>: dentro de la sección animada (transform) el «fixed» quedaría pegado a la sección y no a la pantalla.
  const [visible, setVisible] = useState(true);
  const [montada, setMontada] = useState(false);
  useEffect(() => {
    const f = () => setVisible(window.scrollY < 40);
    setMontada(true);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  if (!montada) return null;
  // QA visual 8-dic: centrada tapaba «Lo que veo» en 390 px. En celular va chica y pegada al borde derecho, en el margen que deja
  // la columna de texto (el área táctil sigue siendo de 44 px); en escritorio, en la esquina.
  return createPortal(
    <a
      href={`#${destino}`}
      aria-label={etiqueta}
      className={`fixed bottom-2 right-0 z-10 flex h-11 w-11 items-center justify-end pr-1 transition-opacity lg:bottom-4 lg:right-6 lg:justify-center lg:pr-0 ${
        visible ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <span className="flex h-7 w-7 animate-bounce items-center justify-center rounded-full border-2 border-[#5FB2DD] bg-[#111A2E] text-[#7EC1E8] shadow-[0_4px_16px_rgba(0,0,0,.5)] motion-reduce:animate-none lg:h-11 lg:w-11">
        <ChevronDown className="h-5 w-5 lg:h-6 lg:w-6" aria-hidden />
      </span>
    </a>,
    document.body,
  );
}

/** 1 · Ficha de personaje (Álvaro, 8-dic 12:51): avatar + nombre y 5 skills en %, como la hoja de stats de un juego pixel. */
function FichaPersonaje({
  resultado,
  negocio,
  titulo,
}: {
  resultado: ReturnType<typeof calcular>;
  negocio: string;
  titulo: React.RefObject<HTMLHeadingElement | null>;
}) {
  const pct = porcentajes(resultado);
  return (
    <div className={`px-4 pb-3 pt-3 lg:px-6 lg:pb-5 lg:pt-5 ${cajaClara}`}>
      <div className="flex items-center gap-4">
        <span className="flex h-[80px] w-[72px] shrink-0 items-end justify-center border-2 border-[#1E2C48] bg-[#070B18]">
          <Pix n="ico-robot" e={1.5} className="mb-1" />
        </span>
        <h1 id="resultado" ref={titulo} tabIndex={-1} className="min-w-0 outline-none">
          <span className="block text-base font-bold uppercase tracking-[.12em] text-[#7EC1E8]">Tu ficha</span>
          <span className="block text-[1.5rem] font-bold leading-tight">Tu negocio</span>
          {negocio && <span className="block text-[1.05rem] font-semibold leading-tight text-[#FF3D8B] [overflow-wrap:anywhere]">{negocio}</span>}
        </h1>
      </div>

      <ul className="mt-3 space-y-2.5">
        {SKILLS.map((b) => {
          const primero = b === resultado.empieza;
          return (
            <li key={b} className="flex items-center gap-3">
              <span className="flex w-[40px] shrink-0 justify-center">
                <Pix n={BLOQUES[b].icono} e={1} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="flex min-w-0 flex-wrap items-center gap-x-2 leading-tight">
                    <span className={`text-[1.08rem] font-bold ${primero ? 'text-[#FF3D8B]' : ''}`}>{BLOQUES[b].nombre}</span>
                    {primero && (
                      <span className="bg-[#FF3D8B] px-1.5 py-[1px] text-[0.9rem] font-bold uppercase tracking-wide text-[#070B18]">
                        Entrenar primero
                      </span>
                    )}
                    {b === 'tecnologia' && <span className="text-base text-[#7EC1E8]">la base</span>}
                  </span>
                  <span className={`shrink-0 text-[1.08rem] font-bold tabular-nums ${primero ? 'text-[#FF3D8B]' : 'text-[#F1F5F9]'}`}>
                    {pct[b]}&nbsp;%
                  </span>
                </span>
                <span className="mt-1 block">
                  <BarraSkill pct={pct[b]} destacada={primero} />
                </span>
                <span className="sr-only">{`: ${pct[b]} % resuelto${primero ? ', entrenar primero' : ''}.`}</span>
              </span>
            </li>
          );
        })}
      </ul>
      <p className="mt-2 text-right text-base text-[#96AAC8]">Más alto = más resuelto</p>
    </div>
  );
}

function PantallaResultado({
  respuestas,
  resultado,
  titulo,
  onAtras,
  onRepetir,
  otro,
}: {
  respuestas: (number | null)[];
  resultado: ReturnType<typeof calcular>;
  titulo: React.RefObject<HTMLHeadingElement | null>;
  onAtras: () => void;
  onRepetir: () => void;
  otro: string;
}) {
  const { empieza, semaforo, preparacion, checklist, orden } = resultado;
  const area = BLOQUES[empieza];
  const skill = PRIMERA_SKILL[empieza];
  const sem = SEMAFORO[semaforo];
  const faltan = checklist.filter((c) => !c.ok).length;
  const lectura = analisis(resultado, respuestas);
  const tituloBase = TITULO_BASE[semaforo];
  const recs = recomendaciones(resultado, respuestas);

  return (
    <section className="diag-entra pt-2 lg:pt-6" aria-labelledby="resultado">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onAtras}
          className="-ml-2 inline-flex min-h-[44px] items-center gap-1 px-2 text-base font-semibold text-[#7EC1E8] hover:text-[#F1F5F9]"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden />
          Atrás
        </button>
        <span className="text-base font-bold text-[#96AAC8]">Tu resultado</span>
      </div>

      <div className="mt-1 grid gap-5 lg:mt-3 lg:grid-cols-2 lg:items-start lg:gap-8">
        {/* 1 · Ficha de personaje */}
        <FichaPersonaje resultado={resultado} negocio={tipoNegocio(respuestas, otro)} titulo={titulo} />

        <div className="grid gap-5 lg:gap-6">
          {/* 2 · Breve análisis (plantillas por semáforo y por área, solo con sus respuestas) */}
          <div className={`px-4 py-4 lg:px-6 lg:py-5 ${caja}`}>
            <h2 className="text-base font-bold text-[#7EC1E8]">Lo que veo</h2>
            <p className="mt-1 text-[1.12rem] leading-snug">
              {lectura.map((f, k) => (
                <span key={k} className={k === 1 ? 'font-bold' : ''}>
                  {k > 0 ? ' ' : ''}
                  {f}
                </span>
              ))}
            </p>
          </div>

          {/* 3 · Por dónde partir + lo primero que aprende */}
          <div id="partir" className="scroll-mt-4">
            <h2 className="text-center">
              <span className="block font-serif text-[1.45rem] leading-tight lg:text-[1.7rem]">Te conviene partir por:</span>
              <span className="sr-only">{area.nombre}</span>
              <span className="mt-2 flex justify-center">
                <PixelTexto texto={`*${area.nombre.toUpperCase()}*`} bloque={7} max={330} className="lg:w-[440px]" />
              </span>
            </h2>
            <div className={`mt-4 flex items-center gap-4 p-4 lg:p-5 ${cajaClara}`}>
              <span className="flex w-[72px] shrink-0 justify-center">
                <Pix n={skill.icono} e={2} />
              </span>
              <div className="leading-snug">
                <p className="text-base font-bold text-[#7EC1E8]">Lo primero que aprende tu agente</p>
                <p className="text-[1.3rem] font-bold leading-tight">{skill.titulo}</p>
                <p className="mt-1 text-[1.05rem] text-[#F1F5F9]/90">{skill.hace}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <FlechitaAbajo destino="partir" />

      {/* 4 · Tecnología: tu base. Título con la conclusión según el semáforo (Álvaro, chat 8-dic 21:48): aunque parta por otra área,
          la base también se refuerza. */}
      <div className={`mt-8 p-4 lg:mt-10 lg:p-6 ${caja}`}>
        <div className="flex items-center gap-3">
          <SemaforoPixel estado={semaforo} escala={2} />
          <div className="min-w-0 leading-snug">
            <h2 className="leading-tight">
              <span className="block text-base font-bold text-[#7EC1E8]">Tecnología: tu base</span>
              <span className="mt-0.5 block text-[1.3rem] font-bold [text-wrap:balance] lg:text-[1.45rem]">{tituloBase.titulo}</span>
            </h2>
            <p className="mt-1 text-[1.05rem] font-bold leading-tight">
              <span style={{ color: sem.color }}>{sem.nombre}</span>
              <span className="font-semibold text-[#96AAC8]"> · {preparacion} de 10</span>
            </p>
          </div>
        </div>
        <p className="mt-3 text-[1.05rem] leading-snug text-[#F1F5F9]/90">{tituloBase.texto(area.nombre, faltan)}</p>
        <ul className="mt-3 grid gap-x-6 gap-y-1.5 sm:grid-cols-2 lg:grid-cols-3">
          {checklist.map((c) => (
            <li key={c.item} className="flex items-center gap-2 text-[1rem] leading-tight">
              <Check no={!c.ok} size={18} />
              <span className={c.ok ? '' : 'text-[#96AAC8]'}>
                {c.item}
                <span className="sr-only">{c.ok ? ': listo' : ': por hacer'}</span>
              </span>
            </li>
          ))}
        </ul>
        {faltan > 0 && <p className="mt-2 text-base leading-snug text-[#96AAC8]">Más abajo, en tu paso siguiente, te digo cómo resolver lo que falta.</p>}
      </div>

      {/* 5 · Tu ruta: módulo 0 y después las áreas en orden. */}
      <div className="mt-10 lg:mt-14">
        <h2 className="flex justify-center">
          <span className="sr-only">Tu ruta</span>
          <PixelTexto texto={'TU *RUTA*'} bloque={4} />
        </h2>
        <ol className="mt-5 grid grid-cols-1 gap-2 min-[420px]:grid-cols-5 lg:gap-4">
          {[{ b: 'tecnologia' as Bloque, n: 0 }, ...orden.map((a, k) => ({ b: a as Bloque, n: k + 1 }))].map(({ b, n }) => {
            const destacado = n === 1;
            const base = n === 0;
            return (
              <li
                key={b}
                className={`flex items-center gap-3 px-3 py-2 min-[420px]:flex-col min-[420px]:gap-1 min-[420px]:px-1 min-[420px]:pb-3 min-[420px]:pt-2 min-[420px]:text-center ${
                  destacado ? 'border-2 border-[#FF3D8B] bg-[#1E2C48] shadow-[4px_4px_0_#2175A1]' : base ? cajaClara : caja
                }`}
              >
                <PixelTexto texto={destacado ? '*1*' : String(n)} bloque={3} />
                <span className="flex h-[40px] items-center">
                  <Pix n={BLOQUES[b].icono} e={1} />
                </span>
                <span className="leading-tight">
                  <span className="block text-base font-bold">{BLOQUES[b].nombre}</span>
                  <span className={`block text-base ${destacado ? 'font-bold text-[#F1F5F9]' : 'text-[#96AAC8]'}`}>
                    {base ? 'El Paso 0' : destacado ? 'Partes aquí' : 'Después'}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>
        <p className="mt-3 text-center text-base leading-snug text-[#96AAC8]">Un solo agente: aprende un área a la vez, en este orden.</p>
      </div>

      {/* 6 · Tu paso siguiente = recomendación de 5 a 8 puntos sacada de sus respuestas (Álvaro, chat 8-dic 21:48). */}
      <div className="mt-10 lg:mt-14">
        <h2 className="flex justify-center">
          <span className="sr-only">Tu paso siguiente: mi recomendación</span>
          <PixelTexto texto={'TU PASO\nSIGUIENTE'} bloque={5} max={358} />
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-[1.1rem] leading-snug [text-wrap:balance]">
          Mi recomendación para ti: {recs.length} cosas concretas, en este orden.{' '}
          {/* QA 8-dic: si alguna es de relleno, no decir que todas salen de sus respuestas. */}
          {recs.every((x) => x.relleno)
            ? `Para seguir afinando ${area.nombre}.`
            : recs.some((x) => x.relleno)
              ? `Salen de tus respuestas y de buenas prácticas de ${area.nombre}.`
              : 'Salen de tus respuestas.'}
        </p>
        <ol className="mt-5 grid gap-3 lg:grid-cols-2 lg:gap-4">
          {recs.map((rec, k) => (
            <li key={rec.titulo} className={`flex items-start gap-3 px-4 py-3 lg:px-5 lg:py-4 ${caja}`}>
              <span aria-hidden className="flex h-[34px] w-[34px] shrink-0 items-center justify-center bg-[#1E2C48] text-[1.1rem] font-bold text-[#7EC1E8]">
                {k + 1}
              </span>
              <span className="min-w-0 leading-snug">
                <span className="block text-base font-semibold text-[#7EC1E8]">{rec.de === 'tecnologia' ? 'Tu base' : BLOQUES[rec.de].nombre}</span>
                <span className="block text-[1.15rem] font-bold leading-snug">{rec.titulo}</span>
                <span className="mt-0.5 block text-base text-[#96AAC8]">{rec.como}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>

      <Franja className="mt-10 lg:mt-14" />

      {/* 7 · El ÚNICO llamado destacado: diagnóstico personalizado (Álvaro, chat 8-dic 21:48). */}
      <div id="personalizado" className="mx-auto mt-10 max-w-2xl scroll-mt-4 lg:mt-14">
        <FormularioResultado respuestas={respuestas} resultado={resultado} otro={otro} />
      </div>

      {/* 8 · Invitación al Taller del 16-dic, secundaria (botón de borde, no relleno). */}
      <div className={`mx-auto mt-10 max-w-2xl px-4 py-4 text-center lg:px-6 ${caja}`}>
        <p className="text-[1.05rem] leading-snug">
          ¿Quieres armarlo conmigo en vivo? Taller <span className="font-bold">«Paso 0: arma tu agente»</span>
        </p>
        <p className="mt-1 text-base leading-tight text-[#7EC1E8]">{TALLER.cuando} · sin costo</p>
        <a
          href={TALLER.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => empujar({ event: 'diagnostico_arma_taller', donde: 'resultado' })}
          data-track-location="diagnostico_arma_taller"
          className="mt-3 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full border-2 border-[#5FB2DD] px-4 text-[1rem] font-bold leading-tight text-[#F1F5F9] transition hover:bg-[#1E2C48] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7EC1E8] sm:w-auto sm:px-8"
        >
          Ver el Taller del 16-dic
          <ArrowRight className="h-5 w-5" aria-hidden />
        </a>
      </div>

      {/* 9 · Cierre con gratitud. */}
      <div className="mt-12 text-center">
        <p className="font-serif text-[1.45rem] leading-tight [text-wrap:balance]">
          Gracias por darte estos minutos. <span className="text-[#FF3D8B]">Arma tu agente</span> conmigo.
        </p>
        <button
          type="button"
          onClick={onRepetir}
          className="mt-4 inline-flex min-h-[44px] items-center gap-2 px-3 text-base font-semibold text-[#7EC1E8] hover:text-[#F1F5F9]"
        >
          <RotateCcw className="h-4 w-4" aria-hidden />
          Hacerlo de nuevo
        </button>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Diagnóstico personalizado: el único llamado destacado del resultado */
/* ------------------------------------------------------------------ */

const claseInput =
  'block min-h-[52px] w-full rounded-xl border-2 border-[#2175A1] bg-[#070B18] px-4 text-xl text-[#F1F5F9] placeholder:text-[#96AAC8]/70 focus:border-[#5FB2DD] focus:outline-none focus:ring-2 focus:ring-[#5FB2DD]/40';

type CampoForm = 'nombre' | 'correo' | 'sitio';

function FormularioResultado({
  respuestas,
  resultado,
  otro,
}: {
  respuestas: (number | null)[];
  resultado: ReturnType<typeof calcular>;
  otro: string;
}) {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  // Su negocio en internet: página web o Instagram (Álvaro, chat 8-dic 21:48). Fidelidapp no tiene campo para esto: viaja como
  // etiqueta «sitio:…» y, completo, en el aviso de Slack (functions/api/evento.ts muestra los 6 primeros detalles).
  const [sitio, setSitio] = useState('');
  const [error, setError] = useState<{ campo: CampoForm; texto: string } | null>(null);
  const [estado, setEstado] = useState<'editando' | 'enviando' | 'listo'>('editando');
  const [esPrueba, setEsPrueba] = useState(false);
  const enviado = useRef<string | null>(null);
  const cajaGracias = useRef<HTMLDivElement>(null);
  const tituloGracias = useRef<HTMLParagraphElement>(null);

  // QA visual 8-dic: la caja de gracias aparecía donde estaba el formulario y el botón «Prefiero verlo directo con Álvaro»
  // quedaba bajo el borde. Al pasar a «listo» se centra en la pantalla (la caja mide ~450 px: cabe entera desde 667 de alto).
  useEffect(() => {
    if (estado !== 'listo') return;
    const quieto = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const centrar = () => cajaGracias.current?.scrollIntoView({ block: 'center', behavior: quieto ? 'auto' : 'smooth' });
    tituloGracias.current?.focus({ preventScroll: true });
    centrar();
    // el GIF puede terminar de cargar después y cambiar el alto: se vuelve a centrar
    const img = cajaGracias.current?.querySelector('img');
    if (img && !img.complete) img.addEventListener('load', centrar, { once: true });
  }, [estado]);

  const fallar = (campo: CampoForm, texto: string) => {
    setError({ campo, texto });
    document.getElementById(`diag-${campo}`)?.focus();
  };

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (estado === 'enviando') return;
    if (!nombre.trim()) return fallar('nombre', 'Escribe tu nombre, para saber cómo llamarte.');
    if (!correoValido(correo)) return fallar('correo', 'Revisa tu correo: parece que le falta algo.');
    if (sitio.trim().length < 3) return fallar('sitio', 'Cuéntame tu página web o tu Instagram, para mirar tu negocio.');
    setError(null);
    setEstado('enviando');
    const { canal, subcanal, fbclid, prueba } = origenVisita();
    const c = correo.trim().toLowerCase();
    if (!prueba && enviado.current !== c) {
      enviado.current = c;
      // Mismo camino de siempre (registrarLead → Fidelidapp, cuenta «Alvaro Villena», + aviso a Slack #revenue-villelab), con el
      // producto «diagnostico-arma» para no romper lo que ya filtra por él. Lo nuevo (Álvaro, chat 8-dic 21:48):
      //   · producto: diagnostico-personalizado → segunda etiqueta «producto:diagnostico-personalizado» en Fidelidapp;
      //   · sitio: su web o Instagram, completo en el aviso de Slack (Fidelidapp no guarda notas: ahí queda como etiqueta).
      // En el aviso de Slack caben 6 detalles (avisoDetallesPrimero): producto, sitio, negocio, empieza, preparacion y canal.
      // El resto queda solo como etiquetas «clave:valor» en Fidelidapp.
      await registrarLead({
        nombre: nombre.trim().slice(0, 60),
        correo: c,
        producto: 'diagnostico-arma',
        detalles: {
          producto: 'diagnostico-personalizado',
          // Sin «https://» ni «www.» para que la etiqueta de Fidelidapp (40 caracteres) no se corte en el protocolo.
          sitio: sitio
            .trim()
            .replace(/^https?:\/\//i, '')
            .replace(/^www\./i, '')
            .replace(/\/$/, '')
            .slice(0, 80),
          negocio:
            (respuestas[0] !== null &&
              (PREGUNTAS[0].opciones[respuestas[0]!]?.escribir ? `otro-${otro}` : PREGUNTAS[0].opciones[respuestas[0]!]?.t.split(' (')[0])
                .toLowerCase()
                .replace(/[^a-záéíóúñ0-9]+/g, '-')
                .slice(0, 40)) ||
            'sin-dato',
          empieza: resultado.empieza,
          preparacion: `${resultado.preparacion}-de-10`,
          canal,
          semaforo: resultado.semaforo,
          // De dónde llegó al diagnóstico (?src=blog-<slug>, banner, anuncio…); sin ?src, «directo».
          origen: (new URLSearchParams(window.location.search).get('src') || 'directo').slice(0, 40),
          src: 'diagnostico-arma',
          puntajes: AREAS.map((a) => `${ABREV[a]}${resultado.puntajes[a]}`).join('-'),
          respuestas: respuestas.map((r) => (r === null ? 'x' : String(r))).join(''),
          subcanal,
          fbclid,
        },
        avisoDetallesPrimero: true,
      });
      empujar({
        event: 'diagnostico_arma_lead',
        tipo: 'personalizado',
        empieza: resultado.empieza,
        semaforo: resultado.semaforo,
      });
    }
    setEsPrueba(prueba);
    setEstado('listo');
  };

  if (estado === 'listo') {
    const primer = nombre.trim().split(/\s+/)[0];
    return (
      <div ref={cajaGracias} className={`px-4 py-5 text-center ${cajaClara}`} role="status" aria-live="polite">
        {/* Álvaro y el robot celebran (GIF pixel 236×156, generado desde hero.png; ver public/taller16/celebran-animado.gif).
            Con «reducir movimiento», la imagen quieta. */}
        <picture className="flex justify-center">
          <source srcSet="/taller16/celebran.png" media="(prefers-reduced-motion: reduce)" />
          <img
            src="/taller16/celebran-animado.gif"
            alt="Álvaro con el pulgar arriba y su robot saltando de alegría, con confeti"
            width={236}
            height={156}
            className="h-auto w-full max-w-[354px]"
            style={{ imageRendering: 'pixelated' }}
          />
        </picture>
        <p ref={tituloGracias} tabIndex={-1} className="mt-3 font-serif text-[1.5rem] leading-tight outline-none">
          ¡Gracias{primer ? `, ${primer}` : ''}!
        </p>
        <p className="mt-1 text-[1.05rem] leading-snug text-[#F1F5F9]/90 [text-wrap:balance]">
          En 24 horas te llega a tu correo tu diagnóstico personalizado, revisado por mí.
        </p>
        {esPrueba && <p className="mt-2 text-base text-[#FFC850]">Modo prueba: no se registró nada.</p>}
        {/* Segundo CTA, no destacado (Álvaro, 8-dic 12:53): reunión directa con él, en pestaña nueva. */}
        <a
          href={REUNION}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => empujar({ event: 'diagnostico_arma_reunion', donde: 'gracias' })}
          data-track-location="diagnostico_arma_reunion"
          className="mt-5 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full border-2 border-[#5FB2DD] px-4 text-[1rem] leading-tight font-bold text-[#F1F5F9] transition hover:bg-[#1E2C48] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7EC1E8]"
        >
          Prefiero verlo directo con Álvaro
          <ArrowRight className="h-5 w-5" aria-hidden />
        </a>
      </div>
    );
  }

  const invalido = (campo: CampoForm) => ({
    'aria-invalid': error?.campo === campo,
    'aria-describedby': error?.campo === campo ? 'diag-error' : undefined,
  });
  const mensajeError = (campo: CampoForm) =>
    error?.campo === campo && (
      <p id="diag-error" role="alert" className="mt-2 text-base text-[#FF3D8B]">
        {error.texto}
      </p>
    );

  return (
    <div>
      <form onSubmit={enviar} noValidate className={`px-4 pb-5 pt-5 lg:px-8 lg:pb-7 lg:pt-6 ${cajaClara}`}>
        <h2 className="text-center font-serif text-[1.55rem] leading-tight [text-wrap:balance] lg:text-[1.8rem]">
          ¿Te gustaría un diagnóstico <span className="text-[#FF3D8B]">personalizado</span>?
        </h2>
        <div className="mt-4 grid gap-3 lg:grid-cols-2 lg:gap-x-4">
          <div>
            <label htmlFor="diag-nombre" className="block text-base font-semibold">
              Nombre
            </label>
            <input
              id="diag-nombre"
              type="text"
              autoComplete="given-name"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              {...invalido('nombre')}
              className={`mt-1 ${claseInput}`}
              placeholder="Tu nombre"
            />
            {mensajeError('nombre')}
          </div>
          <div>
            <label htmlFor="diag-correo" className="block text-base font-semibold">
              Correo
            </label>
            <input
              id="diag-correo"
              type="email"
              inputMode="email"
              autoComplete="email"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              {...invalido('correo')}
              className={`mt-1 ${claseInput}`}
              placeholder="tu@correo.cl"
            />
            {mensajeError('correo')}
          </div>
          <div className="lg:col-span-2">
            <label htmlFor="diag-sitio" className="block text-base font-semibold">
              Tu negocio <span className="font-normal text-[#96AAC8]">(página web o Instagram)</span>
            </label>
            <input
              id="diag-sitio"
              type="text"
              inputMode="url"
              autoComplete="url"
              autoCapitalize="none"
              spellCheck={false}
              value={sitio}
              onChange={(e) => setSitio(e.target.value.slice(0, 120))}
              {...invalido('sitio')}
              className={`mt-1 ${claseInput}`}
              placeholder="minegocio.cl o @minegocio"
            />
            {mensajeError('sitio')}
          </div>
        </div>
        <button type="submit" disabled={estado === 'enviando'} className={`mt-5 py-3 text-center leading-tight ${claseBoton}`}>
          {estado === 'enviando' ? 'Enviando…' : 'Quiero un diagnóstico personalizado'}
        </button>
        <p className="mt-3 text-center text-[1.05rem] leading-snug text-[#F1F5F9]/90 [text-wrap:balance]">
          Te mando un diagnóstico personalizado en 24 horas, revisado por mí.
        </p>
      </form>
      {/* Tercera opción, discreta (Álvaro, 8-dic 12:53). */}
      <p className="mt-4 text-center text-base text-[#96AAC8]">
        ¿Prefieres verlo directo con Álvaro?{' '}
        <a
          href={REUNION}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => empujar({ event: 'diagnostico_arma_reunion', donde: 'resultado' })}
          data-track-location="diagnostico_arma_reunion"
          className="inline-flex min-h-[44px] items-center font-semibold text-[#7EC1E8] underline underline-offset-2 hover:text-[#F1F5F9]"
        >
          Agenda una reunión
        </a>
      </p>
    </div>
  );
}
