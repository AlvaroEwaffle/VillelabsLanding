'use client';

import { useSyncExternalStore } from 'react';
import { ArrowRight } from 'lucide-react';
import { TALLER } from '@/lib/productos/taller';
import { medirToque } from './medicion';
import TextoExp25 from './Exp25';
import { EXP25_BOTON, EXP25_NOTA, NOTA_GRUPO } from './textos';

// Botón al grupo del taller (ver app/lista/page.tsx). EXP-24 (19-nov-2026): hay hasta tres (1 en la pantalla 1, 2 y 3
// en la cola de B); cada toque se mide con su posición («lista · v=B · botón 2 · src=…»).
//
// 19-nov-2026 (audit «nadie llegó al grupo», ~/.claude/marca-alvaro/embudo/2026-11-19-audit-grupo.md): sin redirección
// automática; el botón es el único camino, con un toque real de la persona. El aviso sale con sendBeacon en el mismo
// toque y sin preventDefault: la navegación no espera a nada.
// Dentro del navegador de Instagram/Facebook se muestra la ayuda de los tres puntos bajo cada botón.

// Navegador interno de Instagram o Facebook. En el HTML estático (servidor) es false; en el cliente se lee del UA.
const sinSuscripcion = () => () => {};
function esAppMeta(): boolean {
  try {
    return /Instagram|FBAN|FBAV/.test(navigator.userAgent);
  } catch {
    return false;
  }
}

export default function IrAlGrupo({ boton, nota = false, className = 'mt-4' }: { boton: 1 | 2 | 3; nota?: boolean; className?: string }) {
  const enAppMeta = useSyncExternalStore(sinSuscripcion, esAppMeta, () => false);

  return (
    <div id={`boton-${boton}`} className={className}>
      <a
        href={TALLER.grupo}
        onClick={() => medirToque(boton)}
        // Texto de ~19 px en negrita (18,7 px a 360 de ancho): con blanco sobre el rosa de la marca (3,3:1) cumple AA de texto
        // grande. En pantallas de 320 px baja a ~17 px para que entre en una línea.
        className="inline-flex min-h-[56px] w-full cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#FF3D8B] px-3 text-[length:clamp(16px,5.2vw,19px)] font-bold text-white shadow-rosa transition-colors duration-200 hover:bg-[#ff5c9f] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/70"
      >
        <TextoExp25 a="Entrar al grupo de WhatsApp " b={`${EXP25_BOTON} `} />
        <ArrowRight className="h-5 w-5" aria-hidden />
      </a>
      {nota && (
        <p className="mt-2 text-center text-sm text-slate-300">
          <TextoExp25 a={NOTA_GRUPO} b={EXP25_NOTA} />
        </p>
      )}
      {enAppMeta && (
        <p className="mt-2 text-center text-sm text-slate-200">
          ¿No se abre WhatsApp? Toca los tres puntos de arriba a la derecha y elige abrir en el navegador.
        </p>
      )}
    </div>
  );
}
