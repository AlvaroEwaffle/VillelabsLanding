// Piezas pixel del diagnóstico «Arma tu agente» (borrador 8-dic-2026). Mismo lenguaje visual que la landing del Taller
// (app/inscripcion-taller/page.tsx): sprites de public/taller16/ a escala entera, cajas de borde recto con sombra dura y la paleta
// exacta del Paso 0 (~/.claude/marca-alvaro/GUIA-COLOR-MARCA.md).

import { PIXEL } from '../../inscripcion-taller/taller16';
import type { Icono, Semaforo } from './preguntas';

// Caja pixel: borde recto + sombra dura desplazada (sin esquinas redondeadas). Iguales a las de la landing.
export const caja = 'border-2 border-[#1E2C48] bg-[#111A2E] shadow-[4px_4px_0_#1E2C48]';
export const cajaClara = 'border-2 border-[#5FB2DD] bg-[#111A2E] shadow-[4px_4px_0_#2175A1]';

export const claseBoton =
  'inline-flex min-h-[60px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FF3D8B] px-5 text-[1.2rem] font-bold text-[#070B18] shadow-[0_8px_24px_-8px_rgba(255,61,139,.7)] transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070B18] disabled:cursor-not-allowed disabled:opacity-60';

/** Billete pixel (Finanzas): no hay sprite de plata en public/taller16/, así que se dibuja aquí con la paleta. 18×12. */
function Billete({ e }: { e: number }) {
  const W = 18;
  const H = 12;
  // óvalo blanco al centro (filas 2–9) y el signo $ en Marino 3
  const ovalo: [number, number, number][] = [
    [2, 7, 4],
    [3, 6, 6],
    [4, 6, 6],
    [5, 6, 6],
    [6, 6, 6],
    [7, 6, 6],
    [8, 6, 6],
    [9, 7, 4],
  ];
  const signo = ['.1.', '111', '1..', '111', '..1', '111', '.1.'];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={36 * e} height={24 * e} shapeRendering="crispEdges" aria-hidden className="block">
      <rect x={0} y={0} width={W} height={H} fill="#2175A1" />
      <rect x={1} y={1} width={W - 2} height={H - 2} fill="#5FB2DD" />
      <rect x={2} y={2} width={1} height={1} fill="#F1F5F9" />
      <rect x={W - 3} y={H - 3} width={1} height={1} fill="#F1F5F9" />
      {ovalo.map(([y, x, w]) => (
        <rect key={y} x={x} y={y} width={w} height={1} fill="#F1F5F9" />
      ))}
      {signo.flatMap((f, r) =>
        [...f].map((v, k) => (v === '1' ? <rect key={`${r}-${k}`} x={7 + k} y={3 + r} width={1} height={1} fill="#1E2C48" /> : null)),
      )}
    </svg>
  );
}

/** Ícono pixel a escala entera (1, 1,5 o 2 → 2×, 3× o 4× en un celular de densidad 2), sin suavizar. */
export function Pix({ n, e = 1, alt = '', className = '' }: { n: Icono; e?: number; alt?: string; className?: string }) {
  if (n === 'plata') return <Billete e={e} />;
  const [w, h] = PIXEL[n];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/taller16/${n}.png`}
      width={w * e}
      height={h * e}
      alt={alt}
      aria-hidden={alt ? undefined : true}
      decoding="async"
      style={{ imageRendering: 'pixelated' }}
      className={`block ${className}`}
    />
  );
}

/** Check pixel rosa (o cruz gris si falta). */
export function Check({ no = false, size = 21 }: { no?: boolean; size?: number }) {
  const filas = no ? ['1...1', '.1.1.', '..1..', '.1.1.', '1...1'] : ['....1', '...11', '1.11.', '111..', '.1...'];
  return (
    <svg viewBox="0 0 7 7" width={size} height={size} shapeRendering="crispEdges" aria-hidden className="shrink-0">
      <rect x={0} y={0} width={7} height={7} fill={no ? '#1E2C48' : '#FF3D8B'} />
      {filas.flatMap((f, r) =>
        [...f].map((v, k) =>
          v === '1' ? <rect key={`${r}-${k}`} x={k + 1} y={r + 1} width={1} height={1} fill={no ? '#96AAC8' : '#F1F5F9'} /> : null,
        ),
      )}
    </svg>
  );
}

/** Franja punteada de las portadas (Azul profundo, Marino, Azul cielo). */
export function Franja({ className = '' }: { className?: string }) {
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

/**
 * Semáforo pixel: tres luces (arriba Por preparar, al medio Casi, abajo Listo). La paleta del Paso 0 no tiene verde ni rojo, así
 * que Listo = Azul cielo, Casi = Amarillo (detalle chico) y Por preparar = Rosa. Las apagadas van en Marino 3.
 */
export function SemaforoPixel({ estado, escala = 4 }: { estado: Semaforo; escala?: number }) {
  const luces: { k: Semaforo; c: string }[] = [
    { k: 'por-preparar', c: '#FF3D8B' },
    { k: 'casi', c: '#FFC850' },
    { k: 'listo', c: '#5FB2DD' },
  ];
  return (
    <svg viewBox="0 0 14 36" width={14 * escala} height={36 * escala} shapeRendering="crispEdges" aria-hidden className="block shrink-0">
      <rect x={0} y={0} width={14} height={36} fill="#1E2C48" />
      <rect x={1} y={1} width={12} height={34} fill="#111A2E" />
      {luces.map((l, i) => {
        const y = 3 + i * 11;
        const on = l.k === estado;
        return (
          <g key={l.k}>
            {on && <rect x={2} y={y - 1} width={10} height={10} fill={l.c} opacity={0.25} />}
            <rect x={3} y={y} width={8} height={8} fill={on ? l.c : '#1E2C48'} />
            {on && <rect x={4} y={y + 1} width={2} height={2} fill="#F1F5F9" opacity={0.85} />}
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Barra de skill de la ficha (Álvaro, 8-dic 12:51): 10 segmentos, uno por cada 10 %. Rosa = el área que conviene entrenar primero,
 * Azul cielo = las demás. Los segmentos se encienden uno tras otro al abrir (sin animación con «reducir movimiento»).
 */
export function BarraSkill({ pct, destacada }: { pct: number; destacada: boolean }) {
  const llenos = Math.round(pct / 10);
  return (
    <div className="flex gap-[3px]" aria-hidden>
      {Array.from({ length: 10 }, (_, i) => {
        const on = i < llenos;
        return (
          <span
            key={i}
            className={`h-[12px] flex-1 ${on ? 'diag-seg' : ''}`}
            style={{
              background: on ? (destacada ? '#FF3D8B' : '#5FB2DD') : '#1E2C48',
              animationDelay: on ? `${120 + i * 45}ms` : undefined,
            }}
          />
        );
      })}
    </div>
  );
}
