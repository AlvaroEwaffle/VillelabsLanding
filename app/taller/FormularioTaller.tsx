'use client';

import { useId, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { registrarLead } from '@/lib/productos/leads';
import { correoValido } from '@/lib/productos/esqueleto/parcial';
import { origenVisita } from '@/lib/productos/origen';
import { LIVE, liveVigente } from '@/lib/productos/live';

// Formulario de /taller (Funnel v1.1, brazo B de la prueba del lead magnet, 3-dic-2026).
// Registro: el mismo camino que /curso-por-correo (lib/productos/leads.ts → Fidelidapp, cuenta «Alvaro Villena») con producto
// «lm-taller» → etiquetas villelab-productos, producto:lm-taller, origen:taller, src:lm-taller, canal:<utm_source de la URL o, si no
// viene, su src>, subcanal y fbclid si corresponde (lib/productos/origen.ts) y los UTM.
// El correo del taller NO sale desde aquí: lo programa la secuencia «taller» de ~/.claude/marca-alvaro/secuencias/correos.mjs
// (job de launchd cada 15 min; día 0 = el taller, después el curso por correo). Entra por la etiqueta o por el aviso de Slack
// «Nuevo registro en lm-taller» (si el correo ya estaba en la cuenta, Fidelidapp responde 400 y la etiqueta no llega).
// Con ?qa, ?src=qa…, utm_source=qa o navegador automatizado no registra: muestra el éxito simulado.
// 5-dic-2026: el éxito parte agradeciendo («¡Gracias! Te lo mando a tu correo.»); el registro no cambia.
// 3-dic-2026 (auditoría): el éxito suma la línea del live del 16-dic con el link a armatuagente.cl/live (hasta que termine el live).

const claseInput =
  'block min-h-[56px] w-full rounded-xl border-2 border-[#64748b] bg-white/[0.12] px-4 text-xl text-white placeholder:text-slate-400 focus:border-[#7dd3fc] focus:outline-none focus:ring-2 focus:ring-[#7dd3fc]/40';

export default function FormularioTaller() {
  const id = useId();
  const [correo, setCorreo] = useState('');
  const [nombre, setNombre] = useState('');
  const [error, setError] = useState('');
  const [estado, setEstado] = useState<'editando' | 'enviando' | 'listo'>('editando');
  // La línea del live del 16-dic se decide al enviar (no al pintar): deja de salir cuando el live terminó.
  const [conLive, setConLive] = useState(false);

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (estado === 'enviando') return;
    if (!correoValido(correo)) return setError('Revisa tu correo: parece que le falta algo.');
    setError('');
    setEstado('enviando');
    const { canal, subcanal, fbclid, prueba } = origenVisita();
    let ok = true;
    if (!prueba) {
      ok = await registrarLead({
        nombre: nombre.trim().slice(0, 60) || 'Sin nombre',
        correo: correo.trim(),
        producto: 'lm-taller',
        detalles: { origen: 'taller', src: 'lm-taller', canal, subcanal, fbclid },
        avisoDetallesPrimero: true,
      });
    }
    const sinConexion = typeof navigator !== 'undefined' && navigator.onLine === false;
    if (!ok && sinConexion) {
      setEstado('editando');
      return setError('No se pudo enviar: parece que no tienes conexión. Revisa tu internet y vuelve a intentarlo.');
    }
    setConLive(liveVigente());
    setEstado('listo');
    try {
      const w = window as Window & { dataLayer?: unknown[] };
      (w.dataLayer = w.dataLayer ?? []).push({ event: 'lm_taller_registro', lm_src: 'lm-taller' });
    } catch {
      /* nunca rompe la página */
    }
  };

  if (estado === 'listo') {
    return (
      <div role="status" className="rounded-2xl border border-[#7dd3fc]/50 bg-[#7dd3fc]/10 p-5 text-left">
        <p className="text-xl font-semibold text-white">¡Gracias! Te lo mando a tu correo.</p>
        <p className="mt-2 text-lg leading-relaxed text-slate-100">
          Te llega en menos de media hora (si es de noche, a primera hora de la mañana). Si no lo ves, revisa Promociones o Spam y muévelo a tu
          bandeja principal.
        </p>
        {conLive && (
          <p className="mt-3 text-lg leading-relaxed text-slate-100">
            {LIVE.linea}{' '}
            <a href={LIVE.url} className="font-semibold text-[#7dd3fc] underline underline-offset-2 hover:text-white">
              {LIVE.urlCorta}
            </a>
          </p>
        )}
      </div>
    );
  }

  return (
    <form noValidate onSubmit={enviar} className="space-y-4 text-left" aria-label="Pedir el taller grabado">
      <div>
        <label htmlFor={`${id}-correo`} className="block pb-1 text-lg font-medium text-white">
          Tu correo
        </label>
        <input
          id={`${id}-correo`}
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={claseInput}
        />
      </div>
      <div>
        <label htmlFor={`${id}-nombre`} className="block pb-1 text-lg font-medium text-white">
          Tu nombre <span className="font-normal text-slate-300">(opcional)</span>
        </label>
        <input
          id={`${id}-nombre`}
          type="text"
          autoComplete="given-name"
          maxLength={60}
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className={claseInput}
        />
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="text-lg text-[#ff8fbd]">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={estado === 'enviando'}
        className="inline-flex min-h-[56px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#C2185B] px-6 text-xl font-semibold text-white transition hover:bg-[#A3154D] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {estado === 'enviando' ? 'Enviando…' : 'Mándame el taller'}
        {estado === 'enviando' ? null : <ArrowRight className="h-5 w-5" aria-hidden />}
      </button>
      <p className="text-base leading-relaxed text-slate-300">
        Uso tu correo para mandarte el taller y, después, un curso corto por correo. Cada correo trae cómo darte de baja.{' '}
        <a href="/privacidad" className="text-[#7dd3fc] underline underline-offset-2 hover:text-white">
          Privacidad
        </a>
      </p>
    </form>
  );
}
