'use client';

import { useEffect, useState, useSyncExternalStore, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, FileText, FlaskConical, Hand, ListChecks, Rocket } from 'lucide-react';

/*
 * Panel del hero de /curso-por-correo (30-nov-2026, pedido de Álvaro: «más animaciones y los diseños del hero del home»).
 * Hermano de components/AgenteTrabajando.tsx: mismo marco y ritmo, pero cuenta el curso. Cada día se arma una parte del
 * asistente y abajo se ve lo que queda escrito. Solo azules y un rosa (guía de marca). Alturas reservadas: nada salta.
 * Con prefers-reduced-motion se muestra el final, quieto.
 */

const DIAS = [
  { icono: ListChecks, titulo: 'Eliges la tarea', kicker: 'Tu tarea', texto: '«¿Cuánto cuesta el despacho?» Es la que más se repite.' },
  { icono: FileText, titulo: 'Escribes lo que sabe', kicker: 'Tu hoja', texto: 'Sabe tus datos. Nunca promete un plazo.' },
  { icono: Hand, titulo: 'Pones los frenos', kicker: 'Tu regla', texto: 'Reclamo o descuento: te pasa la conversación.' },
  { icono: FlaskConical, titulo: 'Lo pones a prueba', kicker: 'Pregunta trampa', texto: '«¿Me lo dejas más barato?» Freno: eso lo decides tú.' },
  { icono: Rocket, titulo: 'Lo usas de a poco', kicker: 'Borrador listo', texto: 'Él te deja la respuesta. Tú la revisas y la mandas.' },
];
const FINAL = DIAS.length * 2; // dos tiempos por día: armando → listo; el último cuadro es todo listo

const RM = '(prefers-reduced-motion: reduce)';
const subRM = (cb: () => void) => {
  const mq = window.matchMedia(RM);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};

function Escribe({ texto, quieto }: { texto: string; quieto: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (quieto) return;
    const t = window.setInterval(() => setN((k) => (k >= texto.length ? k : k + 1)), 24);
    return () => window.clearInterval(t);
  }, [texto, quieto]);
  const visto = quieto ? texto.length : n;
  return (
    <span>
      {texto.slice(0, visto)}
      <span className="opacity-0">{texto.slice(visto)}</span>
    </span>
  );
}

export default function PanelCurso({ avatar }: { avatar?: ReactNode }) {
  const [idx, setIdx] = useState(0);
  const quieto = useSyncExternalStore(subRM, () => window.matchMedia(RM).matches, () => false);

  useEffect(() => {
    if (quieto) return;
    const dur = idx === FINAL ? 2600 : idx % 2 === 0 ? 2300 : 700;
    const t = window.setTimeout(() => setIdx((i) => (i + 1) % (FINAL + 1)), dur);
    return () => window.clearTimeout(t);
  }, [idx, quieto]);

  const q = quieto ? FINAL : idx;
  const todo = q === FINAL;
  const activo = todo ? DIAS.length - 1 : Math.floor(q / 2);
  const listos = todo ? DIAS.length : activo + (q % 2);
  const d = DIAS[activo];

  return (
    <div
      className="relative w-full min-w-0 max-w-lg rounded-2xl border border-white/10 bg-slate-900/70 p-5 text-left shadow-[0_0_60px_-20px_rgba(33,117,161,0.6)] backdrop-blur-sm"
      role="img"
      aria-label="Demostración: en cinco días eliges una tarea, escribes lo que sabe tu asistente, pones los frenos, lo pruebas y lo usas de a poco. Él deja el borrador y tú lo revisas."
    >
      <div className="flex items-end gap-3">
        {avatar ? <div className="-mt-14 w-24 shrink-0">{avatar}</div> : null}
        <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#5fb2dd]">Tu primer asistente</p>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-2.5 py-1 font-mono text-xs text-slate-200">
            <span className={`h-1.5 w-1.5 rounded-full ${todo ? 'bg-[#FF3D8B]' : 'bg-[#5fb2dd]'} ${quieto || todo ? '' : 'animate-pulse'}`} />
            {todo ? 'Probado' : `Día ${activo + 1} de 5`}
          </span>
        </div>
      </div>

      <ul className="mt-4 space-y-2">
        {DIAS.map((x, i) => {
          const listo = i < listos;
          const enCurso = !listo && i === activo;
          const Icono = x.icono;
          return (
            <li
              key={x.titulo}
              className={`flex h-12 items-center gap-3 rounded-xl border px-3 transition-colors duration-300 ${
                enCurso ? 'border-[#2175a1] bg-[#2175a1]/20' : listo ? 'border-white/5 bg-white/[0.03]' : 'border-white/10 bg-white/[0.04]'
              }`}
            >
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors duration-300 ${listo ? 'bg-[#2175a1] text-white' : enCurso ? 'bg-[#2175a1]/40 text-sky-100' : 'bg-white/5 text-slate-400'}`}>
                {listo ? <Check className="h-4 w-4" /> : <Icono className="h-4 w-4" />}
              </span>
              <span className={`min-w-0 flex-1 truncate text-sm ${enCurso || listo ? 'text-white' : 'text-slate-300'}`}>{x.titulo}</span>
              <span className={`shrink-0 font-mono text-xs ${listo ? 'text-[#5fb2dd]' : enCurso ? 'text-sky-100' : 'text-slate-400'}`}>
                {listo ? 'Listo' : enCurso ? 'Armando' : `Día ${i + 1}`}
              </span>
            </li>
          );
        })}
      </ul>

      <div className="relative mt-3 h-[92px] overflow-hidden rounded-xl border border-dashed border-white/15 px-4 py-3">
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={activo}
            initial={quieto ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={quieto ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
          >
            <p className={`font-mono text-xs uppercase tracking-[0.16em] ${activo === 4 ? 'text-[#ff7db3]' : 'text-[#5fb2dd]'}`}>{d.kicker}</p>
            <p className="mt-1.5 text-base leading-snug text-white">
              <Escribe key={activo} texto={d.texto} quieto={quieto} />
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 border-t border-white/5 pt-3">
        <p className="font-mono text-xs text-slate-400">{listos} de 5 lecciones</p>
        <div className="flex gap-1" aria-hidden="true">
          {DIAS.map((_, i) => (
            <span key={i} className={`h-1 w-6 rounded-full transition-colors duration-300 ${i < listos ? 'bg-[#5fb2dd]' : i === activo ? 'bg-[#2175a1]' : 'bg-white/10'}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
