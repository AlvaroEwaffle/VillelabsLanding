// 26-nov-2026 (pedido de Álvaro): «agrega una nueva sección de qué necesitas antes».
// Requisitos de ESTRATEGIA-2DIC §8 «Lo que el inscrito necesita» (Claude de pago: ayuda oficial leída el 17-nov; Pro ≈ USD 20/mes).
// 27-nov-2026 (Álvaro por WA 13:09): «Quita lo del número de prueba. Ajusta lo de Claude: debe ser Claude o ChatGPT premium, en ambos sirve vía Chrome».
// Va en los dos estados, entre «Qué te llevas» y Resultados.

const ITEMS = [
  { titulo: 'Un computador con Chrome', texto: 'El taller se hace en el computador, no en el celular.' },
  {
    titulo: 'Claude o ChatGPT de pago',
    texto: 'Sirve cualquiera de los dos, usado desde Chrome. El plan cuesta cerca de USD 20 al mes y se paga aparte del taller. Con la cuenta sin pago no funciona.',
  },
  { titulo: 'WhatsApp Web abierto en Chrome', texto: 'Ahí conectamos tu asistente en vivo durante el taller.' },
  { titulo: 'Las preguntas que más te hacen', texto: 'Con tu respuesta de siempre. Si alcanzas a armar tu esqueleto antes, mejor.' },
];

export default function Necesitas() {
  return (
    <section id="necesitas" className="border-t border-white/[0.06] bg-[#0f172a]">
      <div className="mx-auto max-w-sm px-4 py-12 md:max-w-4xl md:py-16 lg:max-w-6xl">
        <p data-aparece="" className="text-xs font-semibold uppercase tracking-[0.16em] md:text-sm text-[#5fb2dd]">Qué necesitas antes</p>
        <h2 data-aparece="" className="mt-1 font-serif text-[1.65rem] leading-tight text-white md:text-[2rem]">Llega con esto listo</h2>
        <ul className="mt-6 space-y-3 md:grid md:grid-cols-2 md:gap-4 md:space-y-0">
          {ITEMS.map((it, i) => (
            <li key={it.titulo} data-aparece={i} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#5fb2dd]/15 text-[#5fb2dd]" aria-hidden>
                ✓
              </span>
              <div>
                <p className="text-[17px] font-semibold leading-snug text-white md:text-lg">{it.titulo}</p>
                <p className="mt-1 text-[15px] leading-snug text-slate-300 md:text-[17px] md:leading-relaxed">{it.texto}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
