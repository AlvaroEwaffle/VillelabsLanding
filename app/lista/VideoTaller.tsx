// 27-nov-2026 (Álvaro por WhatsApp 09:09: «Ok aprobado pero que se vea el video abajo del botón»): VSL de ~70 s del taller
// (guion en ~/Dev/alvaro-reels/out/trabajos/vsl-lista-guion.md; PASA revisor-visual y revisor-adversario, v3). Va debajo del
// botón de compra, solo mientras se vende (dentro de .ap-venta). Vertical en el celular (alto máx. 70vh para no tapar todo) y
// horizontal desde lg. preload="none" + póster: no gasta datos hasta que la persona toca play. Mide el play en GA4.

'use client';

function medirPlay(formato: string) {
  try {
    const w = window as unknown as { gtag?: (...a: unknown[]) => void; dataLayer?: unknown[] };
    const src = new URLSearchParams(location.search).get('src') || 'directo';
    if (w.gtag) w.gtag('event', 'lista_video_play', { src, formato });
    else w.dataLayer?.push({ event: 'lista_video_play', src, formato });
  } catch {}
}

export default function VideoTaller({ className = '' }: { className?: string }) {
  return (
    <div className={className}>
      <p className="mb-2 text-[13px] font-medium text-slate-300 lg:text-left">Mira en 70 segundos qué armas en el taller</p>
      <video
        className="mx-auto block max-h-[70vh] w-auto max-w-full rounded-2xl border border-white/10 bg-black lg:hidden"
        src="/videos/vsl-lista-9x16.mp4"
        poster="/videos/vsl-lista-9x16.jpg"
        controls
        playsInline
        preload="none"
        width={720}
        height={1280}
        onPlay={() => medirPlay('9x16')}
      />
      <video
        className="hidden w-full rounded-2xl border border-white/10 bg-black lg:block"
        src="/videos/vsl-lista-16x9.mp4"
        poster="/videos/vsl-lista-16x9.jpg"
        controls
        playsInline
        preload="none"
        width={1280}
        height={720}
        onPlay={() => medirPlay('16x9')}
      />
    </div>
  );
}
