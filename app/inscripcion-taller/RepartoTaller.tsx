'use client';

import { useEffect } from 'react';
import { marcarTallerB, repartirTaller } from '@/lib/productos/exp-taller';

// EXP-TALLER (10-dic-2026): A/B 50/50 entre la inscripción tradicional (A) y la gamificada (B). Ver lib/productos/exp-taller.ts.
// El reparto real lo hace el script en línea de cada page.tsx antes de pintar; esto cubre la llegada navegando dentro del sitio
// (ahí el script no corre) y avisa la variante al dataLayer. No dibuja nada.
export default function RepartoTaller({ pagina }: { pagina: 'A' | 'B' }) {
  useEffect(() => {
    if (pagina === 'A') repartirTaller();
    else marcarTallerB();
  }, [pagina]);
  return null;
}
