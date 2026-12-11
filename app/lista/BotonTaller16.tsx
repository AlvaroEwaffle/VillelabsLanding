'use client';

import { ArrowRight } from 'lucide-react';
import { linkTaller16 } from '@/lib/productos/taller';
import { medirToque } from './medicion';

// 10-dic-2026 (OK del usuario en el chat): botón de /lista al Taller en vivo del mié 16-dic, cuya inscripción vive en
// armatuagente.cl. El href va fijo en el HTML estático (un toque antes de que cargue el JS igual llega bien) y el toque se mide
// con medirToque, sin preventDefault: la navegación no espera a nada.

const CLASES =
  'inline-flex min-h-[56px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#FF3D8B] px-4 text-[length:clamp(16px,5.2vw,19px)] font-bold text-white shadow-[0_8px_28px_rgba(255,61,139,0.35)] transition-colors duration-200 hover:bg-[#ff5c9f] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/70';

export default function BotonTaller16({ boton, className = '' }: { boton: 1 | 2; className?: string }) {
  return (
    <div className={className}>
      <a href={linkTaller16(boton === 1 ? 'lista' : 'lista-fin')} onClick={() => medirToque(boton)} className={`${CLASES}${boton === 1 ? ' lista-brillo' : ''}`}>
        Reserva tu lugar sin costo
        <ArrowRight className="h-5 w-5" aria-hidden />
      </a>
      <p className="mt-2 text-center text-[13px] text-slate-400">La inscripción está en armatuagente.cl</p>
    </div>
  );
}
