'use client';

import { useSyncExternalStore } from 'react';
import { ArrowRight } from 'lucide-react';
import { EXP22 } from '@/lib/productos/esqueleto/exp22';
import { leerUtm } from '@/lib/productos/utm';
import { TALLER, linkTaller16 } from '@/lib/productos/taller';

// Franja del taller en vivo (18-nov-2026, propuesta del embudo-analista): salida a /lista para quien prefiere armarlo en
// vivo y no solo. Sin precio. Cambio común a A y B de EXP-19 (y desde el 18-nov de EXP-22), detrás de TALLER.franjaEsqueleto (lib/productos/taller.ts).
// src = esq-<utm_content> o, sin anuncio, esq-<variante>; en el resultado, esq-fin-<…>, para separar las dos posiciones.
// 10-dic-2026 (OK del usuario en el chat): el taller del 2-dic ya pasó. La franja invita al Taller en vivo del mié 16-dic 17:00
// (YouTube Live, sin costo) y lleva a armatuagente.cl/?src=esqueleto (portada) o ?src=esqueleto-fin (resultado). Antes: /lista.

const sinSuscripcion = () => () => {};
function conParametroQa(): boolean {
  try {
    return new URLSearchParams(window.location.search).get('taller') === '1';
  } catch {
    return false;
  }
}

/** ¿Se muestra la franja? El flag manda; con el flag apagado, `?taller=1` la muestra solo a esa visita (QA). */
export function useFranjaTaller(): boolean {
  return useSyncExternalStore(
    sinSuscripcion,
    () => TALLER.franjaEsqueleto || conParametroQa(),
    () => TALLER.franjaEsqueleto,
  );
}

/** src del clic, calculado al tocar (la variante y el anuncio ya están en la página). */
function hrefAlTocar(prefijo: string): string {
  try {
    const origen = leerUtm().utm_content || EXP22.variante() || '';
    return linkTaller16(origen ? `${prefijo}-${origen}` : prefijo);
  } catch {
    return linkTaller16(prefijo);
  }
}

export default function FranjaTaller({ lugar, className = '' }: { lugar: 'portada' | 'fin'; className?: string }) {
  const visible = useFranjaTaller();
  const prefijo = lugar === 'fin' ? 'esqueleto-fin' : 'esqueleto';

  if (!visible) return null;
  return (
    <aside aria-label="Taller en vivo" className={`rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5 ${className}`}>
      <p className="text-base text-slate-200">
        ¿Prefieres armarlo en vivo? Taller en vivo «Paso 0: arma tu agente» el miércoles 16 de diciembre a las 17:00 (Chile), por
        YouTube Live y sin costo.
      </p>
      <a
        href={linkTaller16(prefijo)}
        onClick={(e) => {
          e.currentTarget.href = hrefAlTocar(prefijo);
        }}
        className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 px-5 text-base font-medium text-[#5fb2dd] transition hover:border-[#5fb2dd] hover:text-white"
      >
        Reserva tu lugar <ArrowRight className="h-4 w-4" aria-hidden />
      </a>
    </aside>
  );
}
