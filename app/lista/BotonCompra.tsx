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

function Enlace({ modo, src, brillo }: { modo: ModoVenta; src?: string; brillo: boolean }) {
  const [href, setHref] = useState<string>(HOTMART_TALLER[modo]);
  useEffect(() => {
    setHref(linkCompra(modo, src ?? visitaLista().src));
  }, [modo, src]);
  return (
    <a
      href={href}
      onClick={(e) => {
        e.currentTarget.href = linkCompra(modo, src ?? visitaLista().src);
        medirCompra(modo);
      }}
      className={`${CLASE_MODO[modo]} ${CLASES}${brillo ? ' lista-brillo' : ''}`}
    >
      {TEXTO[modo]}
      <ArrowRight className="h-5 w-5" aria-hidden />
    </a>
  );
}

// 26-nov-2026: `src` fijo para el segundo botón (sección Resultados, src=lista-resultados) e `id` propio para no repetir el ancla.
export default function BotonCompra({ className = 'mt-4', id = 'boton-compra', src }: { className?: string; id?: string; src?: string }) {
  return (
    <div id={id} className={className}>
      <Enlace modo="preventa" src={src} brillo={!src} />
      <Enlace modo="normal" src={src} brillo={!src} />
    </div>
  );
}
