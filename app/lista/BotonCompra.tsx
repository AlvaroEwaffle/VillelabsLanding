'use client';

import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { HOTMART_TALLER, linkCompra, type ModoVenta } from './apertura';
import { medirCompra, visitaLista } from './medicion';

// Botón de compra del modo apertura (app/lista/apertura.ts). Revisor 25-nov: dos enlaces, cada uno con su link fijo en el HTML
// estático (preventa USD 19 · normal USD 37), y el CSS (.ap-pre / .ap-nor) muestra el del modo. Así un toque antes de que cargue
// el JS (navegador de Instagram) nunca lleva al checkout equivocado. Al montar y en el toque se agrega `src` de la visita; el
// toque se mide con sendBeacon, sin preventDefault: la navegación no espera a nada.

const CLASES =
  'inline-flex min-h-[56px] w-full cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#FF3D8B] px-3 text-[length:clamp(16px,5.2vw,19px)] font-bold text-white shadow-rosa transition-colors duration-200 hover:bg-[#ff5c9f] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/70';

const TEXTO: Record<ModoVenta, string> = { preventa: 'Inscribirme en la preventa', normal: 'Inscribirme al taller' };
const CLASE_MODO: Record<ModoVenta, string> = { preventa: 'ap-pre', normal: 'ap-nor' };

function Enlace({ modo }: { modo: ModoVenta }) {
  const [href, setHref] = useState<string>(HOTMART_TALLER[modo]);
  useEffect(() => {
    setHref(linkCompra(modo, visitaLista().src));
  }, [modo]);
  return (
    <a
      href={href}
      onClick={(e) => {
        e.currentTarget.href = linkCompra(modo, visitaLista().src);
        medirCompra(modo);
      }}
      className={`${CLASE_MODO[modo]} ${CLASES}`}
    >
      {TEXTO[modo]}
      <ArrowRight className="h-5 w-5" aria-hidden />
    </a>
  );
}

export default function BotonCompra({ className = 'mt-4' }: { className?: string }) {
  return (
    <div id="boton-compra" className={className}>
      <Enlace modo="preventa" />
      <Enlace modo="normal" />
    </div>
  );
}
