'use client';

import { useEffect, useState } from 'react';
import { DISCOVERY_CALL_URL } from '@/lib/scheduling';

/*
 * /agendar (24-nov-2026): el agendador de Capu embebido, igual que ewaffle.cl/agendar.
 * - ?ref=<origen> (letras, números, guion; máx. 40): se pasa al agendador como ?ref= y se registra en el dataLayer
 *   (evento agendar_vista, y agendar_reserva al confirmar).
 * - Capu avisa la reserva con postMessage {type:'capu:booking-confirmed'}; ahí se lleva la ventana completa a
 *   /reserva-confirmada (que es la que cuenta la conversión), para que no se cargue dentro del iframe.
 * - Respaldo: «¿No carga? Ábrelo aquí» abre el mismo link de Capu en otra pestaña (emite booking_click).
 * El iframe se pinta después de montar para que su src ya lleve el ref y no cargue dos veces.
 */
const CAPU_ORIGIN = new URL(DISCOVERY_CALL_URL).origin;

function alDataLayer(evento: Record<string, unknown>) {
  try {
    window.dataLayer = window.dataLayer ?? [];
    window.dataLayer.push(evento);
  } catch {
    /* nunca rompe la página */
  }
}

export default function AgendarContent() {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    const ref = (new URLSearchParams(window.location.search).get('ref') ?? '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40);
    // El ref solo existe en el navegador (export estático): se fija una vez, al montar.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSrc(ref ? `${DISCOVERY_CALL_URL}?ref=${ref}` : DISCOVERY_CALL_URL);
    alDataLayer({ event: 'agendar_vista', agendar_ref: ref || 'directo' });

    let listo = false;
    const alMensaje = (e: MessageEvent) => {
      if (e.origin !== CAPU_ORIGIN || listo) return;
      const d = e.data as { type?: string; bookingId?: unknown } | null;
      if (!d || d.type !== 'capu:booking-confirmed') return;
      listo = true;
      const id = typeof d.bookingId === 'string' ? d.bookingId.slice(0, 80) : '';
      alDataLayer({ event: 'agendar_reserva', agendar_ref: ref || 'directo' });
      const destino = `/reserva-confirmada?source=agendar${ref ? `-${ref}` : ''}${id ? `&booking_id=${encodeURIComponent(id)}` : ''}`;
      setTimeout(() => {
        window.location.href = destino;
      }, 300);
    };
    window.addEventListener('message', alMensaje);
    return () => window.removeEventListener('message', alMensaje);
  }, []);

  return (
    <main id="main" className="min-h-screen bg-slate-950 px-4 pb-16 pt-24 text-white md:pt-32">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-light leading-tight md:text-4xl">Agenda una reunión conmigo</h1>
        <p className="mt-3 max-w-2xl text-lg font-light leading-relaxed text-white/70">
          Elige el día y la hora que te acomoden. Conversamos de tu negocio y vemos si un asistente te sirve.
        </p>

        <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-white">
          {src ? (
            <iframe
              src={src}
              title="Agenda de reuniones con Álvaro"
              className="block h-[88vh] min-h-[640px] w-full border-0 md:h-[820px]"
            />
          ) : (
            <div className="flex h-[88vh] min-h-[640px] items-center justify-center text-base text-slate-600 md:h-[820px]">
              Cargando la agenda…
            </div>
          )}
        </div>

        <p className="mt-4 text-base text-white/70">
          ¿No carga?{' '}
          <a
            href={DISCOVERY_CALL_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-track-location="agendar_respaldo"
            className="inline-flex min-h-[44px] items-center font-semibold text-[#5fb2dd] underline underline-offset-4 hover:text-white"
          >
            Ábrelo aquí
          </a>
        </p>
      </div>
    </main>
  );
}
