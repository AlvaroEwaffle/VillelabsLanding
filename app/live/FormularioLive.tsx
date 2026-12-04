'use client';

import { useId, useState } from 'react';
import { ArrowRight, CalendarPlus } from 'lucide-react';
import { registrarLead } from '@/lib/productos/leads';
import { correoValido } from '@/lib/productos/esqueleto/parcial';
import { origenVisita } from '@/lib/productos/origen';
import { CALENDARIO_LIVE, LIVE } from '@/lib/productos/live';

// Formulario de /live (inscripción al live del miércoles 16-dic-2026; 3-dic-2026, auditoría del Funnel v1.1, sitio-2 y correo-3).
// Registro: el mismo camino que /taller (lib/productos/leads.ts → Fidelidapp, cuenta «Alvaro Villena») con producto «live-16dic»
// → etiquetas villelab-productos, producto:live-16dic, origen:live, src:live-16dic, canal:<utm_source de la URL o, si no viene,
// su src>, subcanal y fbclid si corresponde (lib/productos/origen.ts) y los UTM. Además sale el aviso de Slack «Nuevo registro
// en live-16dic» y el evento Lead del píxel de Meta (content_name live-16dic).
// El correo con el link del live NO sale desde aquí: lo manda la secuencia de correos (~/.claude/marca-alvaro/secuencias).
// Con ?qa, ?src=qa…, utm_source=qa o navegador automatizado no registra: muestra el éxito simulado y lo dice.

const claseInput =
  'block min-h-[56px] w-full rounded-xl border-2 border-[#64748b] bg-white/[0.12] px-4 text-xl text-white placeholder:text-slate-400 focus:border-[#7dd3fc] focus:outline-none focus:ring-2 focus:ring-[#7dd3fc]/40';

export default function FormularioLive() {
  const id = useId();
  const [correo, setCorreo] = useState('');
  const [nombre, setNombre] = useState('');
  const [error, setError] = useState('');
  const [estado, setEstado] = useState<'editando' | 'enviando' | 'listo'>('editando');
  const [esPrueba, setEsPrueba] = useState(false);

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
        producto: LIVE.producto,
        detalles: { origen: 'live', src: LIVE.producto, canal, subcanal, fbclid },
        avisoDetallesPrimero: true,
      });
    }
    const sinConexion = typeof navigator !== 'undefined' && navigator.onLine === false;
    if (!ok && sinConexion) {
      setEstado('editando');
      return setError('No se pudo enviar: parece que no tienes conexión. Revisa tu internet y vuelve a intentarlo.');
    }
    setEsPrueba(prueba);
    setEstado('listo');
    if (prueba) return;
    try {
      const w = window as Window & { dataLayer?: unknown[] };
      (w.dataLayer = w.dataLayer ?? []).push({ event: 'live_registro', lm_src: LIVE.producto });
    } catch {
      /* nunca rompe la página */
    }
  };

  if (estado === 'listo') {
    return (
      <div role="status" className="rounded-2xl border border-[#7dd3fc]/50 bg-[#7dd3fc]/10 p-5 text-left">
        <p className="text-xl font-semibold text-white">Listo, quedaste inscrito.</p>
        <p className="mt-2 text-lg leading-relaxed text-slate-100">Te mando el link a tu correo antes del live.</p>
        <a
          href={CALENDARIO_LIVE}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-full border-2 border-[#7dd3fc] px-6 text-center text-xl font-semibold text-white transition hover:bg-[#7dd3fc]/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
        >
          <CalendarPlus className="h-5 w-5 shrink-0" aria-hidden />
          Agregar a mi calendario
        </a>
        {esPrueba && <p className="mt-3 text-base text-slate-300">[prueba: no se registró nada]</p>}
      </div>
    );
  }

  return (
    <form noValidate onSubmit={enviar} className="space-y-4 text-left" aria-label="Inscribirme al live del 16 de diciembre">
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
        {estado === 'enviando' ? 'Enviando…' : 'Inscríbeme al live'}
        {estado === 'enviando' ? null : <ArrowRight className="h-5 w-5" aria-hidden />}
      </button>
      <p className="text-base leading-relaxed text-slate-300">
        Uso tu correo para mandarte el link del live y, después, casos y ejemplos. Cada correo trae cómo darte de baja.{' '}
        <a href="/privacidad" className="text-[#7dd3fc] underline underline-offset-2 hover:text-white">
          Privacidad
        </a>
      </p>
    </form>
  );
}
