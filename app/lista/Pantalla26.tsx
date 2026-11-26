import IrAlGrupo from './IrAlGrupo';
import PorCorreo from './PorCorreo';
import ChibiGrande from './ChibiGrande';
import { EXP26_SOBRE } from './sorteo';
import {
  EXP26_BOTON,
  EXP26_NOTA,
  EXP26_OFERTA,
  EXP26_OFERTA_TITULO,
  EXP26_PRUEBA_ANTETITULO,
  EXP26_PRUEBA_NOTA,
  EXP26_PRUEBA_TEXTO,
  EXP26_PRUEBA_VALOR,
} from './textos';

// EXP-26 B · primera pantalla de preventa (21-nov-2026, audio de Álvaro 00:31: «resultado, social proof, en la primera pantalla y
// venderlo como "sé de los primeros en enterarte": la preventa que tendrás solo 48 horas»).
// Por qué: /lista lleva 38 cargas y 0 toques al botón desde el 19-nov 20:20; casi nadie pasa de la primera pantalla. Tráfico del
// anuncio Tibio en Instagram (celular, navegador de la app), 61 % con 45 años o más: letra grande, una idea por bloque, lenguaje llano.
// Todo cabe en 360×740 sin scroll: titular + datos, un resultado real, la oferta de la lista, el botón y su nota. El correo queda abajo.
// Solo se pinta con EXP26_SOBRE encendido (sorteo.ts); el CSS de abajo la muestra con data-exp26="B" en <html> y esconde la de hoy.
// Sin JS se ve la pantalla de hoy (A).

export const CSS_EXP26 = EXP26_SOBRE
  ? '.p26-b{display:none}html[data-exp26="B"] .p26-b{display:block}html[data-exp26="B"] .p26-a{display:none}'
  : '';

const DATOS = ['Mié 2 dic', '17:00 Chile', '90 minutos'];

export default function Pantalla26() {
  if (!EXP26_SOBRE) return null;
  return (
    <section className="p26-b mx-auto max-w-sm px-4 pb-10 pt-4 text-center lg:max-w-6xl lg:pb-14 lg:pt-16">
      {/* 26-nov-2026 (Álvaro: «en computador se podría aprovechar mejor el espacio»): desde lg, dos columnas. En el celular el orden
          es el de siempre (order-1/2/3 dentro de un flex en columna; los envoltorios son display:contents hasta lg). */}
      <div className="flex flex-col lg:grid lg:grid-cols-12 lg:items-center lg:gap-12">
      <div className="contents lg:col-span-7 lg:block lg:text-left">
      <div className="order-1">
      {/* 26-nov-2026 (pedido de Álvaro): el chibi arriba en todas las primeras pantallas; mismo de las otras pantallas. */}
      <img
        src="/chat/chibi-feliz.webp"
        alt=""
        width={56}
        height={56}
        className="lista-saludo mx-auto mb-1.5 h-14 w-14 rounded-full bg-[#162a44] ring-2 ring-[#2175a1]/60 lg:hidden"
      />
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5fb2dd] lg:text-sm">Taller en vivo con Álvaro</p>
      <ul className="mt-2 flex flex-wrap justify-center gap-1.5 text-sm font-medium text-white lg:justify-start lg:text-[15px]" aria-label="Cuándo y cuánto dura">
        {DATOS.map((d) => (
          <li key={d} className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1">
            {d}
          </li>
        ))}
      </ul>
      <h1 className="mt-3 font-serif text-[1.65rem] leading-[1.1] text-white lg:mt-4 lg:text-[3.4rem] lg:leading-[1.05]">Arma el asistente de IA de tu negocio en WhatsApp&nbsp;Web</h1>
      </div>
      <div className="order-3">
      <IrAlGrupo boton={1} nota texto={EXP26_BOTON} notaTexto={EXP26_NOTA} ancla="boton-1-26" className="mt-4 lg:mt-6 lg:max-w-md" />
      <PorCorreo lugar={1} className="mt-6 lg:max-w-md" />
      </div>
      </div>
      <div className="contents lg:col-span-5 lg:block">
      <div className="order-2">
      <ChibiGrande className="mb-[-12px] max-w-[220px] [&_img]:w-[190px]" />

      {/* Un solo resultado real, sin nombres, en % (26-nov-2026, Álvaro: «siempre % y múltiplos»). Textos: textos.ts. */}
      <div className="relative mt-3 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 lg:mt-0 lg:bg-[#13233b]">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5fb2dd]">{EXP26_PRUEBA_ANTETITULO}</p>
        <div className="mt-2 flex items-center gap-3 text-left">
          <p className="shrink-0 whitespace-nowrap font-serif text-[2.4rem] font-semibold leading-none tabular-nums text-white">{EXP26_PRUEBA_VALOR}</p>
          <p className="text-[15px] leading-tight text-slate-200">{EXP26_PRUEBA_TEXTO}</p>
        </div>
        <p className="mt-2 text-[13px] leading-snug text-slate-300">{EXP26_PRUEBA_NOTA}</p>
      </div>

      {/* La oferta de la lista: solo hechos (jueves 26 y 48 horas de preventa). Sin precio, cupos, contador ni hora. */}
      <div className="mt-3 rounded-2xl border border-[#FF3D8B]/40 bg-[#FF3D8B]/10 px-4 py-3">
        <p className="font-serif text-[1.25rem] leading-snug text-white">{EXP26_OFERTA_TITULO}</p>
        <p className="mt-0.5 text-base leading-snug text-slate-100">{EXP26_OFERTA}</p>
      </div>
      </div>
      </div>
      </div>
    </section>
  );
}
