import { Quote } from 'lucide-react';
import { TESTIMONIOS } from '@/lib/testimonios';

// Testimonios de clientes en /lista (26-nov-2026, Álvaro 12:40: «mete algunos testimonios de la portada entremedio en lista»).
// Mismas citas de la portada, tal cual (fuente única: lib/testimonios.ts). Solo clientes: sin colegas de LinkedIn. 27-nov-2026 (Álvaro por WA
// 13:08: «no puede ir como médica a secas, debe tener un nombre y logo, sino parece falso»): nombre + logo como en la portada, y el
// `rubro` debajo del nombre (reemplaza la regla del 26-nov de atribuir solo con el rubro). Van en los dos estados
// (antes y después de abrir). En escritorio, una tarjeta ancha o dos columnas. Entran con la animación suave de AnimarLista.

function Tarjeta({ nombre, ancha }: { nombre: string; ancha: boolean }) {
  const x = TESTIMONIOS.find((t) => t.nombre === nombre && t.tipo === 'cliente');
  if (!x || x.tipo !== 'cliente') return null;
  return (
    <div className="h-full">
      <figure className={`flex h-full flex-col rounded-3xl border border-white/15 bg-[#0b1324] p-5 ${ancha ? 'md:p-8' : 'md:p-6'}`}>
        <Quote className="h-6 w-6 text-[#FF3D8B]" aria-hidden />
        <blockquote className={`mt-2 flex-1 text-[17px] leading-snug text-slate-100 ${ancha ? 'md:text-[1.35rem] md:leading-snug' : ''}`}>
          «{x.cita}»
        </blockquote>
        <figcaption className="mt-4 flex items-center gap-3">
          <span className="flex h-12 w-24 shrink-0 items-center justify-center rounded-xl bg-white p-1.5">
            {x.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={x.logo.src} alt={`Logo de ${x.nombre}`} width={x.logo.w} height={x.logo.h} loading="lazy" decoding="async" className="max-h-full w-auto max-w-full object-contain" />
            ) : (
              <span className="text-center text-sm font-semibold leading-tight text-[#0f172a]">{x.nombre}</span>
            )}
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block text-base font-semibold text-white">{x.nombre}</span>
            {x.rubro && <span className="mt-0.5 block text-sm text-slate-300">{x.rubro}</span>}
          </span>
        </figcaption>
      </figure>
    </div>
  );
}

export default function Testimonios({ nombres, fondo = 'bg-[#0f172a]' }: { nombres: string[]; fondo?: string }) {
  const ancha = nombres.length === 1;
  return (
    <section aria-label="Lo que dicen mis clientes" className={`border-t border-white/[0.06] ${fondo}`}>
      <div className={`mx-auto max-w-sm px-4 py-10 ${ancha ? 'md:max-w-3xl' : 'md:max-w-6xl'}`}>
        <ul className={`grid gap-4 ${ancha ? '' : 'md:grid-cols-2 md:gap-6'}`}>
          {nombres.map((n, i) => (
            <li key={n} data-aparece={i}>
              <Tarjeta nombre={n} ancha={ancha} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
