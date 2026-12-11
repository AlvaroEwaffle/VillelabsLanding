'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { registrarEvento } from '@/lib/productos/eventos';
import { usePerfil } from '@/lib/productos/perfil';
import { SaludoPerfil } from '../inscripcion-taller/PerfilHero';
import PixelTexto from '../inscripcion-taller/PixelTexto';
import { PIXEL, type NombrePixel } from '../inscripcion-taller/taller16';
import FormularioJuego from './FormularioJuego';

/*
 * Guía interactiva gamificada del Taller en vivo «Arma tu agente» (10-dic-2026). Ver page.tsx.
 * Una pantalla por sección de la landing, cada una con un micro-reto de 1 toque (o pocos) que suma XP. Nada bloquea: «Siguiente»
 * siempre está activo y las respuestas «erradas» igual suman y muestran la correcta. Las respuestas quedan si vuelves atrás.
 * Textos: los de /inscripcion-taller (page.tsx) y ~/.claude/marca-alvaro/planes/landing-taller-16dic.md («no es para ti»).
 * Única cifra de resultado: «tripliqué» (la misma de la landing). Nunca «gratis»: «sin costo».
 */

const PANTALLAS = ['inicio', 'para-ti', 'soluciona', 'acompana', 'antes', 'logras', 'necesitas', 'agenda', 'final'] as const;
type IdPantalla = (typeof PANTALLAS)[number];
const RETOS = PANTALLAS.length - 2;
const XP_RETO = 20;
const ULTIMA = PANTALLAS.length - 1;

type Sumar = (n: number) => void;

// ---------- piezas visuales ----------

/** PNG pixel a escala fija, sin suavizar. */
function Pix({ n, e = 1, className = '' }: { n: NombrePixel; e?: number; className?: string }) {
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
      style={{ imageRendering: 'pixelated' }}
      className={`block shrink-0 ${className}`}
    />
  );
}

/** Estrella pixel de XP (amarillo de apoyo: solo este detalle). */
function Estrella() {
  const f = ['...1...', '..111..', '1111111', '.11111.', '.11.11.', '1.....1'];
  return (
    <svg viewBox="0 0 7 6" width={21} height={18} shapeRendering="crispEdges" aria-hidden className="shrink-0">
      {f.flatMap((fila, r) => [...fila].map((v, k) => (v === '1' ? <rect key={`${r}-${k}`} x={k} y={r} width={1} height={1} fill="#FFC850" /> : null)))}
    </svg>
  );
}

/** Marca pixel: check azul (sí) o cruz gris (no). */
function Marca({ si }: { si: boolean }) {
  const filas = si ? ['....1', '...11', '1.11.', '111..', '.1...'] : ['1...1', '.1.1.', '..1..', '.1.1.', '1...1'];
  return (
    <svg viewBox="0 0 7 7" width={21} height={21} shapeRendering="crispEdges" aria-hidden className="shrink-0">
      <rect x={0} y={0} width={7} height={7} fill={si ? '#5FB2DD' : '#1E2C48'} />
      {filas.flatMap((f, r) =>
        [...f].map((v, k) => (v === '1' ? <rect key={`${r}-${k}`} x={k + 1} y={r + 1} width={1} height={1} fill={si ? '#070B18' : '#96AAC8'} /> : null)),
      )}
    </svg>
  );
}

const caja = 'border-2 border-[#1E2C48] bg-[#111A2E] shadow-[4px_4px_0_#1E2C48]';
const cajaClara = 'border-2 border-[#5FB2DD] bg-[#1E2C48] shadow-[4px_4px_0_#2175A1]';

type EstadoOpcion = 'normal' | 'elegida' | 'apagada';

/** Botón grande de reto (borde recto y sombra dura, como las cajas pixel de la landing). */
function Opcion({
  children,
  onClick,
  estado = 'normal',
  className = '',
  pulsada,
}: {
  children: ReactNode;
  onClick?: () => void;
  estado?: EstadoOpcion;
  className?: string;
  pulsada?: boolean;
}) {
  const estilo =
    estado === 'elegida'
      ? cajaClara
      : estado === 'apagada'
        ? 'border-2 border-[#1E2C48] bg-transparent text-[#96AAC8]'
        : `${caja} hover:border-[#5FB2DD]`;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={pulsada}
      className={`flex min-h-[52px] w-full cursor-pointer items-center gap-3 px-3 py-2 text-left text-lg font-semibold leading-tight text-[#F1F5F9] transition-transform active:translate-x-[2px] active:translate-y-[2px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F1F5F9]/80 ${estilo} ${
        estado === 'apagada' ? '!text-[#96AAC8]' : ''
      } ${className}`}
    >
      {children}
    </button>
  );
}

/** Pregunta del reto. */
function Pregunta({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`text-center text-[1.15rem] font-semibold leading-snug text-[#F1F5F9] [text-wrap:balance] ${className}`}>{children}</p>;
}

/** Línea de respuesta tras el reto (se anuncia a lectores de pantalla). */
function Respuesta({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p role="status" className={`gj-revela text-center text-lg leading-snug text-[#7EC1E8] [text-wrap:balance] ${className}`}>
      {children}
    </p>
  );
}

/** Contenedor de una pantalla: título pixel + contenido, centrado en el alto disponible. */
function Pantalla({
  id,
  activa,
  titulo,
  pixel,
  children,
}: {
  id: IdPantalla;
  activa: boolean;
  titulo: string;
  pixel?: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={`gj-t-${id}`}
      className={`${activa ? 'flex' : 'hidden'} gj-entra mx-auto min-h-full w-full max-w-[480px] flex-col justify-center px-4 py-3`}
    >
      <h2 id={`gj-t-${id}`} tabIndex={-1} className="flex justify-center outline-none">
        <span className="sr-only">{titulo}</span>
        {pixel && <PixelTexto texto={pixel} bloque={4} max={328} />}
      </h2>
      {children}
    </section>
  );
}

// ---------- retos ----------

const MENSAJES = [
  { t: 'Menos de 5', r: 'Aunque sean pocos, tu agente te los deja listos y no se te olvida ninguno.' },
  { t: 'Entre 5 y 20', r: 'Es una buena parte de tu día. Tu agente te los deja listos.' },
  { t: 'Más de 20', r: 'Ahí tu agente te devuelve horas: te los deja listos y tú das el visto.' },
];
const SOLUCIONA: { n: NombrePixel; t: string }[] = [
  { n: 'ico-tarea', t: 'Cotizas en minutos' },
  { n: 'ico-reglas', t: 'Cero seguimientos olvidados' },
  { n: 'ico-herramientas', t: 'Horas libres cada semana' },
];

function RetoSoluciona({ sumar }: { sumar: Sumar }) {
  const [r, setR] = useState<number | null>(null);
  return (
    <>
      <div className="mt-4 flex items-center justify-center gap-3">
        <Pix n="ico-mensajes" e={1.5} />
        <Pregunta className="text-left">¿Cuántos mensajes a clientes escribes a mano al día?</Pregunta>
      </div>
      {r === null ? (
        <div className="mt-4 space-y-2.5">
          {MENSAJES.map((m, i) => (
            <Opcion
              key={m.t}
              onClick={() => {
                setR(i);
                sumar(XP_RETO);
              }}
            >
              {m.t}
            </Opcion>
          ))}
        </div>
      ) : (
        <div className="gj-revela mt-3">
          <p className="text-center text-base text-[#96AAC8]">
            Tu respuesta: <strong className="text-[#F1F5F9]">{MENSAJES[r].t}</strong>
          </p>
          <Respuesta className="mt-1">{MENSAJES[r].r}</Respuesta>
          <p className="mt-4 text-center text-base font-semibold text-[#96AAC8]">Lo que te soluciona tu agente</p>
          <div className="mt-2 grid grid-cols-3 gap-2 text-center">
            {SOLUCIONA.map((x) => (
              <div key={x.n} className={`flex flex-col items-center px-1 pb-2 pt-2.5 ${caja}`}>
                <Pix n={x.n} e={1.5} />
                <span className="mt-1 text-base font-semibold leading-tight text-[#F1F5F9]">{x.t}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-center gap-2">
            <Pix n="ico-visto" e={1} />
            <span className="text-lg font-bold text-[#F1F5F9]">Lo repetitivo sale solo. Tú solo apruebas.</span>
          </div>
        </div>
      )}
    </>
  );
}

const VENTAS = ['Siguieron iguales', 'Subieron un poco', 'Las tripliqué'];

function RetoAcompana({ sumar }: { sumar: Sumar }) {
  const [r, setR] = useState<number | null>(null);
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/fotos/alvaro-escritorio-taller.webp"
        alt="Álvaro Villena en su escritorio"
        width={576}
        height={1024}
        decoding="async"
        className="gj-foto mt-3 w-full border-[3px] border-[#5FB2DD] object-cover object-[center_22%] shadow-[5px_5px_0_#2175A1]"
      />
      <p className="mt-3 text-center text-lg leading-snug text-[#F1F5F9] [text-wrap:balance]">
        Soy Álvaro. Vas a armar tu agente con alguien que lo usa en su negocio todos los días.
      </p>
      {r === null ? (
        <>
          <Pregunta className="mt-3">Adivina: ¿qué pasó con las ventas de mi agencia en 2026?</Pregunta>
          <div className="mt-3 space-y-2">
            {VENTAS.map((v, i) => (
              <Opcion
                key={v}
                className="min-h-[48px] justify-center text-center"
                onClick={() => {
                  setR(i);
                  sumar(XP_RETO);
                }}
              >
                {v}
              </Opcion>
            ))}
          </div>
        </>
      ) : (
        <div className="gj-revela mt-3">
          <Respuesta>
            {r === 2 ? '¡Exacto! ' : 'Fue más: '}En 2026 <strong className="text-[#F1F5F9]">tripliqué las ventas</strong> de mi agencia. Te muestro
            lo que a mí me sirvió.
          </Respuesta>
          <ul className="mt-3 space-y-2">
            {[
              { n: 'ico-listo' as const, t: <>Te llevas mi regla: <strong>el agente prepara, tú decides</strong>.</> },
              { n: 'ico-alvaro' as const, t: <><strong>No soy un gurú</strong>: todo lo aprendí probando, y así te lo explico.</> },
            ].map((x) => (
              <li key={x.n} className="flex items-center gap-3 text-lg leading-snug text-[#F1F5F9]">
                <Pix n={x.n} e={1} />
                <span>{x.t}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

const PARA_TI: { t: string; si: boolean; ok: string; ojo: string }[] = [
  { t: 'Les escribes a tus clientes uno por uno', si: true, ok: 'Sí: es justo para ti.', ojo: 'Ojo: este sí es para ti.' },
  {
    t: 'Le tienes miedo a la IA y no la ves como un aliado',
    si: false,
    ok: 'Exacto: el taller es para quien quiere sumar la IA a su equipo.',
    ojo: 'Ojo: el taller es para quien ve la IA como una aliada; si le tienes miedo, primero hay que perderle el miedo.',
  },
  { t: 'Quieres usar IA sin saber programar', si: true, ok: 'Sí: no necesitas saber programar.', ojo: 'Ojo: este sí es para ti. No necesitas saber programar.' },
  {
    t: 'Buscas que te prometan clientes',
    si: false,
    ok: 'Exacto: no conozco tu negocio, así que eso no te lo puedo prometer.',
    ojo: 'Ojo: no conozco tu negocio, así que eso no te lo puedo prometer.',
  },
];

function RetoParaTi({ sumar }: { sumar: Sumar }) {
  const [resp, setResp] = useState<boolean[]>([]);
  const i = resp.length;
  const actual = PARA_TI[i];
  const ultima = i > 0 ? PARA_TI[i - 1] : null;
  const elegir = (si: boolean) => {
    setResp((r) => [...r, si]);
    sumar(XP_RETO / PARA_TI.length);
  };
  return (
    <>
      <Pregunta className="mt-3">{actual ? '¿Es para ti si…?' : 'Es para ti si el día no te alcanza para hacerle seguimiento a todos tus clientes.'}</Pregunta>
      {resp.length > 0 && (
        <ul className="mt-3 space-y-1.5">
          {resp.map((_, k) => (
            <li key={k} className={`gj-revela flex items-center gap-2.5 px-2.5 py-1.5 ${PARA_TI[k].si ? 'border-2 border-[#2175A1] bg-[#111A2E]' : 'border-2 border-[#1E2C48]'}`}>
              <Marca si={PARA_TI[k].si} />
              <span className={`text-base font-semibold leading-tight ${PARA_TI[k].si ? 'text-[#F1F5F9]' : 'text-[#96AAC8]'}`}>
                {PARA_TI[k].t}
                <span className="sr-only">{PARA_TI[k].si ? ': es para ti' : ': no es para ti'}</span>
              </span>
            </li>
          ))}
        </ul>
      )}
      {ultima && (
        <Respuesta className="mt-2 !text-base">{resp[i - 1] === ultima.si ? ultima.ok : ultima.ojo}</Respuesta>
      )}
      {actual && (
        <div key={i} className={`gj-revela mt-3 px-3 pb-3 pt-3 ${cajaClara}`}>
          <p className="text-center text-base font-semibold text-[#7EC1E8]" aria-hidden>
            {i + 1} de {PARA_TI.length}
          </p>
          <p className="mt-1 text-center text-[1.2rem] font-bold leading-snug text-[#F1F5F9]">…{actual.t.charAt(0).toLowerCase() + actual.t.slice(1)}</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Opcion className="justify-center" onClick={() => elegir(true)}>
              <Marca si /> Sí
            </Opcion>
            <Opcion className="justify-center" onClick={() => elegir(false)}>
              <Marca si={false} /> No
            </Opcion>
          </div>
        </div>
      )}
    </>
  );
}

// Cada par: lo de antes (IA en el navegador) y lo de después (tu agente). `agenteIzq` alterna el lado para que sea un reto.
const PARES: { antes: string; despues: string; agenteIzq: boolean }[] = [
  { antes: 'Le explicas todo, cada vez', despues: 'Ya sabe quién eres', agenteIzq: false },
  { antes: 'Te da ideas', despues: 'Te deja el trabajo listo', agenteIzq: true },
  { antes: 'Tú haces todo', despues: 'Prepara; tú decides', agenteIzq: false },
];

function RetoAntes({ sumar }: { sumar: Sumar }) {
  const [resp, setResp] = useState<(boolean | null)[]>(PARES.map(() => null));
  const listos = resp.filter((r) => r !== null).length;
  const aciertos = resp.filter((r) => r === true).length;
  return (
    <>
      <div className="mt-3 flex items-end justify-center gap-2" aria-hidden>
        <div className="flex flex-col items-center">
          <Pix n="antes" e={1} />
          <span className="mt-1 text-base font-semibold text-[#96AAC8]">IA en el navegador</span>
        </div>
        <ArrowRight className="mb-9 h-6 w-6 shrink-0 text-[#5FB2DD]" />
        <div className="flex flex-col items-center">
          <Pix n="despues" e={1} />
          <span className="mt-1 text-base font-semibold text-[#7EC1E8]">Tu agente</span>
        </div>
      </div>
      <Pregunta className="mt-3">En cada fila, toca lo que hace tu agente</Pregunta>
      <div className="mt-3 space-y-2.5">
        {PARES.map((p, k) => {
          const r = resp[k];
          const lados = p.agenteIzq ? [p.despues, p.antes] : [p.antes, p.despues];
          return (
            <div key={p.antes} className="grid grid-cols-2 gap-2">
              {lados.map((t) => {
                const esAgente = t === p.despues;
                const estado: EstadoOpcion = r === null ? 'normal' : esAgente ? 'elegida' : 'apagada';
                return (
                  <Opcion
                    key={t}
                    estado={estado}
                    className="min-h-[60px] justify-center !gap-1.5 px-2 text-center !text-base"
                    onClick={() => {
                      if (r !== null) return;
                      setResp((v) => v.map((x, j) => (j === k ? esAgente : x)));
                      // 5 + 5 + 10: el último par completa los 20 XP del reto.
                      sumar(listos === PARES.length - 1 ? XP_RETO - 5 * (PARES.length - 1) : 5);
                    }}
                  >
                    {r !== null && esAgente && <Marca si />}
                    <span>
                      {t}
                      {r !== null && <span className="sr-only">{esAgente ? ' (tu agente)' : ' (antes)'}</span>}
                    </span>
                  </Opcion>
                );
              })}
            </div>
          );
        })}
      </div>
      {listos === PARES.length && (
        <Respuesta className="mt-3">
          {aciertos === PARES.length ? '¡Las tres! ' : ''}Con tu agente en tu computador, ya sabe quién eres y te deja el trabajo listo.
        </Respuesta>
      )}
    </>
  );
}

const LOGRAS: { n: NombrePixel; t: string }[] = [
  { n: 'ico-carpeta', t: 'Tu agente funcionando en tu computador' },
  { n: 'ico-contexto', t: 'Un agente que ya conoce tu negocio' },
  { n: 'ico-mensajes', t: '3 mensajes listos para conseguir clientes' },
  { n: 'ico-mapa', t: 'Tu plan para que trabaje solo' },
];

function RetoLogras({ sumar }: { sumar: Sumar }) {
  const [r, setR] = useState<number | null>(null);
  return (
    <>
      <Pregunta className="mt-3">{r === null ? '¿Cuál quieres primero? Toca uno.' : 'Buena elección. En 45 minutos te llevas los cuatro.'}</Pregunta>
      <ul className="mt-3 grid grid-cols-2 gap-2.5">
        {LOGRAS.map((x, i) => (
          <li key={x.n}>
            <Opcion
              estado={r === null ? 'normal' : i === r ? 'elegida' : 'normal'}
              pulsada={r === i}
              className="relative h-full flex-col !items-center justify-start !gap-1 px-2 pb-2.5 pt-3 text-center !text-base"
              onClick={() => {
                if (r === null) sumar(XP_RETO);
                setR(i);
              }}
            >
              {r !== null && (
                <span className="gj-revela absolute -right-1.5 -top-1.5">
                  <Marca si />
                </span>
              )}
              <Pix n={x.n} e={1.5} />
              <span>{x.t}</span>
            </Opcion>
          </li>
        ))}
      </ul>
      {r !== null && <Respuesta className="mt-3">En el taller los armamos juntos, paso a paso.</Respuesta>}
    </>
  );
}

const KIT: { n: NombrePixel; t: string; hace: boolean }[] = [
  { n: 'ico-compu', t: 'Computador Mac o Windows', hace: true },
  { n: 'ico-sincodigo', t: 'Saber programar', hace: false },
  { n: 'ico-app', t: 'App de Claude o ChatGPT', hace: true },
  { n: 'ico-idea', t: 'Mente abierta a nuevas tecnologías', hace: true },
];

function RetoNecesitas({ sumar }: { sumar: Sumar }) {
  const [tocados, setTocados] = useState<number[]>([]);
  const [ultimo, setUltimo] = useState<number | null>(null);
  const completo = KIT.every((k, i) => !k.hace || tocados.includes(i));
  return (
    <>
      <Pregunta className="mt-3">Arma tu kit: toca lo que necesitas para el taller</Pregunta>
      <ul className="mt-3 grid grid-cols-2 gap-2.5">
        {KIT.map((k, i) => {
          const tocado = tocados.includes(i);
          return (
            <li key={k.n}>
              <Opcion
                estado={!tocado ? 'normal' : k.hace ? 'elegida' : 'apagada'}
                pulsada={tocado}
                className="relative h-full flex-col !items-center justify-start !gap-1 px-2 pb-2.5 pt-3 text-center !text-base"
                onClick={() => {
                  setUltimo(i);
                  if (tocado) return;
                  setTocados((t) => [...t, i]);
                  sumar(XP_RETO / KIT.length);
                }}
              >
                {tocado && (
                  <span className="gj-revela absolute -right-1.5 -top-1.5">
                    <Marca si={k.hace} />
                  </span>
                )}
                <span className="flex h-[54px] items-center">
                  <Pix n={k.n} e={k.n === 'ico-compu' ? 1.25 : 1.5} />
                </span>
                <span className={!tocado || k.hace ? '' : 'line-through'}>{k.t}</span>
              </Opcion>
            </li>
          );
        })}
      </ul>
      {ultimo !== null && !KIT[ultimo].hace ? (
        <Respuesta className="mt-3">No hace falta: lo armamos sin escribir código.</Respuesta>
      ) : completo ? (
        <Respuesta className="mt-3">¡Kit listo! Para armarlo en vivo necesitas un plan pago de Claude o ChatGPT; sin él, miras y lo armas después.</Respuesta>
      ) : (
        <p className="mt-3 text-center text-base leading-snug text-[#96AAC8]">Ojo: uno de los cuatro no hace falta.</p>
      )}
    </>
  );
}

// Orden real de la agenda (los minutos son los de la landing).
const AGENDA: { m: string; n: NombrePixel; t: string }[] = [
  { m: '0', n: 'ico-pregunta', t: 'Ves qué tareas te puede quitar de encima' },
  { m: '5', n: 'ico-carpeta', t: 'Tu agente queda instalado en tu computador' },
  { m: '15', n: 'ico-contexto', t: 'Le enseñas tu negocio una sola vez' },
  { m: '30', n: 'ico-mensajes', t: 'Sales con 3 mensajes listos' },
  { m: '40', n: 'ico-mapa', t: 'Sabes cómo hacer que trabaje solo' },
  { m: '45', n: 'ico-chat', t: '15 minutos para tus preguntas' },
];
// Reto: tres pasos desordenados; el orden correcto es instalar → enseñar → mensajes.
const ORDENAR = [
  { t: 'Le enseñas tu negocio', pos: 1 },
  { t: 'Sales con 3 mensajes listos', pos: 2 },
  { t: 'Instalas tu agente', pos: 0 },
];

function RetoAgenda({ sumar }: { sumar: Sumar }) {
  const [orden, setOrden] = useState<number[]>([]);
  const listo = orden.length === ORDENAR.length;
  const bien = listo && orden.every((k, i) => ORDENAR[k].pos === i);
  return (
    <>
      {!listo ? (
        <>
          <p className="mt-1 text-center font-serif text-[1.35rem] leading-tight text-[#F1F5F9]">+ 15 de preguntas</p>
          <Pregunta className="mt-3">Ordena tu tarde: toca los pasos en el orden en que pasan</Pregunta>
          <div className="mt-3 space-y-2.5">
            {ORDENAR.map((p, k) => {
              const n = orden.indexOf(k);
              return (
                <Opcion
                  key={p.t}
                  estado={n >= 0 ? 'elegida' : 'normal'}
                  pulsada={n >= 0}
                  onClick={() => {
                    if (n >= 0) return;
                    const nuevo = [...orden, k];
                    setOrden(nuevo);
                    if (nuevo.length === ORDENAR.length) sumar(XP_RETO);
                  }}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center border-2 text-lg font-bold ${
                      n >= 0 ? 'border-[#5FB2DD] bg-[#5FB2DD] text-[#070B18]' : 'border-[#1E2C48] text-[#96AAC8]'
                    }`}
                  >
                    {n >= 0 ? n + 1 : '?'}
                  </span>
                  {p.t}
                </Opcion>
              );
            })}
          </div>
          {orden.length > 0 && (
            <button type="button" onClick={() => setOrden([])} className="mx-auto mt-3 block min-h-[44px] px-3 text-base text-[#96AAC8] underline underline-offset-4">
              Empezar de nuevo
            </button>
          )}
        </>
      ) : (
        <div className="gj-revela">
          <Respuesta className="mt-2">{bien ? '¡En orden! Así usamos la hora:' : 'Casi. Así va la hora:'}</Respuesta>
          <ol className="relative mt-3">
            <span
              aria-hidden
              className="absolute bottom-5 left-[66px] top-5 w-[4px]"
              style={{ backgroundImage: 'linear-gradient(#2175A1 0 10px,transparent 10px 16px)', backgroundSize: '4px 16px' }}
            />
            {AGENDA.map((a, k) => (
              <li key={a.m} className="relative flex items-center gap-2.5 py-1">
                <span className="w-[36px] shrink-0 text-right text-lg font-bold tabular-nums text-[#7EC1E8]">{a.m}&#8242;</span>
                <span className={`relative z-10 flex h-[44px] w-[44px] shrink-0 items-center justify-center ${k === AGENDA.length - 1 ? cajaClara : caja}`}>
                  <Pix n={a.n} e={1} />
                </span>
                <span className="text-base font-semibold leading-tight text-[#F1F5F9]">{a.t}</span>
              </li>
            ))}
          </ol>
          <p className="mt-2 text-center text-base text-[#96AAC8]">Miércoles 16-dic · partimos a las 17:00 (Chile)</p>
        </div>
      )}
    </>
  );
}

// ---------- confeti del final (decorativo, posiciones fijas para que el servidor y el navegador dibujen lo mismo) ----------

const CONFETI = [6, 14, 23, 31, 40, 48, 57, 65, 73, 82, 90, 96].map((x, i) => ({
  x,
  d: (i % 4) * 0.12 + (i % 3) * 0.07,
  c: ['#5FB2DD', '#7EC1E8', '#FFC850', '#F1F5F9', '#2175A1', '#5FB2DD'][i % 6],
}));

// ---------- guía ----------

export default function GuiaTaller() {
  const [paso, setPaso] = useState(0);
  const [xpPor, setXpPor] = useState<Partial<Record<IdPantalla, number>>>({});
  const [pop, setPop] = useState<{ n: number; k: number } | null>(null);
  const [vieneDe, setVieneDe] = useState<number | null>(null);
  const [inscrito, setInscrito] = useState(false);
  const xpRef = useRef(xpPor);
  const montado = useRef(false);
  const perfil = usePerfil();

  const id = PANTALLAS[paso];
  const xp = Object.values(xpPor).reduce((a, b) => a + (b ?? 0), 0);
  const esFinal = paso === ULTIMA;

  const sumarEn = useCallback((p: IdPantalla) => {
    return (n: number) => {
      const antes = xpRef.current[p] ?? 0;
      const gana = Math.max(0, Math.min(XP_RETO, antes + n) - antes);
      if (!gana) return;
      xpRef.current = { ...xpRef.current, [p]: antes + gana };
      setXpPor(xpRef.current);
      setPop({ n: gana, k: Date.now() });
    };
  }, []);

  // Al cambiar de pantalla: foco al título (lectores de pantalla y teclado) y un «paso» en el hilo de Slack de la visita
  // (solo en villelab.com; en localhost no sale nada) para ver en qué pantalla se cae la gente.
  useEffect(() => {
    if (!montado.current) {
      montado.current = true;
      return;
    }
    document.getElementById(`gj-t-${PANTALLAS[paso]}`)?.focus({ preventScroll: true });
    document.getElementById('gj-cuerpo')?.scrollTo({ top: 0 });
    registrarEvento('paso', { detalle: `juego ${paso}/${ULTIMA} · ${PANTALLAS[paso]}` });
  }, [paso]);

  const ir = (n: number) => setPaso(Math.max(0, Math.min(ULTIMA, n)));
  const saltar = () => {
    setVieneDe(paso);
    registrarEvento('paso', { detalle: `juego · saltó al formulario desde ${id}` });
    ir(ULTIMA);
  };
  const volver = () => {
    const a = vieneDe ?? ULTIMA - 1;
    setVieneDe(null);
    ir(a);
  };

  return (
    <div className="gj-fondo flex h-full flex-col">
      <h1 className="sr-only">Taller en vivo «Arma tu agente»: miércoles 16-dic, 17:00 (Chile), por YouTube Live, sin costo</h1>
      {/* Barra de progreso + XP + salida directa al formulario */}
      <header className="shrink-0">
        <div
          className="gj-progreso"
          role="progressbar"
          aria-label="Avance de la guía"
          aria-valuemin={0}
          aria-valuemax={ULTIMA}
          aria-valuenow={paso}
        >
          <span style={{ width: `${(paso / ULTIMA) * 100}%` }} />
        </div>
        <div className="mx-auto flex h-11 w-full max-w-[480px] items-center justify-between px-4">
          <span className="relative flex items-center gap-1.5 text-base font-bold text-[#F1F5F9]">
            <Estrella />
            <span key={`n${pop?.k ?? 0}`} className={`inline-block tabular-nums ${pop ? 'gj-xp-salta' : ''}`}>
              {xp}
            </span>
            <span>XP</span>
            {pop && (
              <span key={`p${pop.k}`} className="gj-xp-pop absolute left-[calc(100%+6px)] whitespace-nowrap text-[#FFC850]" aria-hidden>
                +{pop.n}
              </span>
            )}
            <span className="sr-only" aria-live="polite">
              {pop ? `Ganaste ${pop.n} XP. Llevas ${xp}.` : ''}
            </span>
          </span>
          {esFinal ? (
            <button type="button" onClick={volver} className="flex min-h-[44px] items-center gap-1 px-1 text-base text-[#96AAC8] underline underline-offset-4 hover:text-[#F1F5F9]">
              <ArrowLeft className="h-4 w-4" aria-hidden />
              Volver
            </button>
          ) : (
            <button type="button" onClick={saltar} className="min-h-[44px] px-1 text-base text-[#96AAC8] underline underline-offset-4 hover:text-[#F1F5F9]">
              Saltar e inscribirme
            </button>
          )}
        </div>
      </header>

      <div id="gj-cuerpo" className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain">
        {/* 0 · INICIO: hook */}
        <Pantalla id="inicio" activa={id === 'inicio'} titulo="Arma tu agente: Taller en vivo">
          <div className="flex flex-col items-center text-center">
            <SaludoPerfil />
            <p className="text-[1.05rem] font-semibold leading-snug text-[#7EC1E8] [text-wrap:balance]">
              ¿Les escribes a tus potenciales clientes uno por uno, a mano?
            </p>
            <p className="mt-3" aria-hidden>
              <PixelTexto texto={'ARMA TU\n*AGENTE*'} bloque={7} max={312} />
            </p>
            <p className="mt-2 font-serif text-[1.45rem] leading-tight text-[#F1F5F9]">en vivo, en 45 minutos</p>
            <p className="mt-1 text-base leading-snug text-[#F1F5F9]/85">
              Miércoles 16-dic · 17:00 (Chile)
              <br />
              Sin costo · por YouTube Live
            </p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/taller16/hero-animado.gif"
              width={236}
              height={156}
              alt="El avatar pixel de Álvaro con el pulgar arriba y su robot asistente trayéndole el trabajo listo"
              fetchPriority="high"
              className="gj-hero-img mt-3 block"
            />
            <p className="mt-2 text-base text-[#96AAC8]">
              Recórrelo en 2 minutos: {RETOS} retos cortos y sumas XP.
            </p>
          </div>
        </Pantalla>

        <Pantalla id="soluciona" activa={id === 'soluciona'} titulo="¿Qué te soluciona tu agente?" pixel={'¿QUÉ TE *SOLUCIONA*?'}>
          <RetoSoluciona sumar={sumarEn('soluciona')} />
        </Pantalla>

        <Pantalla id="acompana" activa={id === 'acompana'} titulo="Quién te acompaña: Álvaro Villena" pixel={'QUIÉN TE *ACOMPAÑA*'}>
          <RetoAcompana sumar={sumarEn('acompana')} />
        </Pantalla>

        <Pantalla id="para-ti" activa={id === 'para-ti'} titulo="¿Es para ti?" pixel={'¿ES PARA *TI*?'}>
          <RetoParaTi sumar={sumarEn('para-ti')} />
        </Pantalla>

        <Pantalla id="antes" activa={id === 'antes'} titulo="Antes y después" pixel={'ANTES Y *DESPUÉS*'}>
          <RetoAntes sumar={sumarEn('antes')} />
        </Pantalla>

        <Pantalla id="logras" activa={id === 'logras'} titulo="Lo que logras en 45 minutos" pixel={'LO QUE *LOGRAS*'}>
          <RetoLogras sumar={sumarEn('logras')} />
        </Pantalla>

        <Pantalla id="necesitas" activa={id === 'necesitas'} titulo="Qué necesitas" pixel={'QUÉ *NECESITAS*'}>
          <RetoNecesitas sumar={sumarEn('necesitas')} />
        </Pantalla>

        <Pantalla id="agenda" activa={id === 'agenda'} titulo="45 minutos y 15 de preguntas" pixel={'45 *MINUTOS*'}>
          <RetoAgenda sumar={sumarEn('agenda')} />
        </Pantalla>

        {/* FINAL: nivel desbloqueado + formulario */}
        <Pantalla id="final" activa={esFinal} titulo="¡Nivel desbloqueado! Reserva tu lugar" pixel={'NIVEL *DESBLOQUEADO*'}>
          {esFinal && (
            <div className="gj-confeti" aria-hidden>
              {CONFETI.map((c, i) => (
                <i key={i} style={{ left: `${c.x}%`, background: c.c, animationDelay: `${c.d}s` }} />
              ))}
            </div>
          )}
          <div className="mt-2 flex items-center justify-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/taller16/celebran-animado.gif"
              width={236}
              height={156}
              alt=""
              aria-hidden
              style={{ imageRendering: 'pixelated' }}
              className="gj-celebra-grande"
            />
            <span className="gj-celebra-chica gj-solo-alto">
              <Pix n="ico-robot" e={1} />
            </span>
            <p className="flex items-center gap-1.5 text-lg font-bold text-[#F1F5F9]">
              <Estrella />
              {xp > 0 ? `${xp} XP` : 'Taller sin costo'}
            </p>
          </div>
          {!inscrito && (
            <>
              <p className="mt-2 text-center font-serif text-[1.3rem] leading-tight text-[#F1F5F9] [text-wrap:balance]">
                Si llegaste hasta aquí, gracias. <span className="text-[#7EC1E8]">Cuéntame qué te parece.</span>
              </p>
              <p className="mt-1 text-center text-base text-[#96AAC8]">Miércoles 16-dic · 17:00 (Chile)</p>
            </>
          )}
          <div className="mt-3">
            <FormularioJuego xp={xp} perfil={perfil} onListo={() => setInscrito(true)} />
          </div>
        </Pantalla>
      </div>

      {/* Botones grandes abajo */}
      {!esFinal && (
        <footer className="mx-auto flex w-full max-w-[480px] shrink-0 items-center gap-3 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-2">
          {paso > 0 && (
            <button
              type="button"
              onClick={() => ir(paso - 1)}
              aria-label="Volver a la pantalla anterior"
              className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border-2 border-[#1E2C48] bg-[#111A2E] text-[#F1F5F9] hover:border-[#5FB2DD] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F1F5F9]/80"
            >
              <ArrowLeft className="h-6 w-6" aria-hidden />
            </button>
          )}
          <button
            type="button"
            onClick={() => ir(paso + 1)}
            className="inline-flex min-h-[56px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FF3D8B] px-4 text-[1.2rem] font-bold text-[#070B18] shadow-[0_8px_24px_-8px_rgba(255,61,139,.7)] transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F1F5F9]/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070B18]"
          >
            {paso === 0 ? 'Empezar' : paso === ULTIMA - 1 ? 'Desbloquear mi nivel' : 'Siguiente'}
            <ArrowRight className="h-6 w-6" aria-hidden />
          </button>
        </footer>
      )}
    </div>
  );
}
