'use client';

import { useId, useState } from 'react';
import { registrarLead } from '@/lib/productos/leads';
import { correoValido } from '@/lib/productos/esqueleto/parcial';
import type { BlogPost } from '@/lib/blog-posts';
import FormularioCurso from '@/app/curso-por-correo/FormularioCurso';

// Cierre de las notas del blog (21-nov-2026, audio de Álvaro 00:05): «en el blog no llevemos a taller, llevemos a capturar
// e-mail… déjame tu nombre y tu e-mail si te interesa tener más novedades… si te interesa te mando el detalle por e-mail».
// Reemplaza al recuadro que mandaba a /lista. Un solo llamado por nota, visible (no plegado).
//
// Registro: el mismo de /esqueleto, /curso y el camino por correo de /lista (lib/productos/leads.ts → Fidelidapp
// POST /api/landing/register, cuenta «Alvaro Villena»), con producto «blog-novedades» → etiquetas villelab-productos,
// producto:blog-novedades, origen:blog-<slug> (recortado a 40 caracteres por limpiarEtiqueta) y los UTM de la visita.
// registrarLead además avisa a Slack (#revenue-villelab, «🎯 Nuevo registro en blog-novedades», en el hilo de la visita).
// Ninguna automatización de Fidelidapp cuelga de esta etiqueta: los correos de novedades y del taller salen a mano.
// Con ?src=qa… / ?qa / utm_source=qa / navegador automatizado no registra ni avisa: muestra el éxito simulado.
// Como en /lista: el registro público responde 400 si el correo ya está en la cuenta; registrarLead lo deja en la cola local
// y lo avisa a Slack igual, así que con conexión se muestra el éxito y solo sin conexión se pide reintentar.
// La guía básica gratis NO se promete aquí hasta que exista y Álvaro la apruebe (borrador en
// ~/.claude/marca-alvaro/guiones/guia-basica-borrador-2026-11-21.md).

function esPrueba(): boolean {
  try {
    const q = new URLSearchParams(window.location.search);
    return (
      Boolean((navigator as Navigator & { webdriver?: boolean }).webdriver) ||
      /^qa/i.test(q.get('src') ?? '') ||
      /^qa/i.test(q.get('utm_source') ?? '') ||
      q.has('qa')
    );
  } catch {
    return false;
  }
}

function alDataLayer(evento: Record<string, unknown>) {
  try {
    const w = window as typeof window & { dataLayer?: Record<string, unknown>[] };
    w.dataLayer = w.dataLayer ?? [];
    w.dataLayer.push(evento);
  } catch {
    /* nunca rompe la página */
  }
}

export default function NovedadesPorCorreo({ slug, cta }: { slug: string; cta: NonNullable<BlogPost['cta']> }) {
  const id = useId();
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [error, setError] = useState('');
  const [estado, setEstado] = useState<'editando' | 'enviando' | 'listo'>('editando');

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (estado === 'enviando') return;
    if (!nombre.trim()) return setError('Escribe tu nombre.');
    if (!correoValido(correo)) return setError('Revisa tu correo: parece que le falta algo.');
    setError('');
    setEstado('enviando');
    let ok = true;
    if (!esPrueba()) {
      ok = await registrarLead({
        nombre: nombre.trim(),
        correo: correo.trim(),
        producto: 'blog-novedades',
        detalles: { origen: `blog-${slug}` },
      });
      alDataLayer({ event: 'blog_correo_enviado', nota: slug });
    }
    const sinConexion = typeof navigator !== 'undefined' && navigator.onLine === false;
    if (!ok && sinConexion) {
      setEstado('editando');
      return setError('No se pudo enviar: parece que no tienes conexión. Revisa tu internet y vuelve a intentarlo.');
    }
    setEstado('listo');
  };

  const claseInput =
    'block min-h-[48px] w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 text-base text-white placeholder:text-slate-500 focus:border-[#5fb2dd] focus:outline-none focus:ring-2 focus:ring-[#5fb2dd]/40';

  return (
    <section id="novedades" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 scroll-mt-24" aria-labelledby={`${id}-titulo`}>
      <div className="rounded-2xl border border-rosa/30 bg-rosa/[0.06] p-6 md:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5fb2dd]">{cta.kicker}</p>
        <h2 id={`${id}-titulo`} className="mt-3 font-serif text-2xl leading-snug text-white">
          {cta.titulo}
        </h2>
        <p className="mt-3 text-white/70 font-light leading-relaxed">{cta.texto}</p>
        {cta.detalle ? <p className="mt-3 text-sm text-white/60 leading-relaxed">{cta.detalle}</p> : null}

        {cta.cursoCorreo ? (
          <div className="mt-6">
            <FormularioCurso posicion="blog" boton={cta.boton} />
          </div>
        ) : estado === 'listo' ? (
          <div role="status" className="mt-6 rounded-xl border border-white/10 bg-white/[0.04] p-4">
            <p className="text-base text-white">Listo{nombre.trim() ? `, ${nombre.trim().split(/\s+/)[0]}` : ''}. Te escribo al correo.</p>
            <p className="mt-2 text-[15px] leading-snug text-slate-300">
              Si quieres partir hoy, arma gratis la hoja de tu asistente con{' '}
              <a
                href={`/esqueleto?utm_source=blog&utm_medium=correo&utm_campaign=${slug}`}
                className="font-semibold text-[#5fb2dd] underline underline-offset-4 hover:text-white"
              >
                el esqueleto
              </a>
              .
            </p>
          </div>
        ) : (
          <form noValidate onSubmit={enviar} className="mt-6 space-y-3">
            <div>
              <label htmlFor={`${id}-nombre`} className="block pb-1 text-sm font-medium text-white">
                Tu nombre
              </label>
              <input
                id={`${id}-nombre`}
                autoComplete="given-name"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                className={claseInput}
              />
            </div>
            <div>
              <label htmlFor={`${id}-correo`} className="block pb-1 text-sm font-medium text-white">
                Tu correo
              </label>
              <input
                id={`${id}-correo`}
                type="email"
                inputMode="email"
                autoComplete="email"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                aria-invalid={Boolean(error) || undefined}
                aria-describedby={error ? `${id}-error ${id}-uso` : `${id}-uso`}
                className={claseInput}
              />
            </div>
            {error && (
              <p id={`${id}-error`} role="alert" className="text-sm text-[#ff8fbd]">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={estado === 'enviando'}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-rosa px-6 text-[1.2rem] font-bold text-white transition-colors hover:bg-[#ff5c9f] disabled:opacity-60 sm:w-auto"
            >
              {estado === 'enviando' ? 'Enviando…' : cta.boton}
            </button>
            <p id={`${id}-uso`} className="text-xs leading-relaxed text-slate-400">
              Al enviar, aceptas que te escriba a este correo con novedades y el detalle del taller. Nada más: no comparto tu
              correo, y si me respondes «no más», te saco de la lista.{' '}
              <a href="/privacidad" className="text-[#5fb2dd] underline underline-offset-2 hover:text-white">
                Privacidad
              </a>
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
