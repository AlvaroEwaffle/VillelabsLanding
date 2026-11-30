'use client';

import { useRef, type ReactNode } from 'react';
import { useAparecer, useArmado } from '@/lib/productos/aparecer';

// Envoltorios de movimiento de /curso-por-correo. Sin JS o con reduced-motion todo se ve quieto y completo.
export function Aparece({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useAparecer(ref);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function Armado({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useArmado(ref);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
