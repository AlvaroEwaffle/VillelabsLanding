import BotonCompra from './BotonCompra';
import PorCorreo from './PorCorreo';
import ChibiGrande from './ChibiGrande';
import VideoTaller from './VideoTaller';

// Primera pantalla del modo apertura (app/lista/apertura.ts): desde el jue 26-nov 19:00 de Chile reemplaza a la de hoy. Nace
// oculta (.ap) y se muestra con data-apertura en <html>. Mismo titular y bajada aprobados de la pantalla de hoy; la preventa con
// el texto de preventa-y-bono.md (versión SIN bono, [HORA] = 19:00); requisito de Claude pagado como en la ficha de Hotmart.
// Sin testimonios, sin contador, sin cupos, sin precio tachado. El botón de compra queda dentro de 360×640.
// Segundo camino, discreto: el formulario de avisos por correo de siempre (PorCorreo), con sus textos de apertura.

const DATOS = ['Mié 2 dic', '17:00 Chile', '90 minutos'];

export default function PantallaApertura() {
  return (
    <section className="ap mx-auto max-w-sm px-4 pb-10 pt-5 text-center lg:max-w-6xl lg:pb-14 lg:pt-16">
      {/* 26-nov-2026 (Álvaro: «en computador se podría aprovechar mejor el espacio»): desde lg, dos columnas (texto y botón a la
          izquierda; chibi grande y la tarjeta de preventa a la derecha). En el celular el orden es el de siempre: order-1/2/3 dentro
          de un flex en columna, con los envoltorios en display:contents hasta lg. El botón sigue dentro de 360×640. */}
      <div className="flex flex-col lg:grid lg:grid-cols-12 lg:items-center lg:gap-12">
      <div className="contents lg:col-span-7 lg:block lg:text-left">
      <div className="order-1">
      {/* 26-nov-2026 (pedido de Álvaro): el chibi arriba siempre, también en modo apertura. */}
      <img
        src="/chat/chibi-feliz.webp"
        alt=""
        width={56}
        height={56}
        className="lista-saludo mx-auto h-14 w-14 rounded-full bg-[#162a44] ring-2 ring-[#2175a1]/60 lg:hidden"
      />
      <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#5fb2dd] lg:mt-0 lg:text-sm">
        <span className="ap-venta">Inscripciones abiertas</span>
        <span className="ap-cer">Inscripciones cerradas</span>
      </p>
      <ul className="mt-2 flex flex-wrap justify-center gap-1.5 text-[13px] font-medium text-white lg:justify-start lg:text-[15px]" aria-label="Cuándo y cuánto dura">
        {DATOS.map((d) => (
          <li key={d} className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1">
            {d}
          </li>
        ))}
      </ul>
      <h1 className="mt-4 font-serif text-[1.9rem] leading-[1.12] text-white lg:text-[3.4rem] lg:leading-[1.05]">Arma tu asistente de IA y conéctalo a WhatsApp&nbsp;Web</h1>
      <p className="mt-3 text-base leading-snug text-slate-300 lg:text-lg">
        Sales con tu asistente escrito con las respuestas de tu negocio y probado en WhatsApp Web.
      </p>
      </div>
      <div className="order-3">
        <div className="ap-venta">
          <BotonCompra className="mt-4 lg:mt-6 lg:max-w-md" />
        </div>
        {/* 27-nov-2026 (usuario en el chat: «sube el formulario»): el formulario de correo, que dispara el Lead del píxel de la
            campaña Lead del dom 29, va justo bajo el botón; antes quedaba bajo el VSL (alto 70vh) y casi nadie llegaba. */}
        <PorCorreo lugar={1} apertura className="mt-5 lg:max-w-md" />
        <div className="ap-venta">
          {/* 27-nov-2026 (Álvaro): el VSL debajo del botón (ahora después del formulario). */}
          <VideoTaller className="mt-5 lg:max-w-md" />
        </div>
      </div>
      </div>

      <div className="contents lg:col-span-5 lg:block">
      <div className="order-2">
      <ChibiGrande className="mb-[-12px] max-w-[240px] [&_img]:w-[210px]" />
      <div className="ap-cer relative mt-4 rounded-2xl border border-white/15 bg-white/[0.05] px-4 py-3 lg:mt-0 lg:bg-[#13233b]">
        <p className="text-base leading-snug text-white">Las inscripciones de este taller cerraron.</p>
      </div>

      <div className="ap-venta relative mt-4 rounded-2xl border border-[#FF3D8B]/40 bg-[#FF3D8B]/10 px-4 py-3 lg:mt-0 lg:bg-[#3a1d3a] lg:px-6 lg:py-5">
        <div className="ap-pre">
          <p className="font-serif text-[1.5rem] font-semibold leading-tight text-white lg:text-[2rem]">Preventa: USD&nbsp;19</p>
          <p className="mt-1 text-[15px] leading-snug text-slate-100 lg:text-base">
            Desde el jueves 26 de noviembre a las 19:00 hasta el domingo 29 a las 19:00, hora de Chile. Después, USD&nbsp;37.
          </p>
        </div>
        <div className="ap-nor">
          <p className="font-serif text-[1.5rem] font-semibold leading-tight text-white lg:text-[2rem]">USD&nbsp;37</p>
          <p className="mt-1 text-[15px] leading-snug text-slate-100 lg:text-base">Cerró la preventa. Desde ahora el taller cuesta USD&nbsp;37.</p>
        </div>
      </div>
      </div>
      </div>
      </div>
    </section>
  );
}
