// 26-nov-2026 (pedido de Álvaro): «antes de los resultados pongamos un Qué te llevas del workshop».
// Textos aprobados de embudo-2dic/4-carrito/pagina-taller.md §3 «Qué sales teniendo» (revisados por revisor y santi el 18-nov).
// Va en los dos estados (antes y después de abrir), justo antes de Resultados.

const ITEMS = [
  {
    titulo: 'Tu asistente de IA',
    texto: 'Creado con los datos de tu negocio: lo que vendes, tus precios, tus horarios y las preguntas de siempre con tu respuesta. Probado con mensajes de verdad.',
  },
  {
    titulo: 'Conectado en vivo a WhatsApp Web',
    texto: 'Con un número de prueba, desde Chrome. Escribe la respuesta a un mensaje de prueba y tú apruebas el envío.',
  },
  {
    titulo: 'Tus reglas de freno',
    texto: 'Lo que nunca responde (descuentos, reclamos, temas delicados) y la frase con que te pasa la conversación. Lo que no está en tus reglas queda para ti.',
  },
  {
    titulo: 'El prompt de revisión',
    texto: 'Lo ves funcionando en mi pantalla: revisa cada 15 minutos, con tu computador encendido. Te llevas el prompt para armarlo tú.',
  },
  {
    titulo: 'La planilla de seguimiento',
    texto: 'Como plantilla lista: quién escribió, qué preguntó y qué quedó pendiente.',
  },
];

export default function TeLlevas() {
  return (
    <section id="te-llevas" className="bg-[#0f172a]">
      <div className="mx-auto max-w-sm px-4 py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5fb2dd]">Qué te llevas del taller</p>
        <h2 className="mt-1 font-serif text-[1.65rem] leading-tight text-white">Sales de los 90 minutos con esto armado</h2>
        <ol className="mt-6 space-y-3">
          {ITEMS.map((it, i) => (
            <li key={it.titulo} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FF3D8B]/15 font-serif text-lg font-semibold text-[#FF3D8B]">
                {i + 1}
              </span>
              <div>
                <p className="text-[17px] font-semibold leading-snug text-white">{it.titulo}</p>
                <p className="mt-1 text-[15px] leading-snug text-slate-300">{it.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
