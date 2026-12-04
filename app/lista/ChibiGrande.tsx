// Chibi grande de la columna derecha de la primera pantalla en escritorio (26-nov-2026, Álvaro: «en computador se podría aprovechar
// mejor el espacio»). Solo desde lg; en el celular queda el chibi chico de arriba. Saluda una vez al cargar (.lista-saludo, animar.ts).

export default function ChibiGrande({ className = '' }: { className?: string }) {
  return (
    <div className={`relative mx-auto hidden w-full max-w-[300px] lg:block ${className}`}>
      <div className="absolute inset-x-0 bottom-0 top-[18%] rounded-full bg-[radial-gradient(closest-side,rgba(33,117,161,0.45),transparent)]" aria-hidden />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/portada/alvaro-chibi.webp"
        alt=""
        width={290}
        height={346}
        decoding="async"
        className="lista-saludo relative mx-auto h-auto w-[260px] [filter:drop-shadow(0_0_1.5px_rgba(255,255,255,0.65))]"
      />
    </div>
  );
}
