'use client';

import { useEffect } from 'react';
import { registrarEvento } from '@/lib/productos/eventos';
import { srcLista } from '@/lib/productos/taller';

// /lista/listo (23-nov-2026): carga medida con el mismo canal que /lista (Slack vía /api/evento, tipo «paso», 🧭, y GA4 directo a
// G-8KYM943L8X), sin herramientas nuevas. Sin `src` cuenta como «ad-form» (el formulario de Instagram del anuncio de Meta).
//   Slack → «lista/listo · src=X»   ·   GA4 → lista_listo { src }
// El texto no contiene «lista · » para que el lector de /lista (~/.claude/embudo-villelab/lista-boton.mjs) no lo cuente como carga.
// Pruebas: ?src=qa…, ?qa o navigator.webdriver no mandan nada. Va sin etiqueta de experimento (exp y variante vacíos).

const MEDICION_GA4 = 'G-8KYM943L8X';

type VentanaGtag = typeof window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  google_tag_manager?: Record<string, unknown>;
};

function ga4(evento: string, params: Record<string, unknown>) {
  try {
    const w = window as VentanaGtag;
    w.dataLayer = w.dataLayer ?? [];
    w.gtag =
      w.gtag ??
      function gtag() {
        // eslint-disable-next-line prefer-rest-params
        w.dataLayer!.push(arguments);
      };
    const enviar = () => w.gtag!('event', evento, { ...params, send_to: MEDICION_GA4 });
    if (w.google_tag_manager?.[MEDICION_GA4]) return enviar();
    let n = 0;
    const sondeo = setInterval(() => {
      n += 1;
      if (w.google_tag_manager?.[MEDICION_GA4]) {
        clearInterval(sondeo);
        enviar();
      } else if (n > 150) clearInterval(sondeo);
    }, 100);
  } catch {
    /* sin GA4 la página sigue */
  }
}

let medida = false;

export default function MedirListo() {
  useEffect(() => {
    if (medida) return;
    medida = true;
    let src = 'ad-form';
    let prueba = false;
    try {
      const q = new URLSearchParams(window.location.search);
      const crudo = q.get('src');
      if (crudo) src = srcLista(crudo);
      prueba = Boolean((navigator as Navigator & { webdriver?: boolean }).webdriver) || /^qa/i.test(crudo ?? '') || q.has('qa');
    } catch {
      /* src ad-form, no prueba */
    }
    if (prueba) return;
    try {
      registrarEvento('paso', { detalle: `lista/listo · src=${src}`, exp: '', variante: '' });
    } catch {
      /* sin Slack la página sigue */
    }
    ga4('lista_listo', { src });
  }, []);

  return null;
}
