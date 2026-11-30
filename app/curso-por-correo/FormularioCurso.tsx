'use client';

import { useId, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { registrarLead } from '@/lib/productos/leads';
import { correoValido } from '@/lib/productos/esqueleto/parcial';

// Formulario único de /curso-por-correo (borrador 30-nov-2026). Va arriba y se repite abajo, con el mismo registro.
//
// Registro: el mismo camino que /lista, /esqueleto y /curso (lib/productos/leads.ts → Fidelidapp POST /api/landing/register,
// cuenta «Alvaro Villena») con producto «curso-correo» → etiquetas villelab-productos, producto:curso-correo,
// origen:curso-correo, posicion:<arriba|abajo>, src:<src> y los UTM de la visita. Aviso al Slack de Villelabs y Lead de Meta
// salen desde registrarLead. El nombre es opcional: sin nombre va «Sin nombre», igual que /diagnostic.
// Con ?qa, ?src=qa…, utm_source=qa o navegador automatizado no registra: muestra el éxito simulado.
// Ojo (igual que /lista): el registro público responde 400 si el correo ya está en la cuenta y 403 fuera de villelab.com;
// registrarLead deja el lead en la cola local y avisa a Slack igual. Por eso, si hay conexión, se muestra el éxito.
// Los correos del curso NO salen desde aquí: los programa la secuencia (ver ~/.claude/marca-alvaro/curso-correo/PLAN.md).

type Posicion = 'arriba' | 'abajo';

function visita(): { src: string; prueba: boolean } {
  try {
    const q = new URLSearchParams(window.location.search);
    const src = (q.get('src') ?? q.get('utm_source') ?? 'directo').slice(0, 40) || 'directo';
    const prueba =
      Boolean((navigator as Navigator & { webdriver?: boolean }).webdriver) ||
      q.has('qa') ||
      /^qa/i.test(q.get('src') ?? '') ||
      /^qa/i.test(q.get('utm_source') ?? '');
    return { src, prueba };
  } catch {
    return { src: 'directo', prueba: false };
  }
}

function alDataLayer(evento: string, posicion: Posicion) {
  try {
    const w = window as Window & { dataLayer?: unknown[] };
    w.dataLayer = w.dataLayer ?? [];
    w.dataLayer.push({ event: evento, curso_correo_posicion: posicion });
  } catch {
    /* nunca rompe la página */
  }
}

const claseInput =
  'block min-h-[52px] w-full rounded-xl border border-white/20 bg-white/[0.06] px-4 text-base text-white placeholder:text-slate-400 focus:border-[#5fb2dd] focus:outline-none focus:ring-2 focus:ring-[#5fb2dd]/40';

export default function FormularioCurso({ posicion, boton = 'Quiero la lección 1' }: { posicion: Posicion; boton?: string }) {
  const id = useId();
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [error, setError] = useState('');
  const [estado, setEstado] = useState<'editando' | 'enviando' | 'listo'>('editando');

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (estado === 'enviando') return;
    if (!correoValido(correo)) return setError('Revisa tu correo: parece que le falta algo.');
    setError('');
    setEstado('enviando');
    const { src, prueba } = visita();
    let ok = true;
    if (!prueba) {
      ok = await registrarLead({
        nombre: nombre.trim() || 'Sin nombre',
        correo: correo.trim(),
        producto: 'curso-correo',
        detalles: { origen: 'curso-correo', posicion, src },
        avisoDetallesPrimero: true,
      });
    }
    const sinConexion = typeof navigator !== 'undefined' && navigator.onLine === false;
    if (!ok && sinConexion) {
      setEstado('editando');
      return setError('No se pudo enviar: parece que no tienes conexión. Revisa tu internet y vuelve a intentarlo.');
    }
    setEstado('listo');
    alDataLayer('curso_correo_suscripcion', posicion);
  };

  if (estado === 'listo') {
    return (
      <div role="status" className="rounded-2xl border border-[#5fb2dd]/40 bg-[#5fb2dd]/10 p-5 text-left">
        <p className="text-lg font-semibold text-white">Listo, ya estás dentro.</p>
        <p className="mt-2 text-base leading-relaxed text-slate-200">
          Te va a llegar un correo de bienvenida y, después, una lección al día. Si no lo ves, revisa Promociones o Spam y muévelo a tu bandeja
          principal.
        </p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={enviar} className="space-y-3 text-left" aria-label="Suscribirme al curso por correo">
      <div>
        <label htmlFor={`${id}-correo`} className="block pb-1 text-base font-medium text-white">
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
        <label htmlFor={`${id}-nombre`} className="block pb-1 text-base font-medium text-white">
          Tu nombre <span className="font-normal text-slate-400">(opcional)</span>
        </label>
        <input id={`${id}-nombre`} autoComplete="given-name" value={nombre} onChange={(e) => setNombre(e.target.value)} className={claseInput} />
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="text-base text-[#ff8fbd]">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={estado === 'enviando'}
        className="inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FF3D8B] px-6 text-lg font-semibold text-white shadow-rosa transition hover:bg-[#ff5c9f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3D8B]/60 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {estado === 'enviando' ? 'Enviando…' : boton}
        {estado === 'enviando' ? null : <ArrowRight className="h-5 w-5" aria-hidden />}
      </button>
      <p className="text-base leading-relaxed text-slate-400">
        Uso tu correo solo para mandarte el curso y, después, casos y ejemplos. Cada correo trae cómo darte de baja.{' '}
        <a href="/privacidad" className="text-[#5fb2dd] underline underline-offset-2 hover:text-white">
          Privacidad
        </a>
      </p>
    </form>
  );
}
