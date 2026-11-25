'use client';

import { useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { TALLER } from '@/lib/productos/taller';

// Paso final al grupo de avisos del taller (23-nov-2026): en /lista después del correo y las preguntas, y en /lista/listo
// (quien viene del formulario de Meta). El link sale de TALLER.grupo (lib/productos/taller.ts): cambiarlo ahí lo cambia en todo.
// El navegador interno de Instagram a veces no deja pasar a WhatsApp: por eso el link va visible y con botón de copiar.
// No decir que nadie ve los números (no está confirmado).

export default function GrupoAvisos({
  titulo = 'Último paso: entra al grupo de avisos del taller',
  texto = 'Es un grupo solo de avisos: ahí aviso primero cuando abra las inscripciones.',
  alTocar,
  alCopiar,
  className = '',
}: {
  titulo?: string;
  /** Modo apertura (25-nov-2026): ya abrieron las inscripciones, así que no se dice «cuando abra». */
  texto?: string;
  alTocar?: () => void;
  alCopiar?: () => void;
  className?: string;
}) {
  const [copiado, setCopiado] = useState(false);

  const copiar = async () => {
    alCopiar?.();
    let ok = false;
    try {
      await navigator.clipboard.writeText(TALLER.grupo);
      ok = true;
    } catch {
      // Sin permiso de portapapeles (algunos navegadores internos): copia con un campo temporal.
      try {
        const t = document.createElement('textarea');
        t.value = TALLER.grupo;
        t.setAttribute('readonly', '');
        t.style.position = 'fixed';
        t.style.opacity = '0';
        document.body.appendChild(t);
        t.select();
        ok = document.execCommand('copy');
        t.remove();
      } catch {
        ok = false;
      }
    }
    if (ok) {
      setCopiado(true);
      setTimeout(() => setCopiado(false), 3000);
    }
  };

  return (
    <div className={`rounded-2xl border border-[#2175a1]/50 bg-[#2175a1]/15 p-4 text-left ${className}`}>
      <p className="font-serif text-[1.3rem] leading-snug text-white">{titulo}</p>
      <p className="mt-2 text-[15px] leading-snug text-slate-200">
        {texto}
      </p>
      <a
        href={TALLER.grupo}
        onClick={() => alTocar?.()}
        className="mt-4 inline-flex min-h-[56px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#FF3D8B] px-4 text-center text-[length:clamp(16px,5vw,18px)] font-bold leading-tight text-white shadow-rosa transition-colors duration-200 hover:bg-[#ff5c9f] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/70"
      >
        Entrar al grupo de WhatsApp
        <ArrowRight className="h-5 w-5 shrink-0" aria-hidden />
      </a>
      <p className="mt-4 text-sm font-medium text-white">¿No se abrió? Copia el link</p>
      <p className="mt-1 break-all rounded-lg bg-[#0f172a]/70 px-3 py-2 font-mono text-[13px] text-slate-200 select-all">{TALLER.grupo}</p>
      <button
        type="button"
        onClick={copiar}
        className="mt-2 inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-white/25 px-4 text-base font-semibold text-white transition hover:border-[#5fb2dd] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5fb2dd]"
      >
        {copiado ? <Check className="h-5 w-5" aria-hidden /> : <Copy className="h-5 w-5" aria-hidden />}
        <span aria-live="polite">{copiado ? 'Link copiado' : 'Copiar el link'}</span>
      </button>
      {copiado && <p className="mt-2 text-center text-sm text-slate-300">Pégalo en Safari, Chrome o en tu WhatsApp.</p>}
    </div>
  );
}
