'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { ArrowRight, CalendarPlus } from 'lucide-react';
import { registrarEvento } from '@/lib/productos/eventos';
import { registrarLead } from '@/lib/productos/leads';
import { correoValido } from '@/lib/productos/esqueleto/parcial';
import { origenVisita } from '@/lib/productos/origen';
import { LIVE } from '@/lib/productos/live';
import { usePerfil } from '@/lib/productos/perfil';
import { detalleExpTaller } from '@/lib/productos/exp-taller';
import { CALENDARIO_TALLER, normalizarWhatsapp } from './taller16';

// Formulario de /inscripcion-taller (Taller en vivo «Paso 0: arma tu agente», miércoles 16-dic-2026, 17:00 de Chile; borrador
// 5-dic-2026). Mismo mecanismo que app/live/FormularioLive.tsx: lib/productos/leads.ts → Fidelidapp, cuenta «Alvaro Villena», con
// producto «live-16dic» → etiquetas villelab-productos, producto:live-16dic, origen:inscripcion-taller, src:live-16dic,
// canal:<utm_source de la URL o, si no viene, su src>, subcanal y fbclid si corresponde (lib/productos/origen.ts), computador:si|no,
// whatsapp:si (si lo dejó) y los UTM (leerUtm). Sale el aviso de Slack «Nuevo registro en live-16dic» (lo cuenta
// ~/.claude/embudo-villelab/estado-funnel.mjs como inscrito al live) y el evento Lead del píxel de Meta.
// WhatsApp opcional: viaja en el campo `phone` de /api/landing/register, el mismo que ya usan /diagnostic y el cotizador.
// Con ?qa, ?src=qa…, utm_source=qa o navegador automatizado NO registra: muestra el estado de gracias simulado y lo dice.
// 10-dic-2026 (links personalizados, lib/productos/perfil.ts): con ?@usuario~clave válido prellena el NOMBRE (nunca el correo) y
// manda `ig: <usuario>` en los detalles, para saber quién se inscribió desde su link.
// 10-dic-2026 00:34 (Álvaro, WA): botón «Me lanzo a armar mi agente». Con `conComentario` es el cierre de la página: caja de
// comentario (opcional) arriba, nombre y correo obligatorios, sin WhatsApp. Mismo registro live-16dic con `ubicacion: cierre` y
// `comentario: si`; /api/landing/register no tiene campo libre (los detalles se vuelven etiquetas cortas), así que el texto del
// comentario va a Slack por /api/evento (tipo «paso», en el mismo hilo del registro, en trozos de 150 caracteres). Con ?qa no sale nada.
// 10-dic-2026 (EXP-TALLER, A/B tradicional vs juego): el registro lleva `exp: taller-ab-A` (etiqueta exp:taller-ab-a) y el aviso de Slack
// sale con «[EXP-TALLER A]» (lib/productos/exp-taller.ts). Respaldo: *.bak-1210-ab.

const claseInput =
  'block min-h-[48px] w-full rounded-xl border-2 border-[#1E2C48] bg-[#070B18] px-4 text-xl text-[#F1F5F9] placeholder:text-[#96AAC8]/70 focus:border-[#5FB2DD] focus:outline-none focus:ring-2 focus:ring-[#5FB2DD]/40';

const claseBoton =
  'inline-flex min-h-[60px] w-full cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#FF3D8B] px-3 text-[clamp(0.98rem,4.4vw,1.2rem)] font-bold text-[#070B18] shadow-[0_8px_24px_-8px_rgba(255,61,139,.7)] transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F1F5F9]/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111A2E] disabled:cursor-not-allowed disabled:opacity-60';

const TEXTO_BOTON = 'Me lanzo a armar mi agente';
const MAX_COMENTARIO = 900;

/** Manda el comentario al hilo de Slack del registro, en trozos que caben en un evento «paso» (170 caracteres). */
function avisarComentario(texto: string) {
  const limpio = texto.replace(/\s+/g, ' ').trim().slice(0, MAX_COMENTARIO);
  const trozos = limpio.match(/.{1,150}(\s|$)|.{1,150}/g)?.map((t) => t.trim()).filter(Boolean) ?? [];
  trozos.forEach((t, i) =>
    registrarEvento('paso', { detalle: `Comentario del taller${trozos.length > 1 ? ` (${i + 1}/${trozos.length})` : ''}: ${t}` }),
  );
}

export default function FormularioInscripcion({ conComentario = false }: { conComentario?: boolean }) {
  const id = useId();
  const caja = useRef<HTMLDivElement>(null);
  const [escrito, setNombre] = useState<string | null>(null);
  const [correo, setCorreo] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [comentario, setComentario] = useState('');
  const [error, setError] = useState('');
  const [estado, setEstado] = useState<'editando' | 'enviando' | 'listo'>('editando');
  const [esPrueba, setEsPrueba] = useState(false);
  const perfil = usePerfil();

  // Link personalizado: prellena (sin efecto: mientras no escriban, el valor sale del perfil) solo el nombre, y solo si la persona no ha escrito nada.
  const nombre = escrito ?? perfil?.nombre ?? '';

  // Al quedar inscrito, la caja de gracias sube a la vista (el teclado del celular suele dejarla tapada).
  useEffect(() => {
    if (estado === 'listo') caja.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [estado]);

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (estado === 'enviando') return;
    if (conComentario && !nombre.trim()) return setError('Escribe tu nombre, para saber quién me escribe.');
    if (!correoValido(correo)) return setError('Revisa tu correo: parece que le falta algo.');
    const tel = normalizarWhatsapp(whatsapp);
    if (whatsapp.trim() && !tel) return setError('Revisa tu WhatsApp (por ejemplo, +56 9 1234 5678) o déjalo en blanco.');
    setError('');
    setEstado('enviando');
    const { canal, subcanal, fbclid, prueba } = origenVisita();
    let ok = true;
    if (!prueba) {
      ok = await registrarLead({
        nombre: nombre.trim().slice(0, 60) || 'Sin nombre',
        correo: correo.trim(),
        whatsapp: tel || undefined,
        producto: LIVE.producto,
        detalles: {
          // EXP-TALLER (10-dic-2026, A/B con /inscripcion-taller-juego): esta es la A. Va primero para que nunca quede fuera del aviso.
          exp: detalleExpTaller('A'),
          origen: 'inscripcion-taller',
          src: LIVE.producto,
          canal,
          subcanal,
          fbclid,
          whatsapp: tel ? 'si' : undefined,
          ig: perfil?.usuario,
          ubicacion: conComentario ? 'cierre' : undefined,
          comentario: conComentario && comentario.trim() ? 'si' : undefined,
        },
        avisoDetallesPrimero: true,
      });
      // Va después del registro en la misma cadena de eventos, así cae en su hilo.
      if (conComentario && comentario.trim()) avisarComentario(comentario);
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
      (w.dataLayer = w.dataLayer ?? []).push({ event: 'live_registro', lm_src: LIVE.producto, pagina: 'inscripcion-taller' });
    } catch {
      /* nunca rompe la página */
    }
  };

  const primerNombre = nombre.trim().split(/\s+/)[0];

  if (estado === 'listo') {
    return (
      <div ref={caja} role="status" className="scroll-mt-4 text-left">
        {/* v2 (5-dic 20:21): pixel art del avatar y el robot celebrando (public/taller16/gracias.png, 200×104 a 1,5×). */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/taller16/gracias.png"
          width={300}
          height={156}
          alt=""
          aria-hidden
          style={{ imageRendering: 'pixelated' }}
          className="mx-auto mb-3 block"
        />
        <p className="font-serif text-[1.9rem] leading-tight text-[#F1F5F9]">
          ¡Gracias{primerNombre ? `, ${primerNombre}` : ''}! <span className="text-[#FF3D8B]">Tu lugar quedó listo.</span>
        </p>
        <p className="mt-2 text-xl leading-snug text-[#F1F5F9]">
          {conComentario && comentario.trim() ? 'Gracias por tu comentario: lo leo yo.' : 'Gracias por darte este tiempo.'}
        </p>
        <p className="mt-4 rounded-2xl border border-[#1E2C48] bg-[#070B18] p-4 text-lg leading-snug text-[#7EC1E8]">
          <span className="block">Miércoles 16-dic · 17:00 (Chile)</span>
          <span className="block">45&nbsp;min · por YouTube Live</span>
          <span className="mt-1 block text-[#F1F5F9]">Antes del taller te escribo a tu correo con el link.</span>
        </p>
        <a
          href={CALENDARIO_TALLER}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-[60px] w-full items-center justify-center gap-2 rounded-full bg-[#FF3D8B] px-4 text-center text-[1.2rem] font-bold text-[#070B18] transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F1F5F9]/80"
        >
          <CalendarPlus className="h-6 w-6 shrink-0" aria-hidden />
          Agregar a mi calendario
        </a>
        <div className="mt-6 border-t border-[#1E2C48] pt-5">
          <p className="text-lg font-semibold text-[#F1F5F9]">Una pregunta para ti</p>
          <p className="mt-1 text-xl leading-snug text-[#F1F5F9]">
            Cuando te escriba, respóndeme con una línea:{' '}
            <strong className="text-[#FFC850]">¿qué te gustaría que tu agente te dejara listo primero?</strong> Lo leo yo.
          </p>
        </div>
        <p className="mt-5 text-lg leading-snug text-[#96AAC8]">Llega desde tu computador y con ganas de probar algo nuevo.</p>
        {esPrueba && <p className="mt-3 text-base text-[#96AAC8]">[prueba: no se registró nada]</p>}
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={enviar}
      className="space-y-2 text-left"
      aria-label={conComentario ? 'Cuéntame qué te parece e inscríbete al Taller del 16 de diciembre' : 'Inscribirme al Taller en vivo del 16 de diciembre'}
    >
      {conComentario && (
        <div>
          <label htmlFor={`${id}-comentario`} className="block pb-0.5 text-lg font-medium text-[#F1F5F9]">
            Tu comentario <span className="font-normal text-[#96AAC8]">(opcional)</span>
          </label>
          <textarea
            id={`${id}-comentario`}
            rows={5}
            maxLength={MAX_COMENTARIO}
            placeholder="¿Qué te parece? ¿Qué te gustaría que tu agente te dejara listo?"
            value={comentario}
            onChange={(e) => setComentario(e.target.value)}
            className={`${claseInput} min-h-[9.5rem] resize-y py-3 leading-snug`}
          />
        </div>
      )}
      <div>
        <label htmlFor={`${id}-nombre`} className="block pb-0.5 text-lg font-medium text-[#F1F5F9]">
          Tu nombre
        </label>
        <input
          id={`${id}-nombre`}
          type="text"
          autoComplete="given-name"
          required={conComentario || undefined}
          maxLength={60}
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className={claseInput}
        />
      </div>
      <div>
        <label htmlFor={`${id}-correo`} className="block pb-0.5 text-lg font-medium text-[#F1F5F9]">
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
      {!conComentario && (
      <div>
        <label htmlFor={`${id}-wa`} className="block pb-0.5 text-lg font-medium text-[#F1F5F9]">
          Tu WhatsApp <span className="font-normal text-[#96AAC8]">(opcional)</span>
        </label>
        <input
          id={`${id}-wa`}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="Para avisarte 1 hora antes"
          maxLength={20}
          value={whatsapp}
          onChange={(e) => setWhatsapp(e.target.value)}
          className={claseInput}
        />
      </div>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-lg text-[#FF3D8B]">
          {error}
        </p>
      )}
      <button type="submit" disabled={estado === 'enviando'} className={claseBoton}>
        {estado === 'enviando' ? 'Enviando…' : TEXTO_BOTON}
        {estado === 'enviando' ? null : <ArrowRight className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" aria-hidden />}
      </button>
      <p className="text-base leading-snug text-[#96AAC8]">
        Te escribo al correo con el link. Sin costo. Uso tus datos para avisarte del taller y mandarte casos; cada correo trae cómo darte
        de baja.
      </p>
    </form>
  );
}
