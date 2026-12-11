'use client';

import { useEffect, useMemo, useRef, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react';
import PixelTexto from '../../inscripcion-taller/PixelTexto';
import { PIXEL, type NombrePixel } from '../../inscripcion-taller/taller16';
import { usePerfil } from '@/lib/productos/perfil';
import FormularioGuia from './FormularioGuia';
import {
  AGENDA,
  BANNERS,
  BULLET_1,
  BULLET_3,
  CORPORATIVO,
  FOUNDER,
  NO_PARA_TI,
  TITULOS,
  URL_AGENDA,
  VARIANTES,
  elegirVariante,
  limpiarEmpresa,
  type IdBanner,
  type Item,
  type Variante,
} from './variantes';

// Página del Taller Enterprise «Arma tu agente» (borrador 9-dic-2026). Textos y variantes: variantes.ts. Estilos: empresas.css.
// Orden: 1 hero (+ escena «un día, 8 horas») → banner → 2 para ti / no para ti → banner → 3 quién te acompaña → banner → 4 cierre.
// La variante por rubro se elige en el navegador (el sitio es export estático): el HTML sale con la genérica y, si la URL trae
// ?rubro= / ?src= / utm_*, cambia al montar.
// 10-dic-2026, links personalizados (?@usuario~clave, lib/productos/perfil.ts): con clave válida saluda «Hola, {nombre} 👋» y usa
// el rubro y la empresa que tenemos de esa persona. Orden: ?rubro= explícito > rubro del perfil > src/utm; ?empresa= > empresa
// del perfil. Sin link o con clave errada, todo igual que antes. Prueba local: ?perfilqa=1 (o ?perfilqa=salud…).

/** PNG pixel a escala entera, sin suavizar (mismo criterio que /inscripcion-taller). */
function Pix({ n, e = 1, x2 = false, className = '' }: { n: NombrePixel; e?: number; x2?: boolean; className?: string }) {
  const [w, h] = PIXEL[n];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/taller16/${n}.png`}
      width={w * e}
      height={h * e}
      alt=""
      aria-hidden
      decoding="async"
      style={{ imageRendering: 'pixelated', ...(x2 ? ({ '--w2': `${w * 2}px` } as CSSProperties) : {}) }}
      className={`block ${x2 ? 'emp-pix2' : ''} ${className}`}
    />
  );
}

function FlechaAbajo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 7 7" width={24} height={24} shapeRendering="crispEdges" aria-hidden className={className}>
      <rect x={3} y={0} width={1} height={4} fill="#5FB2DD" />
      <rect x={0} y={3} width={7} height={1} fill="#5FB2DD" />
      <rect x={1} y={4} width={5} height={1} fill="#5FB2DD" />
      <rect x={2} y={5} width={3} height={1} fill="#5FB2DD" />
      <rect x={3} y={6} width={1} height={1} fill="#5FB2DD" />
    </svg>
  );
}

/** Flechita «hay más» al pie de cada escena. */
function Flecha({ a }: { a: string }) {
  return (
    <a href={`#${a}`} aria-label="Ver más" className="emp-flecha mx-auto flex h-9 w-12 shrink-0 items-center justify-center lg:h-11">
      <FlechaAbajo />
    </a>
  );
}

function Check({ no = false }: { no?: boolean }) {
  const filas = no ? ['1...1', '.1.1.', '..1..', '.1.1.', '1...1'] : ['....1', '...11', '1.11.', '111..', '.1...'];
  return (
    <svg viewBox="0 0 7 7" width={21} height={21} shapeRendering="crispEdges" aria-hidden className="shrink-0">
      <rect x={0} y={0} width={7} height={7} fill={no ? '#1E2C48' : '#FF3D8B'} />
      {filas.flatMap((f, r) =>
        [...f].map((v, k) => (v === '1' ? <rect key={`${r}-${k}`} x={k + 1} y={r + 1} width={1} height={1} fill={no ? '#96AAC8' : '#F1F5F9'} /> : null)),
      )}
    </svg>
  );
}

function Franja({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`h-[6px] w-full ${className}`}
      style={{
        backgroundImage: 'linear-gradient(90deg,#2175A1 0 16px,#111A2E 16px 24px,#5FB2DD 24px 32px,#111A2E 32px 40px)',
        backgroundSize: '40px 6px',
      }}
    />
  );
}

/** Título de sección en letras pixel; el texto accesible va en sr-only. */
function Titulo({ id, pixel, texto, bloque = 4 }: { id: string; pixel: string; texto: string; bloque?: number }) {
  return (
    <h2 id={id} className="emp-ent flex justify-center">
      <span className="sr-only">{texto}</span>
      <span className="lg:hidden">
        <PixelTexto texto={pixel} bloque={bloque} max={328} />
      </span>
      <span className="hidden lg:block">
        <PixelTexto texto={pixel} bloque={6} />
      </span>
    </h2>
  );
}

const caja = 'border-2 border-[#1E2C48] bg-[#111A2E] shadow-[4px_4px_0_#1E2C48]';
const cajaClara = 'border-2 border-[#5FB2DD] bg-[#111A2E] shadow-[4px_4px_0_#2175A1]';
const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

/** Texto con «[POR CONFIRMAR: …]» resaltado en amarillo (para que Álvaro lo vea y no se publique así). */
function ConPendiente({ t }: { t: string }) {
  const i = t.indexOf('[POR CONFIRMAR');
  if (i < 0) return <>{t}</>;
  return (
    <>
      {t.slice(0, i)}
      <span className="text-[0.85em] font-semibold text-[#FFC850]">{t.slice(i)}</span>
    </>
  );
}

function Bullet({ x }: { x: Item }) {
  return (
    <li className="flex items-center gap-3">
      <span className="flex w-[40px] shrink-0 justify-center">
        <Pix n={x.n} />
      </span>
      <span className="text-[0.98rem] font-semibold leading-snug text-[#F1F5F9] lg:text-[1.15rem]">{x.t}</span>
    </li>
  );
}

function CajaFormulario({ v, empresa, ubicacion }: { v: Variante; empresa: string; ubicacion: 'hero' | 'cierre' }) {
  return (
    <div className={`px-4 pb-3 pt-3 ${cajaClara}`}>
      <p className="mb-1.5 font-serif text-[1.15rem] leading-tight text-[#F1F5F9] [text-wrap:balance]">
        Te mando la <span className="text-[#FF3D8B]">guía interactiva</span> de mi método (5&nbsp;min)
      </p>
      <FormularioGuia rubro={v.id} empresa={empresa} ubicacion={ubicacion} />
    </div>
  );
}

function Banner({ id, b, siguiente }: { id: string; b: IdBanner; siguiente: string }) {
  const x = BANNERS[b];
  return (
    <aside id={id} className="emp-banner scroll-mt-0 border-y border-[#1E2C48] bg-[#111A2E]" aria-label={`${x.etiqueta}: ${x.grande} ${x.frase}`}>
      <Franja />
      <div className="mx-auto max-w-xl px-4 pb-2 pt-6 text-center lg:max-w-3xl">
        <p className="emp-ent text-[0.85rem] font-bold uppercase tracking-[0.08em] text-[#7EC1E8]">{x.etiqueta}</p>
        <div className="emp-ent mt-2 flex items-center justify-center gap-3" style={d(80)}>
          <Pix n={x.n} e={1.5} className="shrink-0" />
          <span className="font-serif text-[clamp(2.4rem,11vw,4.2rem)] font-semibold leading-none text-[#FF3D8B]">{x.grande}</span>
        </div>
        <p className="emp-ent mx-auto mt-2 max-w-[30rem] text-[1.1rem] leading-snug text-[#F1F5F9] [text-wrap:balance]" style={d(160)}>
          {x.frase}
        </p>
        {x.datos && (
          <ul className="emp-ent mt-3 flex flex-wrap justify-center gap-2" style={d(240)}>
            {x.datos.map((q) => (
              <li key={q.v} className={`flex items-baseline gap-2 px-3 py-1.5 text-left ${caja}`}>
                <strong className="text-[1.15rem] text-[#F1F5F9]">{q.v}</strong>
                <span className="text-[0.95rem] leading-tight text-[#F1F5F9]/85">{q.t}</span>
              </li>
            ))}
          </ul>
        )}
        <p className="emp-ent mt-3 text-[0.9rem] leading-snug text-[#96AAC8]" style={d(300)}>
          {x.pie}
        </p>
        {x.enlace && (
          <a
            href={x.enlace.href}
            target="_blank"
            rel="noopener noreferrer"
            className="emp-ent mt-1 inline-block text-[0.95rem] text-[#7EC1E8] underline underline-offset-4 hover:text-[#F1F5F9]"
            style={d(340)}
          >
            {x.enlace.texto} ↗
          </a>
        )}
        <Flecha a={siguiente} />
      </div>
      <Franja />
    </aside>
  );
}

function Escena({ id, children, siguiente, etiqueta }: { id: string; children: ReactNode; siguiente?: string; etiqueta: string }) {
  return (
    <section id={id} className="emp-esc" aria-labelledby={etiqueta}>
      <div className="emp-cuerpo">{children}</div>
      {siguiente ? <Flecha a={siguiente} /> : <div className="h-6" />}
    </section>
  );
}

const sinSuscripcion = () => () => {};
const leerBusqueda = () => window.location.search;

export default function Landing() {
  const raiz = useRef<HTMLDivElement>(null);

  // Variante por rubro y ?empresa=: se leen en el navegador (export estático; el HTML sale con la genérica).
  const busqueda = useSyncExternalStore(sinSuscripcion, leerBusqueda, () => '');
  const perfil = usePerfil();
  const { v, empresa } = useMemo((): { v: Variante; empresa: string } => {
    const q = new URLSearchParams(busqueda);
    const rubroUrl = q.get('rubro') ? elegirVariante(new URLSearchParams({ rubro: q.get('rubro') ?? '' })) : null;
    const rubroPerfil = perfil && perfil.rubro !== 'generica' ? VARIANTES[perfil.rubro] : null;
    const v = rubroUrl && rubroUrl.id !== 'generica' ? rubroUrl : (rubroPerfil ?? (busqueda ? elegirVariante(q) : VARIANTES.generica));
    return { v, empresa: limpiarEmpresa(q.get('empresa')) || limpiarEmpresa(perfil?.empresa ?? null) };
  }, [busqueda, perfil]);

  // Entrada sutil de cada escena al aparecer en pantalla.
  useEffect(() => {
    const nodos = raiz.current?.querySelectorAll<HTMLElement>('.emp-esc, .emp-banner');
    if (!nodos?.length) return;
    if (!document.documentElement.classList.contains('emp-anim') || !('IntersectionObserver' in window)) {
      nodos.forEach((n) => n.classList.add('emp-visto'));
      return;
    }
    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) {
            e.target.classList.add('emp-visto');
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12 },
    );
    nodos.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  const [b1, b2, b3] = v.banners;

  return (
    <div ref={raiz} data-rubro={v.id}>
      {/* ---------- 1 · HERO ---------- */}
      <div className="mx-auto w-full max-w-xl px-4 lg:max-w-[1160px] lg:px-8">
        <Escena id="inicio" etiqueta="titular" siguiente="dia">
          <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:items-center lg:gap-14">
            <div>
              {perfil?.nombre ? (
                <p className="mb-2 font-serif text-[1.35rem] leading-tight text-[#F1F5F9] lg:text-[1.6rem]" data-perfil={perfil.qa ? 'qa' : 'si'}>
                  Hola, <span className="text-[#FF3D8B]">{perfil.nombre}</span> <span aria-hidden>👋</span>
                </p>
              ) : null}
              <p className="emp-ent inline-flex items-center gap-2 border border-[#1E2C48] bg-[#111A2E] px-2.5 py-0.5 text-[0.8rem] font-bold uppercase tracking-[0.03em] text-[#7EC1E8] lg:text-[0.9rem] lg:tracking-[0.08em]">
                <span aria-hidden className="inline-block h-2 w-2 shrink-0 bg-[#FFC850]" />
                Taller Enterprise · CTO y líderes
              </p>
              <h1 id="titular" className="emp-ent mt-2.5" style={d(80)}>
                <span className="sr-only">
                  Arma tu agente {empresa ? `con el equipo de ${empresa}` : 'con todo tu equipo'}, en un día.
                </span>
                <span className="emp-titulo block">
                  <PixelTexto texto={'ARMA TU *AGENTE*'} bloque={8} />
                </span>
                <span aria-hidden className={`mt-2 block font-serif leading-tight text-[#F1F5F9] lg:text-[1.7rem] ${empresa ? 'text-[1.08rem]' : 'text-[1.35rem]'}`}>
                  {empresa ? (
                    <>
                      con el equipo de <span className="text-[#7EC1E8]">{empresa}</span>, en un día
                    </>
                  ) : (
                    'con todo tu equipo, en un día'
                  )}
                </span>
              </h1>
              <p className="emp-ent mt-2 max-w-[34rem] text-[1rem] leading-snug text-[#F1F5F9]/85 lg:text-[1.25rem]" style={d(160)}>
                {v.subtitulo}
              </p>
              <ul className="emp-ent mt-3 space-y-1.5 lg:mt-6 lg:space-y-3" style={d(240)}>
                <Bullet x={BULLET_1} />
                <Bullet x={v.bullet} />
                <Bullet x={BULLET_3} />
              </ul>
            </div>
            <div id="guia-arriba" className="emp-ent mt-3 scroll-mt-4 lg:mt-0" style={d(320)}>
              <div className="mb-3 hidden justify-center lg:flex">
                <Pix n="hero" e={1.5} />
              </div>
              <CajaFormulario v={v} empresa={empresa} ubicacion="hero" />
            </div>
          </div>
        </Escena>

        {/* ---------- 1b · UN DÍA, 8 HORAS (mini escena con la agenda) ---------- */}
        <Escena id="dia" etiqueta="dia-titulo" siguiente="resultado-1">
          <Titulo id="dia-titulo" pixel={'UN DÍA, *8 HORAS*'} texto="Un día, 8 horas: antes, durante y después" />
          <p className="emp-ent mx-auto mt-2 max-w-[30rem] text-center text-[1rem] leading-snug text-[#96AAC8] lg:text-[1.15rem]" style={d(60)}>
            Intensivo y por áreas. Así trabajamos con tu equipo:
          </p>
          <div className="mt-4 grid gap-3 lg:mt-8 lg:grid-cols-[1fr_1.5fr_1fr] lg:items-stretch lg:gap-5">
            <div className={`emp-ent flex items-center gap-3 p-3 lg:flex-col lg:justify-center lg:p-5 lg:text-center ${caja}`} style={d(120)}>
              <Pix n="ico-carpeta" x2 className="shrink-0" />
              <div className="leading-snug lg:mt-3">
                <p className="text-[0.8rem] font-bold uppercase tracking-[0.08em] text-[#7EC1E8]">Antes</p>
                <p className="text-[1rem] font-semibold text-[#F1F5F9] lg:text-[1.2rem]">Trabajo previo por área</p>
                <p className="text-[0.95rem] text-[#96AAC8] lg:text-[1.05rem]">cada equipo hace su diagnóstico</p>
              </div>
            </div>

            <div className={`emp-ent p-3 lg:p-5 ${cajaClara}`} style={d(200)}>
              <p className="text-[0.8rem] font-bold uppercase tracking-[0.08em] text-[#7EC1E8]">El día · 8 horas</p>
              <ol className="relative mt-1">
                <span aria-hidden className="emp-riel absolute bottom-5 left-[84px] top-5 w-[4px]" />
                {AGENDA.map((a) => (
                  <li key={a.h} className="relative flex items-center gap-2.5 py-1">
                    <span className="w-[50px] shrink-0 text-right text-[0.95rem] font-bold tabular-nums leading-tight text-[#FFC850]">{a.h}</span>
                    <span className={`relative z-10 flex h-[52px] w-[52px] shrink-0 items-center justify-center ${caja}`}>
                      <Pix n={a.n} />
                    </span>
                    <span className="leading-tight">
                      <span className="block text-[1rem] font-semibold text-[#F1F5F9] lg:text-[1.15rem]">{a.t}</span>
                      <span className="block text-[0.9rem] text-[#96AAC8] lg:text-[1rem]">{a.d}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className={`emp-ent flex items-center gap-3 p-3 lg:flex-col lg:justify-center lg:p-5 lg:text-center ${caja}`} style={d(280)}>
              <Pix n="ico-reloj" x2 className="shrink-0" />
              <div className="leading-snug lg:mt-3">
                <p className="text-[0.8rem] font-bold uppercase tracking-[0.08em] text-[#7EC1E8]">Después</p>
                <p className="text-[1rem] font-semibold text-[#F1F5F9] lg:text-[1.2rem]">1 mes de seguimiento por Meet</p>
                <p className="text-[0.95rem] text-[#96AAC8] lg:text-[1.05rem]">y acceso a mis guías y materiales</p>
              </div>
            </div>
          </div>
        </Escena>
      </div>

      <Banner id="resultado-1" b={b1} siguiente="para-ti" />

      <div className="mx-auto w-full max-w-xl px-4 lg:max-w-[1160px] lg:px-8">
        {/* ---------- 2 · ESTO ES / NO ES PARA TI ---------- */}
        <Escena id="para-ti" etiqueta="para-ti-titulo" siguiente="resultado-2">
          <div className="lg:mx-auto lg:grid lg:max-w-5xl lg:grid-cols-2 lg:gap-12">
            <div>
              <Titulo id="para-ti-titulo" pixel={'ES PARA *TI* SI'} texto="Esto es para ti si" />
              <ul className="mt-3 space-y-2 lg:mt-6 lg:space-y-3">
                {v.paraTi.map((x, i) => (
                  <li key={x.t} className={`emp-ent relative flex items-center gap-3 p-2.5 pr-4 lg:gap-4 lg:p-4 ${caja}`} style={d(80 + i * 70)}>
                    <span className="absolute -right-1.5 -top-1.5">
                      <Check />
                    </span>
                    <span className="flex w-[40px] shrink-0 justify-center lg:w-[72px]">
                      <Pix n={x.n} x2 />
                    </span>
                    <span className="text-[1rem] font-semibold leading-snug text-[#F1F5F9] lg:text-[1.15rem]">{x.t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-5 lg:mt-0">
              <h2 id="no-para-ti" className="emp-ent flex justify-center" style={d(300)}>
                <span className="sr-only">Esto no es para ti si</span>
                <span className="lg:hidden">
                  <PixelTexto texto="NO ES PARA TI SI" bloque={4} max={328} />
                </span>
                <span className="hidden lg:block">
                  <PixelTexto texto="NO ES PARA TI SI" bloque={6} />
                </span>
              </h2>
              <ul className="mt-3 space-y-2 lg:mt-6 lg:space-y-3">
                {NO_PARA_TI.map((x, i) => (
                  <li key={x.t} className="emp-ent flex items-center gap-3 border-2 border-dashed border-[#1E2C48] p-2.5 lg:p-4" style={d(360 + i * 70)}>
                    <Check no />
                    <span className="text-[0.98rem] leading-snug text-[#96AAC8] lg:text-[1.1rem]">{x.t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Escena>
      </div>

      <Banner id="resultado-2" b={b2} siguiente="quien" />

      <div className="mx-auto w-full max-w-xl px-4 lg:max-w-[1160px] lg:px-8">
        {/* ---------- 3 · QUIÉN TE ACOMPAÑA ---------- */}
        <Escena id="quien" etiqueta="quien-titulo" siguiente="resultado-3">
          <Titulo id="quien-titulo" pixel={'QUIÉN TE *ACOMPAÑA*'} texto="Quién te acompaña: Álvaro Villena" />
          <div className="emp-ent mt-3 flex items-center justify-center gap-3" style={d(60)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/fotos/alvaro-portrait.webp"
              alt="Álvaro Villena"
              width={64}
              height={64}
              loading="lazy"
              decoding="async"
              className="h-16 w-16 shrink-0 border-2 border-[#5FB2DD] object-cover object-top shadow-[3px_3px_0_#2175A1] lg:h-24 lg:w-24"
            />
            <div className="leading-tight">
              <p className="font-serif text-[1.35rem] text-[#F1F5F9] lg:text-[1.8rem]">Álvaro Villena</p>
              <p className="text-[0.95rem] text-[#96AAC8] lg:text-[1.1rem]">Founder y líder de programas de IA</p>
            </div>
          </div>

          <div className="mt-4 grid gap-3 lg:mt-8 lg:grid-cols-3 lg:gap-5">
            {/* (a) experiencia corporativa */}
            <div className={`emp-ent p-3 lg:p-5 ${caja}`} style={d(120)}>
              <p className="flex items-center gap-2 text-[0.8rem] font-bold uppercase tracking-[0.08em] text-[#7EC1E8]">
                <span aria-hidden className="inline-block h-2 w-2 bg-[#5FB2DD]" />
                Corporativo · Latam
              </p>
              <p className="mt-1 text-[1rem] font-semibold leading-snug text-[#F1F5F9] lg:mt-3 lg:text-[1.2rem]">{CORPORATIVO.titulo}</p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {CORPORATIVO.empresas.map((e) => (
                  <li key={e} className="border border-[#5FB2DD] px-2 py-0.5 text-[0.95rem] font-semibold text-[#F1F5F9] lg:px-3 lg:py-1 lg:text-[1.1rem]">
                    {e}
                  </li>
                ))}
              </ul>
              <p className="mt-1.5 text-[0.9rem] leading-snug text-[#96AAC8] lg:mt-3 lg:text-[1rem]">{CORPORATIVO.nota}</p>
            </div>

            {/* (b) founder: línea de tiempo */}
            <div className={`emp-ent p-3 lg:p-5 ${caja}`} style={d(200)}>
              <p className="flex items-center gap-2 text-[0.8rem] font-bold uppercase tracking-[0.08em] text-[#7EC1E8]">
                <span aria-hidden className="inline-block h-2 w-2 bg-[#5FB2DD]" />
                Founder
              </p>
              <ol className="relative mt-2 grid grid-cols-3 gap-2">
                <span aria-hidden className="absolute left-[16%] right-[16%] top-[30px] h-[3px] bg-[#2175A1]" />
                {FOUNDER.map((f) => (
                  <li key={f.nombre} className="relative flex flex-col items-center text-center">
                    <span className="text-[0.95rem] font-bold tabular-nums text-[#FFC850]">{f.a}</span>
                    <span aria-hidden className="relative z-10 mt-1 h-3 w-3 border-2 border-[#5FB2DD] bg-[#070B18]" />
                    <span className="mt-1 text-[1rem] font-bold text-[#F1F5F9] lg:text-[1.1rem]">{f.nombre}</span>
                    <span className="text-[0.85rem] leading-tight text-[#96AAC8] lg:text-[0.95rem]">{f.t}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* (c) títulos */}
            <div className={`emp-ent p-3 lg:p-5 ${caja}`} style={d(280)}>
              <p className="flex items-center gap-2 text-[0.8rem] font-bold uppercase tracking-[0.08em] text-[#7EC1E8]">
                <span aria-hidden className="inline-block h-2 w-2 bg-[#5FB2DD]" />
                Títulos
              </p>
              <ul className="mt-1.5 space-y-1">
                {TITULOS.map((t) => (
                  <li key={t} className="flex gap-2 text-[0.95rem] leading-snug text-[#F1F5F9] lg:text-[1.05rem]">
                    <span aria-hidden className="mt-[0.45em] inline-block h-1.5 w-1.5 shrink-0 bg-[#5FB2DD]" />
                    <span>
                      <ConPendiente t={t} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Escena>
      </div>

      <Banner id="resultado-3" b={b3} siguiente="guia" />

      <div className="mx-auto w-full max-w-xl px-4 lg:max-w-[1160px] lg:px-8">
        {/* ---------- 4 · CIERRE ---------- */}
        <Escena id="guia" etiqueta="guia-titulo">
          <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:items-center lg:gap-14">
            <div>
              <Titulo id="guia-titulo" pixel={'TU EQUIPO,\n*ORQUESTADO*'} texto="Tu equipo, orquestado" />
              <p className="emp-ent mx-auto mt-3 max-w-[32rem] text-center text-[1rem] leading-snug text-[#F1F5F9]/90 lg:text-[1.2rem]" style={d(80)}>
                Hoy cada equipo prueba IA por su lado y los pilotos se quedan en la demo. Con el método{' '}
                <strong className="text-[#FF3D8B]">Arma tu agente</strong>, en un día salen con un agente que coordina a todas las áreas.
              </p>
              <ol className="emp-ent mt-4 grid grid-cols-3 items-start gap-1 text-center" style={d(160)} aria-label="El método Arma tu agente">
                {[
                  { n: 'ico-carpeta' as const, t: 'Trabajo previo' },
                  { n: 'ico-robot' as const, t: '1 día: agente orquestador' },
                  { n: 'ico-visto' as const, t: '1 mes de seguimiento' },
                ].map((p, i) => (
                  <li key={p.t} className="relative flex flex-col items-center px-1">
                    {i > 0 && (
                      <span aria-hidden className="absolute -left-2 top-[14px] text-[1.1rem] font-bold text-[#5FB2DD] lg:top-[34px]">
                        →
                      </span>
                    )}
                    <span className="flex h-[48px] items-center lg:h-[92px]">
                      <Pix n={p.n} x2 />
                    </span>
                    <span className="mt-1 text-[0.9rem] font-semibold leading-tight text-[#F1F5F9] lg:text-[1.05rem]">{p.t}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="emp-ent mt-4 lg:mt-0" style={d(240)}>
              <CajaFormulario v={v} empresa={empresa} ubicacion="cierre" />
              <p className="mt-3 text-center">
                <a
                  href={URL_AGENDA}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[0.95rem] text-[#96AAC8] underline underline-offset-4 hover:text-[#F1F5F9]"
                >
                  Prefiero conversarlo con Álvaro
                </a>
              </p>
            </div>
          </div>
        </Escena>

        <p className="pb-8 pt-2 text-center text-[0.95rem] text-[#96AAC8]">
          <a href="/privacidad" className="underline underline-offset-2 hover:text-[#F1F5F9]">
            Privacidad
          </a>
        </p>
      </div>
    </div>
  );
}
