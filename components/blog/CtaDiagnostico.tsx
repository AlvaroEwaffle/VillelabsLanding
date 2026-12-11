'use client';

// Llamado al diagnóstico «Arma tu agente» (/arma-tu-agente/diagnostico), 8-dic-2026. Pedido de Álvaro por WhatsApp (8-dic 13:13):
// «vamos a poner un CTA en los blog al assessment nuevo». Va al final de TODAS las notas (lo pone components/BlogPostPage.tsx,
// como llamado principal, antes del formulario de correo) y, donde la nota trae el marcador <!--cta-diagnostico--> en su
// contenido, también a mitad de la nota. Origen: ?src=blog-<slug>.
// Estilo pixel de la marca: paleta exacta de ~/.claude/marca-alvaro/GUIA-COLOR-MARCA.md (Noche/Marino/Azul cielo, botón rosa
// #FF3D8B), caja de borde recto con sombra dura como en el diagnóstico y la landing del Taller, sprite de public/taller16/.

function alDataLayer(evento: Record<string, unknown>) {
  try {
    const w = window as typeof window & { dataLayer?: Record<string, unknown>[] };
    w.dataLayer = w.dataLayer ?? [];
    w.dataLayer.push(evento);
  } catch {
    /* nunca rompe la página */
  }
}

export default function CtaDiagnostico({ slug, posicion = 'final' }: { slug: string; posicion?: 'medio' | 'final' }) {
  const href = `/arma-tu-agente/diagnostico?src=blog-${slug}`;
  return (
    <aside
      aria-label="Diagnóstico Arma tu agente"
      className={`max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 ${posicion === 'medio' ? 'my-10' : 'mt-12'}`}
    >
      <div className="border-2 border-[#5FB2DD] bg-[#111A2E] p-6 shadow-[6px_6px_0_#2175A1] md:p-8">
        <div className="flex items-start gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/taller16/ico-pregunta.png"
            alt=""
            width={72}
            height={72}
            className="h-[54px] w-[54px] flex-none md:h-[72px] md:w-[72px]"
            style={{ imageRendering: 'pixelated' }}
          />
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#5FB2DD]">Diagnóstico · Arma tu agente</p>
            <p className="mt-2 text-[1.6rem] font-bold leading-tight text-[#F1F5F9] md:text-3xl">¿Por dónde parte tu agente?</p>
          </div>
        </div>
        <p className="mt-4 text-[1.0625rem] leading-relaxed text-[#F1F5F9]">Responde 14 preguntas y te digo.</p>
        <p className="mt-1 text-[0.95rem] leading-relaxed text-[#96AAC8]">
          Marketing, Ventas, Operaciones o Finanzas: en 3 minutos sabes cuál conviene enseñarle primero. Sin costo.
        </p>
        <a
          href={href}
          onClick={() => alDataLayer({ event: 'blog_cta_diagnostico', nota: slug, posicion })}
          className="mt-6 inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-full bg-[#FF3D8B] px-7 text-[1.2rem] font-bold text-white no-underline shadow-[0_8px_24px_-8px_rgba(255,61,139,.7)] transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111A2E] sm:w-auto"
        >
          Hacer el diagnóstico →
        </a>
      </div>
    </aside>
  );
}
