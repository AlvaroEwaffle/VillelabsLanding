'use client';

import { useEffect, useRef } from 'react';
import { iniciar } from './conversacion';

export default function Arma() {
  const raiz = useRef<HTMLElement>(null);
  useEffect(() => (raiz.current ? iniciar(raiz.current) : undefined), []);
  return (
    <main className="arma" ref={raiz}>
      <div className="app">
        <header>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/armatuagente-robot.png" alt="" width={52} height={52} />
          <div>
            <h1>Arma tu asistente en 3 pasos</h1>
            <p>Conversas y te llevas un archivo de texto</p>
          </div>
          <button type="button" className="re">Partir de nuevo</button>
        </header>
        <div className="pasos" aria-label="Avance">
          <div>1 · La tarea</div>
          <div>2 · Los límites</div>
          <div>3 · Tu negocio (opcional)</div>
        </div>
        <div className="log" role="log" aria-live="polite" />
        <form className="f">
          <textarea rows={1} maxLength={1500} aria-label="Tu respuesta" placeholder="Escribe aquí" />
          <button type="submit">Enviar</button>
        </form>
        <p className="nota">
          Conversas con una IA y Álvaro puede leer la conversación. No escribas claves ni datos de tus clientes.{' '}
          <a href="/privacidad">Privacidad</a>
          {' · Arma tu Agente es un programa de '}
          <a href="https://villelab.com/?utm_source=armatuagente&utm_medium=pie&utm_campaign=arma">Villelab</a>
        </p>
      </div>
    </main>
  );
}
