'use client';

import { registrarEvento } from '@/lib/productos/eventos';
import { srcLista } from '@/lib/productos/taller';
import GrupoAvisos from '../GrupoAvisos';

// Bloque del grupo en /lista/listo (23-nov-2026). Mide el toque y el copiado por el canal de MedirListo:
//   Slack «lista/listo · grupo · src=X» | «lista/listo · copiar link · src=X» + GA4 lista_listo_grupo { src, accion }.

function medir(accion: 'grupo' | 'copiar') {
  try {
    const q = new URLSearchParams(window.location.search);
    const crudo = q.get('src');
    if (Boolean((navigator as Navigator & { webdriver?: boolean }).webdriver) || /^qa/i.test(crudo ?? '') || q.has('qa')) return;
    const src = crudo ? srcLista(crudo) : 'ad-form';
    registrarEvento('paso', { detalle: `lista/listo · ${accion === 'grupo' ? 'grupo' : 'copiar link'} · src=${src}`, exp: '', variante: '' });
    const w = window as typeof window & { gtag?: (...a: unknown[]) => void; dataLayer?: unknown[] };
    w.dataLayer = w.dataLayer ?? [];
    // eslint-disable-next-line prefer-rest-params
    w.gtag = w.gtag ?? function gtag() { w.dataLayer!.push(arguments); };
    w.gtag('event', 'lista_listo_grupo', { src, accion, send_to: 'G-8KYM943L8X', transport_type: 'beacon' });
  } catch {
    /* sin medición igual navega */
  }
}

export default function GrupoListo() {
  return <GrupoAvisos titulo="Entra al grupo de avisos del taller" alTocar={() => medir('grupo')} alCopiar={() => medir('copiar')} />;
}
