'use client';

import { useEffect, useRef, useState } from 'react';
import GrupoAvisos from './GrupoAvisos';
import { medirCalificacion, medirGrupoCorreo, type Respuestas } from './medicion';

// Calificación después del correo (23-nov-2026, sí de Álvaro por WhatsApp 16:17; referencia en
// ~/.claude/marca-alvaro/tendencias/referencia-2026-11-23-embudo-tally-car.md). El registro en Fidelidapp ya salió al enviar el
// correo: esto es opcional y se salta con «Ahora no». Una pregunta por pantalla, un toque cada una; al final, el grupo de avisos.
// Dónde quedan las respuestas: Slack #revenue-villelab (en el hilo del registro) y GA4 lista_calificacion. El registro público
// de Fidelidapp (POST /api/landing/register) responde 400 si el correo ya está en la cuenta, así que no sirve para sumar
// etiquetas al mismo contacto después del envío. Ver medicion.ts.

type Clave = keyof Respuestas;
type Pregunta = { clave: Clave; texto: string; opciones: { valor: string; texto: string }[] };

const PREGUNTAS: Pregunta[] = [
  {
    clave: 'negocio',
    texto: '¿Qué negocio tienes?',
    opciones: [
      { valor: 'clinica', texto: 'Clínica o consulta' },
      { valor: 'estudio-agencia', texto: 'Estudio o agencia' },
      { valor: 'tienda', texto: 'Tienda o comercio' },
      { valor: 'independiente', texto: 'Servicios independientes' },
      { valor: 'otro', texto: 'Otro' },
    ],
  },
  {
    clave: 'tarea',
    texto: '¿Qué tarea te quita más tiempo?',
    opciones: [
      { valor: 'mensajes', texto: 'Responder mensajes de clientes' },
      { valor: 'cotizaciones', texto: 'Cotizaciones y propuestas' },
      { valor: 'agenda', texto: 'Agenda y confirmaciones' },
      { valor: 'seguimiento', texto: 'Seguimiento de ventas' },
      { valor: 'administrativas', texto: 'Tareas administrativas' },
    ],
  },
  {
    clave: 'freno',
    texto: '¿Qué te ha frenado hasta ahora?',
    opciones: [
      { valor: 'por-donde-empezar', texto: 'No sé por dónde empezar' },
      { valor: 'tiempo', texto: 'Me falta tiempo' },
      { valor: 'tecnico', texto: 'Lo técnico me cuesta' },
      { valor: 'probe-no-resulto', texto: 'Probé y no me resultó' },
    ],
  },
];

export default function Calificacion({ apertura = false }: { apertura?: boolean }) {
  const [paso, setPaso] = useState(0);
  const [respuestas, setRespuestas] = useState<Respuestas>({});
  const caja = useRef<HTMLDivElement>(null);
  const primera = useRef(true);
  const terminado = paso >= PREGUNTAS.length;

  // Al cambiar de pantalla, el foco va al título nuevo (lector de pantalla) sin saltar la vista.
  useEffect(() => {
    if (primera.current) {
      primera.current = false;
      return;
    }
    caja.current?.querySelector<HTMLElement>('[data-titulo]')?.focus({ preventScroll: true });
  }, [paso]);

  const responder = (clave: Clave, valor: string) => {
    const nuevas = { ...respuestas, [clave]: valor };
    setRespuestas(nuevas);
    if (paso === PREGUNTAS.length - 1) medirCalificacion('completa', nuevas);
    setPaso(paso + 1);
  };

  const saltar = () => {
    const alguna = Object.keys(respuestas).length > 0;
    medirCalificacion(alguna ? 'parcial' : 'saltada', respuestas);
    setPaso(PREGUNTAS.length);
  };

  if (terminado) {
    return (
      <div ref={caja}>
        <GrupoAvisos
          className="mt-4"
          texto={apertura ? 'Es un grupo solo de avisos del taller. Sales cuando quieras.' : undefined}
          alTocar={() => medirGrupoCorreo('grupo')} alCopiar={() => medirGrupoCorreo('copiar')} />
      </div>
    );
  }

  const p = PREGUNTAS[paso];
  return (
    <div ref={caja} className="mt-4">
      <p className="text-[15px] font-semibold text-white">Tres preguntas rápidas (opcionales) para preparar el taller</p>
      <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#5fb2dd]">
        Pregunta {paso + 1} de {PREGUNTAS.length}
      </p>
      <p data-titulo="" tabIndex={-1} className="mt-2 font-serif text-[1.3rem] leading-snug text-white outline-none">
        {p.texto}
      </p>
      <div className="mt-3 space-y-2" role="group" aria-label={p.texto}>
        {p.opciones.map((o) => (
          <button
            key={o.valor}
            type="button"
            onClick={() => responder(p.clave, o.valor)}
            className="flex min-h-[52px] w-full cursor-pointer items-center rounded-xl border border-white/15 bg-white/[0.06] px-4 text-left text-base font-medium text-white transition hover:border-[#5fb2dd] hover:bg-[#2175a1]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5fb2dd]"
          >
            {o.texto}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={saltar}
        className="mx-auto mt-3 flex min-h-[44px] cursor-pointer items-center px-3 text-[15px] text-slate-300 underline underline-offset-4 hover:text-white"
      >
        Ahora no
      </button>
    </div>
  );
}
