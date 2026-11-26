import BotonCompra from './BotonCompra';
import IrAlGrupo from './IrAlGrupo';

// Sección «Resultados» bajo la primera pantalla, en los dos estados de /lista (26-nov-2026, pedido de Álvaro por WhatsApp
// 12:22: «¿esa lista no era más una landing page? … no tiene el chibi ni los casos de éxito ni resultados, y habla en números
// absolutos; deben ser siempre % y múltiplos»).
// Cifras: ESTRATEGIA-2DIC §3 (Ewaffle 13 → 36 proyectos = 2,8 veces; +69 % en ventas; 102 propuestas, 44 % de cierre) y el 75 %
// de Álvaro (5 negocios con Fidelidapp, versión gestionada, 30 días). Sin nombres de clientes. Toda cifra con su período.
// El «46 % llega después de las 9 de la noche» queda fuera a propósito: junto al taller sugiere que el asistente contesta de
// noche, y el del taller solo contesta con el computador encendido.
// Llamado final: antes de abrir, el mismo botón al grupo (medido como botón 2, con ancla propia para no chocar con el de la cola);
// en apertura, el mismo botón de compra con src=lista-resultados (en «cerrado» no se muestra: .ap-venta).

export const CSS_RESULTADOS = 'html[data-apertura] .res-espera{display:none!important}';

export type Resultado = { valor: string; titulo: string; periodo: string };

export const RESULTADOS: Resultado[] = [
  {
    valor: '68\u00a0%',
    titulo: 'de los chats por WhatsApp los atendió el asistente, sin que nadie escribiera a mano',
    periodo: '5 negocios con Fidelidapp, la versión gestionada, en los 30 días al 17 de noviembre. No es lo que armas en el taller.',
  },
  {
    valor: '2,8×',
    titulo: 'Casi el triple de proyectos en Ewaffle, mi agencia',
    periodo: 'De 2025 a noviembre de 2026, mientras trabajaba con asistentes de IA a diario.',
  },
  {
    valor: '+69\u00a0%',
    titulo: 'en ventas de Ewaffle contra el año pasado',
    periodo: '2026 contra 2025, contando lo vendido y por facturar.',
  },
  {
    valor: '44\u00a0%',
    titulo: 'de las propuestas se cierran: 4 de cada 10',
    periodo: 'Propuestas de Ewaffle enviadas desde abril de 2026.',
  },
];

export default function Resultados() {
  return (
    <section id="resultados" className="border-y border-white/[0.06] bg-[#13233b]">
      <div className="mx-auto max-w-sm px-4 py-12">
        <div className="flex items-end gap-3">
          <img
            src="/portada/alvaro-chibi.webp"
            alt=""
            width={290}
            height={346}
            loading="lazy"
            decoding="async"
            className="h-auto w-[76px] shrink-0 [filter:drop-shadow(0_0_1.5px_rgba(255,255,255,0.65))]"
          />
          <div className="pb-1">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5fb2dd]">Resultados</p>
            <h2 className="mt-1 font-serif text-[1.65rem] leading-tight text-white">Lo que pasa en mis negocios y en los de mis clientes</h2>
          </div>
        </div>
        <p className="mt-3 text-base leading-snug text-slate-300">Trabajo con asistentes de IA todos los días. Esto pasó en mis negocios en el mismo tiempo.</p>

        <ul className="mt-6 space-y-3">
          {RESULTADOS.map((r, i) => (
            <li
              key={r.valor}
              className={`rounded-2xl border p-5 ${i === 0 ? 'border-[#FF3D8B]/40 bg-[#FF3D8B]/10' : 'border-white/10 bg-[#0f172a]/70'}`}
            >
              <p className={`font-serif text-[2.6rem] font-semibold leading-none tabular-nums ${i === 0 ? 'text-[#FF3D8B]' : 'text-[#5fb2dd]'}`}>
                {r.valor}
              </p>
              <p className="mt-2 text-[17px] font-semibold leading-snug text-white">{r.titulo}</p>
              <p className="mt-1.5 text-[13px] leading-snug text-slate-400">{r.periodo}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[13px] leading-snug text-slate-400">
          Cifras de mis negocios y de clientes, sin nombres. No son una promesa de lo que vas a obtener.
        </p>

        {/* Antes de abrir: el mismo llamado de la lista de espera. */}
        <div className="res-espera">
          <IrAlGrupo boton={2} nota ancla="boton-2-res" className="mt-8" />
        </div>
        {/* Apertura: el mismo botón de compra, con su src para leer de dónde vino la venta. */}
        <div className="ap ap-venta">
          <BotonCompra id="boton-compra-resultados" src="lista-resultados" className="mt-8" />
          <p className="mt-2 text-center text-sm leading-snug text-slate-300">El pago es en Hotmart.</p>
        </div>
      </div>
    </section>
  );
}
