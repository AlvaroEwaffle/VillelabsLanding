import BotonCompra from './BotonCompra';
import PorCorreo from './PorCorreo';

// Primera pantalla del modo apertura (app/lista/apertura.ts): desde el jue 26-nov 19:00 de Chile reemplaza a la de hoy. Nace
// oculta (.ap) y se muestra con data-apertura en <html>. Mismo titular y bajada aprobados de la pantalla de hoy; la preventa con
// el texto de preventa-y-bono.md (versión SIN bono, [HORA] = 19:00); requisito de Claude pagado como en la ficha de Hotmart.
// Sin testimonios, sin contador, sin cupos, sin precio tachado. El botón de compra queda dentro de 360×640.
// Segundo camino, discreto: el formulario de avisos por correo de siempre (PorCorreo), con sus textos de apertura.

const DATOS = ['Mié 2 dic', '17:00 Chile', '90 minutos'];

export default function PantallaApertura() {
  return (
    <section className="ap mx-auto max-w-sm px-4 pb-10 pt-5 text-center">
      {/* 26-nov-2026 (pedido de Álvaro): el chibi arriba siempre, también en modo apertura. */}
      <img
        src="/chat/chibi-feliz.webp"
        alt=""
        width={56}
        height={56}
        className="mx-auto h-14 w-14 rounded-full bg-[#162a44] ring-2 ring-[#2175a1]/60"
      />
      <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#5fb2dd]">
        <span className="ap-venta">Inscripciones abiertas</span>
        <span className="ap-cer">Inscripciones cerradas</span>
      </p>
      <ul className="mt-2 flex flex-wrap justify-center gap-1.5 text-[13px] font-medium text-white" aria-label="Cuándo y cuánto dura">
        {DATOS.map((d) => (
          <li key={d} className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1">
            {d}
          </li>
        ))}
      </ul>
      <h1 className="mt-4 font-serif text-[1.9rem] leading-[1.12] text-white">Arma tu asistente de IA y conéctalo a WhatsApp&nbsp;Web</h1>
      <p className="mt-3 text-base leading-snug text-slate-300">
        Sales con tu asistente escrito con las respuestas de tu negocio y probado con un número de prueba en WhatsApp Web. Para clínicas,
        estudios y agencias que contestan a mano las mismas preguntas.
      </p>

      <div className="ap-cer mt-4 rounded-2xl border border-white/15 bg-white/[0.05] px-4 py-3">
        <p className="text-base leading-snug text-white">Las inscripciones de este taller cerraron.</p>
      </div>

      <div className="ap-venta">
      <div className="mt-4 rounded-2xl border border-[#FF3D8B]/40 bg-[#FF3D8B]/10 px-4 py-3">
        <div className="ap-pre">
          <p className="font-serif text-[1.5rem] font-semibold leading-tight text-white">Preventa: USD&nbsp;19</p>
          <p className="mt-1 text-[15px] leading-snug text-slate-100">
            Durante 48 horas, desde el jueves 26 de noviembre a las 19:00 hasta el sábado 28 a las 19:00, hora de Chile. Después, USD&nbsp;37.
          </p>
        </div>
        <div className="ap-nor">
          <p className="font-serif text-[1.5rem] font-semibold leading-tight text-white">USD&nbsp;37</p>
          <p className="mt-1 text-[15px] leading-snug text-slate-100">Cerró la preventa. Desde ahora el taller cuesta USD&nbsp;37.</p>
        </div>
      </div>

      <BotonCompra />
      <p className="mt-2 text-center text-sm leading-snug text-slate-300">
        El pago es en Hotmart. Necesitas un computador con Chrome y Claude pagado (cerca de USD&nbsp;20 al mes, aparte del taller).
      </p>
      </div>

      <PorCorreo lugar={1} apertura className="mt-5" />
    </section>
  );
}
