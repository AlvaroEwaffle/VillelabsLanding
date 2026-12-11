'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { registrarLead } from '@/lib/productos/leads';
import { correoValido } from '@/lib/productos/esqueleto/parcial';
import { origenVisita } from '@/lib/productos/origen';
import { usePerfil } from '@/lib/productos/perfil';
import { URL_GUIA, type IdRubro } from './variantes';

// Formulario de /arma-tu-agente/empresas (Taller Enterprise, borrador 9-dic-2026). Mismo backend que /inscripcion-taller y el
// diagnóstico: lib/productos/leads.ts → registrarLead → Fidelidapp (cuenta «Alvaro Villena», POST /api/landing/register) con las
// etiquetas villelab-productos, producto:enterprise-guia, rubro:<variante>, empresa:<?empresa=>, ubicacion:<hero|cierre>,
// canal/subcanal/fbclid (lib/productos/origen.ts) y los UTM. Sale el aviso de Slack «Nuevo registro en enterprise-guia» (solo en
// villelab.com) y el Lead del píxel de Meta. Con ?qa, src=qa…, utm_source=qa o navegador automatizado NO registra nada.
// Lo que falta para que la guía llegue sola al correo: ver README de la entrega (no hay secuencia para producto:enterprise-guia).

const claseInput =
  'block min-h-[46px] w-full rounded-xl border-2 border-[#1E2C48] bg-[#070B18] px-4 text-lg text-[#F1F5F9] placeholder:text-[#96AAC8]/80 focus:border-[#5FB2DD] focus:outline-none focus:ring-2 focus:ring-[#5FB2DD]/40';

const claseBoton =
  'inline-flex min-h-[56px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FF3D8B] px-4 text-[1.15rem] font-bold text-[#070B18] shadow-[0_8px_24px_-8px_rgba(255,61,139,.7)] transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F1F5F9]/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111A2E] disabled:cursor-not-allowed disabled:opacity-60';

export default function FormularioGuia({
  rubro,
  empresa,
  ubicacion,
}: {
  rubro: IdRubro;
  empresa: string;
  ubicacion: 'hero' | 'cierre';
}) {
  const id = useId();
  const caja = useRef<HTMLDivElement>(null);
  const [escrito, setNombre] = useState<string | null>(null);
  const [correo, setCorreo] = useState('');
  const [error, setError] = useState('');
  const [estado, setEstado] = useState<'editando' | 'enviando' | 'listo'>('editando');
  const [esPrueba, setEsPrueba] = useState(false);
  const perfil = usePerfil();

  // Link personalizado (?@usuario~clave): prellena (sin efecto: mientras no escriban, el valor sale del perfil) solo el nombre, nunca el correo, y solo si no han escrito nada.
  const nombre = escrito ?? perfil?.nombre ?? '';

  useEffect(() => {
    if (estado === 'listo') caja.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [estado]);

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
        producto: 'enterprise-guia',
        // En el aviso de Slack caben 6 datos: van primero los que sirven para personalizar el seguimiento.
        detalles: {
          rubro,
          empresa: empresa || undefined,
          canal,
          ubicacion,
          subcanal,
          fbclid,
          origen: 'arma-tu-agente-empresas',
          ig: perfil?.usuario,
        },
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
      (w.dataLayer = w.dataLayer ?? []).push({ event: 'enterprise_guia_registro', rubro, ubicacion, pagina: 'arma-tu-agente-empresas' });
    } catch {
      /* nunca rompe la página */
    }
  };

  const primerNombre = nombre.trim().split(/\s+/)[0];

  if (estado === 'listo') {
    return (
      <div ref={caja} role="status" className="text-left">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/taller16/gracias.png"
          width={200}
          height={104}
          alt=""
          aria-hidden
          style={{ imageRendering: 'pixelated' }}
          className="mx-auto mb-2 block"
        />
        <p className="font-serif text-[1.6rem] leading-tight text-[#F1F5F9]">
          ¡Gracias{primerNombre ? `, ${primerNombre}` : ''}! <span className="text-[#FF3D8B]">Tu guía está lista.</span>
        </p>
        <p className="mt-1 text-lg leading-snug text-[#F1F5F9]/90">Son 5 minutos: el trabajo previo, el día y el seguimiento.</p>
        <a href={`${URL_GUIA}?src=enterprise-${ubicacion}`} className={`mt-4 ${claseBoton}`}>
          Abrir la guía
          <ArrowRight className="h-6 w-6" aria-hidden />
        </a>
        <p className="mt-3 text-base leading-snug text-[#96AAC8]">También te la mando a tu correo. Gracias por tu tiempo.</p>
        {esPrueba && <p className="mt-2 text-base text-[#96AAC8]">[prueba: no se registró nada]</p>}
      </div>
    );
  }

  return (
    <form noValidate onSubmit={enviar} className="space-y-1.5 text-left" aria-label="Recibir la guía interactiva del método">
      <div>
        <label htmlFor={`${id}-nombre`} className="block text-[0.95rem] font-medium text-[#F1F5F9]">
          Tu nombre
        </label>
        <input
          id={`${id}-nombre`}
          type="text"
          autoComplete="name"
          maxLength={60}
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className={claseInput}
        />
      </div>
      <div>
        <label htmlFor={`${id}-correo`} className="block text-[0.95rem] font-medium text-[#F1F5F9]">
          Tu correo de trabajo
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
          aria-describedby={error ? `${id}-error` : `${id}-nota`}
          className={claseInput}
        />
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="text-base text-[#FF3D8B]">
          {error}
        </p>
      )}
      <div className="pt-1.5">
        <button type="submit" disabled={estado === 'enviando'} className={claseBoton}>
          {estado === 'enviando' ? 'Enviando…' : 'Quiero la guía (5 min)'}
          {estado === 'enviando' ? null : <ArrowRight className="h-6 w-6" aria-hidden />}
        </button>
      </div>
      <p id={`${id}-nota`} className="text-[0.88rem] leading-snug text-[#96AAC8]">
        Sin costo. Te das de baja cuando quieras.
      </p>
    </form>
  );
}
