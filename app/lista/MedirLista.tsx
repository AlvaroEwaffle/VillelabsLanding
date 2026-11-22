'use client';

import { useEffect } from 'react';
import { reintentarPendientes } from '@/lib/productos/leads';
import { medirCarga, medirScroll, medirTiempo, visitaLista } from './medicion';

// Carga de /lista (una vez), scroll 25/50/75 % (una vez cada uno) y tiempo visible 10 s y 30 s (una vez cada uno). Ver
// app/lista/medicion.ts.
// 22-nov-2026 (lectura del embudo): scroll y tiempo se miden en TODAS las versiones, también en las cortas (26A y 26B de EXP-26).
// Antes el scroll solo corría en el largo y en 37 de 44 sesiones del 21-nov no se podía saber si alguien leyó. En las cortas la
// página cabe casi entera en el primer pantallazo, así que la señal de visita interesada ahí es el tiempo visible.
// Solo medición: no cambia nada de lo que se ve.
// Revisor 19-nov: al cargar reintenta los registros que quedaron en la cola local (p. ej. un 500 de Fidelidapp), como /cotizador.

const HITOS = [25, 50, 75] as const;
// Segundos con la pestaña visible (si la persona se va a WhatsApp o cambia de app, el reloj se detiene).
const HITOS_TIEMPO = [10, 30] as const;

export default function MedirLista() {
  useEffect(() => {
    const { prueba } = visitaLista();
    medirCarga();
    void reintentarPendientes();
    if (prueba) return;

    // ─── Scroll ───
    const vistos = new Set<number>();
    let pendiente: ReturnType<typeof setTimeout> | null = null;
    const medir = () => {
      pendiente = null;
      const doc = document.documentElement;
      const alto = Math.max(doc.scrollHeight, document.body?.scrollHeight ?? 0);
      // Si la página cabe casi entera en la pantalla (las cortas de EXP-26 miden 740 px a 360×740), cualquier movimiento marcaría
      // 25/50/75 de golpe sin que haya nada que leer más abajo: ahí no se mide scroll, la señal es el tiempo.
      if (alto <= 0 || alto < window.innerHeight * 1.5) return;
      const pct = ((window.scrollY + window.innerHeight) / alto) * 100;
      for (const h of HITOS) {
        if (pct + 1 >= h && !vistos.has(h)) {
          vistos.add(h);
          medirScroll(h);
        }
      }
      if (vistos.size === HITOS.length) window.removeEventListener('scroll', alScroll);
    };
    // El primer pantallazo ya muestra parte de la página: no se cuenta como scroll hasta que la persona se mueve.
    const alScroll = () => {
      if (!pendiente) pendiente = setTimeout(medir, 300);
    };
    window.addEventListener('scroll', alScroll, { passive: true });

    // ─── Tiempo visible ───
    let segundos = 0;
    let siguiente = 0;
    const reloj = setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      segundos += 1;
      while (siguiente < HITOS_TIEMPO.length && segundos >= HITOS_TIEMPO[siguiente]) {
        medirTiempo(HITOS_TIEMPO[siguiente]);
        siguiente += 1;
      }
      if (siguiente >= HITOS_TIEMPO.length) clearInterval(reloj);
    }, 1000);

    return () => {
      window.removeEventListener('scroll', alScroll);
      if (pendiente) clearTimeout(pendiente);
      clearInterval(reloj);
    };
  }, []);

  return null;
}
