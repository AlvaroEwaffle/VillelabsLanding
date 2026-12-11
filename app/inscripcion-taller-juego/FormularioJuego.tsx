'use client';

import { useId, useState } from 'react';
import { ArrowRight, CalendarPlus } from 'lucide-react';
import { registrarEvento } from '@/lib/productos/eventos';
import { registrarLead } from '@/lib/productos/leads';
import { correoValido } from '@/lib/productos/esqueleto/parcial';
import { origenVisita } from '@/lib/productos/origen';
import { LIVE } from '@/lib/productos/live';
import type { PerfilVisita } from '@/lib/productos/perfil';
import { detalleExpTaller } from '@/lib/productos/exp-taller';

// Formulario del cierre de /inscripcion-taller-juego (10-dic-2026). Copia la lógica de envío de
// app/inscripcion-taller/FormularioInscripcion.tsx (que no se toca: otro agente la está reordenando), con los campos que pidió
// Álvaro para el cierre: caja de comentarios grande, nombre, correo y el botón «Me lanzo a armar mi agente». Sin WhatsApp.
//
// Registro: el MISMO de la landing (lib/productos/leads.ts → Fidelidapp, cuenta «Alvaro Villena», producto «live-16dic»), así que
// cuenta como inscrito al live en Fidelidapp, en el aviso de Slack «Nuevo registro en live-16dic» y en estado-funnel.mjs.
// Para comparar las dos versiones, los detalles abren con `variante: juego` y `origen: inscripcion-taller-juego` (etiquetas
// variante:juego y origen:inscripcion-taller-juego en Fidelidapp; primeros datos del aviso de Slack). También van `xp` y
// `comentario: si|no`. El texto del comentario viaja aparte, como «paso» en el hilo de Slack de la visita (hasta ~150 caracteres;
// las etiquetas de Fidelidapp no sirven para texto libre).
// Con ?qa, ?src=qa…, utm_source=qa o navegador automatizado NO registra nada: muestra el gracias simulado y lo dice.
// 10-dic-2026 (EXP-TALLER, A/B tradicional vs juego): además `exp: taller-ab-B` (etiqueta exp:taller-ab-b) y «[EXP-TALLER B]» en el aviso
// de Slack (lib/productos/exp-taller.ts). Respaldo: *.bak-1210-ab.

const claseInput =
  'block w-full rounded-xl border-2 border-[#1E2C48] bg-[#070B18] px-4 text-lg text-[#F1F5F9] placeholder:text-[#96AAC8] focus:border-[#5FB2DD] focus:outline-none focus:ring-2 focus:ring-[#5FB2DD]/40';

const claseBoton =
  'inline-flex min-h-[56px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FF3D8B] px-4 text-[1.15rem] font-bold text-[#070B18] shadow-[0_8px_24px_-8px_rgba(255,61,139,.7)] transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F1F5F9]/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070B18] disabled:cursor-not-allowed disabled:opacity-60';

/** «Agregar a Google Calendar»: 16-dic-2026 de 17:00 a 18:00 (45 min + 15 de preguntas) en America/Santiago. */
const CALENDARIO = `https://calendar.google.com/calendar/render?${new URLSearchParams({
  action: 'TEMPLATE',
  text: 'Taller en vivo · Arma tu agente (Álvaro Villena IA)',
  dates: '20261216T170000/20261216T180000',
  ctz: 'America/Santiago',
  details:
    'Por YouTube Live, sin costo. 45 minutos para armar tu agente y 15 de preguntas. Antes del taller te escribo a tu correo con el link. Llega desde tu computador y con ganas de probar algo nuevo.',
  location: 'YouTube Live',
}).toString()}`;

export default function FormularioJuego({
  xp,
  perfil,
  onListo,
}: {
  xp: number;
  perfil: PerfilVisita | null;
  /** Avisa a la guía que la persona quedó inscrita (para recoger el texto de arriba y que el gracias quepa). */
  onListo?: () => void;
}) {
  const id = useId();
  const [escrito, setNombre] = useState<string | null>(null);
  const [correo, setCorreo] = useState('');
  const [comentario, setComentario] = useState('');
  const [error, setError] = useState('');
  const [estado, setEstado] = useState<'editando' | 'enviando' | 'listo'>('editando');
  const [esPrueba, setEsPrueba] = useState(false);

  // Link personalizado (?@usuario~clave): prellena solo el nombre (nunca el correo), mientras la persona no escriba otro.
  const nombre = escrito ?? perfil?.nombre ?? '';

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (estado === 'enviando') return;
    if (!correoValido(correo)) return setError('Revisa tu correo: parece que le falta algo.');
    setError('');
    setEstado('enviando');
    const { canal, subcanal, fbclid, prueba } = origenVisita();
    const texto = comentario.replace(/\s+/g, ' ').trim();
    let ok = true;
    if (!prueba) {
      ok = await registrarLead({
        nombre: nombre.trim().slice(0, 60) || 'Sin nombre',
        correo: correo.trim(),
        producto: LIVE.producto,
        detalles: {
          // EXP-TALLER (10-dic-2026, A/B con /armatuagente): esta es la B. Primero, para que nunca quede fuera del aviso de Slack.
          exp: detalleExpTaller('B'),
          variante: 'juego',
          origen: 'inscripcion-taller-juego',
          src: LIVE.producto,
          canal,
          subcanal,
          fbclid,
          xp: String(xp),
          comentario: texto ? 'si' : 'no',
          ig: perfil?.usuario,
        },
        avisoDetallesPrimero: true,
      });
      if (texto) registrarEvento('paso', { detalle: `juego · comentario: «${texto.slice(0, 150)}»` });
    }
    const sinConexion = typeof navigator !== 'undefined' && navigator.onLine === false;
    if (!ok && sinConexion) {
      setEstado('editando');
      return setError('No se pudo enviar: parece que no tienes conexión. Revisa tu internet y vuelve a intentarlo.');
    }
    setEsPrueba(prueba);
    setEstado('listo');
    onListo?.();
    if (prueba) return;
    try {
      const w = window as Window & { dataLayer?: unknown[] };
      (w.dataLayer = w.dataLayer ?? []).push({
        event: 'live_registro',
        lm_src: LIVE.producto,
        pagina: 'inscripcion-taller-juego',
        variante: 'juego',
      });
    } catch {
      /* nunca rompe la página */
    }
  };

  const primerNombre = nombre.trim().split(/\s+/)[0];

  if (estado === 'listo') {
    return (
      <div role="status" className="gj-revela text-left">
        <p className="font-serif text-[1.7rem] leading-tight text-[#F1F5F9]">
          ¡Gracias{primerNombre ? `, ${primerNombre}` : ''}! <span className="text-[#7EC1E8]">Tu lugar quedó listo.</span>
        </p>
        <p className="mt-3 border-2 border-[#1E2C48] bg-[#111A2E] p-3 text-lg leading-snug text-[#7EC1E8]">
          <span className="block">Miércoles 16-dic · 17:00 (Chile)</span>
          <span className="block">45&nbsp;min + 15 de preguntas · por YouTube Live</span>
          <span className="mt-1 block text-[#F1F5F9]">Antes del taller te escribo a tu correo con el link.</span>
        </p>
        <a
          href={CALENDARIO}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-full bg-[#FF3D8B] px-4 text-center text-[1.15rem] font-bold text-[#070B18] transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F1F5F9]/80"
        >
          <CalendarPlus className="h-6 w-6 shrink-0" aria-hidden />
          Agregar a mi calendario
        </a>
        <p className="mt-3 text-base leading-snug text-[#96AAC8]">Llega desde tu computador y con ganas de probar algo nuevo.</p>
        {esPrueba && <p className="mt-2 text-base text-[#96AAC8]">[prueba: no se registró nada]</p>}
      </div>
    );
  }

  return (
    <form noValidate onSubmit={enviar} className="space-y-2 text-left" aria-label="Inscribirme al Taller en vivo del 16 de diciembre">
      <div>
        <label htmlFor={`${id}-comentario`} className="block pb-0.5 text-base font-medium text-[#F1F5F9]">
          Tu comentario <span className="font-normal text-[#96AAC8]">(opcional)</span>
        </label>
        <textarea
          id={`${id}-comentario`}
          rows={3}
          maxLength={600}
          value={comentario}
          onChange={(e) => setComentario(e.target.value)}
          placeholder="¿Qué te gustaría que tu agente te dejara listo primero?"
          className={`${claseInput} gj-comentario resize-none py-2.5 leading-snug`}
        />
      </div>
      <div>
        <label htmlFor={`${id}-nombre`} className="block pb-0.5 text-base font-medium text-[#F1F5F9]">
          Tu nombre
        </label>
        <input
          id={`${id}-nombre`}
          type="text"
          autoComplete="given-name"
          maxLength={60}
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className={`${claseInput} min-h-[48px]`}
        />
      </div>
      <div>
        <label htmlFor={`${id}-correo`} className="block pb-0.5 text-base font-medium text-[#F1F5F9]">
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
          className={`${claseInput} min-h-[48px]`}
        />
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="text-base text-[#FF3D8B]">
          {error}
        </p>
      )}
      <div>
        <button type="submit" disabled={estado === 'enviando'} className={claseBoton}>
          {estado === 'enviando' ? 'Enviando…' : 'Me lanzo a armar mi agente'}
          {estado === 'enviando' ? null : <ArrowRight className="h-6 w-6" aria-hidden />}
        </button>
      </div>
      <p className="text-base leading-snug text-[#96AAC8]">
        Sin costo. Uso tus datos para avisarte del taller y mandarte casos; cada correo trae cómo darte de baja.{' '}
        <a href="/privacidad" className="underline underline-offset-2 hover:text-[#F1F5F9]">
          Privacidad
        </a>
      </p>
    </form>
  );
}
