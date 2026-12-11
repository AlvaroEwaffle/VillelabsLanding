'use client';

import { useCallback, useEffect, useState } from 'react';
import PixelTexto from './PixelTexto';

/*
 * Intro «game starting» de /inscripcion-taller (8-dic-2026, pedido de Álvaro por WhatsApp 22:51): LOADING… con barra pixel →
 * READY? → la pantalla se recoge en bloques y la portada entra animada estilo retro (titular por bloques, personajes
 * con parpadeo de sprite, formulario a saltos). 9-dic 23:2x: Álvaro pidió quitar «PLAYER 1» y animar la portada. Intro 2,6 s + portada hasta 3,9 s.
 * - La animación es CSS (taller.css) y parte con el primer pintado; este componente solo agrega el salto (clic, toque o tecla),
 *   marca sessionStorage y se desmonta al final. Sin JavaScript igual se va sola a los 3,5 s.
 * - El formulario y todo el contenido están en el HTML desde el servidor (SEO, y quien llega con el link puede escribir de inmediato).
 * - El script en línea de page.tsx (SCRIPT_INTRO) la apaga antes de pintar si: ya se vio en esta sesión, prefers-reduced-motion,
 *   ?qa o ?sinintro. ?intro la fuerza; ?introt=1.2 la congela en ese segundo (para capturas).
 * Decorativa: aria-hidden; el texto de la página no cambia.
 */
export default function IntroJuego() {
  const [fase, setFase] = useState<'juega' | 'saltada' | 'fin'>('juega');
  const saltar = useCallback(() => setFase((f) => (f === 'juega' ? 'saltada' : f)), []);

  useEffect(() => {
    const w = window as Window & { __ijSaltar?: boolean; __ijCongelar?: boolean };
    if (w.__ijSaltar) {
      setFase('fin');
      return;
    }
    if (w.__ijCongelar) return;
    try {
      sessionStorage.setItem('taller-intro', '1');
    } catch {
      /* sin sessionStorage: se verá de nuevo, nada más */
    }
    const fin = window.setTimeout(() => setFase('fin'), 4100);
    window.addEventListener('keydown', saltar);
    return () => {
      window.clearTimeout(fin);
      window.removeEventListener('keydown', saltar);
    };
  }, [saltar]);

  useEffect(() => {
    if (fase !== 'saltada') return;
    const t = window.setTimeout(() => setFase('fin'), 160);
    return () => window.clearTimeout(t);
  }, [fase]);

  if (fase === 'fin') return null;

  return (
    <div id="intro-juego" aria-hidden onPointerDown={saltar} className={fase === 'saltada' ? 'ij-saltada' : undefined}>
      <div className="ij-scan pointer-events-none absolute inset-0" />
      <div className="absolute inset-0 flex items-center justify-center px-4">
        <div className="relative h-[260px] w-full max-w-[400px]">
          {/* 1 · LOADING… con barra de carga en 10 pasos */}
          <div className="ij-etapa ij-loading absolute inset-0 flex flex-col items-center justify-center">
            <div className="flex items-end">
              <PixelTexto texto="LOADING" bloque={5} max={260} />
              <span className="ij-puntos ml-1 block">
                <PixelTexto texto="..." bloque={5} />
              </span>
            </div>
            <div className="mt-6 h-[30px] w-[248px] border-[3px] border-[#5FB2DD] bg-[#111A2E] p-[3px] shadow-[4px_4px_0_#2175A1]">
              <div
                className="ij-barra-relleno h-full"
                style={{ backgroundImage: 'repeating-linear-gradient(90deg,#FF3D8B 0 20px,transparent 20px 24px)' }}
              />
            </div>
            <p className="mt-5 text-base font-semibold text-[#7EC1E8]">Taller en vivo · Paso 0</p>
          </div>

          {/* 2 · READY? */}
          <div className="ij-etapa ij-ready absolute inset-0 flex items-center justify-center">
            <PixelTexto texto="*READY?*" bloque={10} max={340} />
          </div>
        </div>
      </div>
      <p className="ij-saltar pointer-events-none absolute inset-x-0 bottom-8 text-center text-base text-[#96AAC8]">
        <span className="ij-tactil">Toca para saltar</span>
        <span className="ij-mouse">Haz clic para saltar</span>
      </p>
    </div>
  );
}
