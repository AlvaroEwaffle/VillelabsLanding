'use client';

// Chat del chibi (12-nov-2026): reemplaza al botón de WhatsApp en /curso, /esqueleto y /guia.
//  - A los 6 s (una vez por sesión) el chibi saluda: «Hola, ¿tienes dudas?».
//  - Preguntas listas con respuesta inmediata (lib/productos/chat.ts).
//  - Lo que la persona escribe va a Slack (/api/chat) y se responde en vivo desde ahí; el widget consulta cada 5 s.
//  - Si en 2 minutos nadie responde, ofrece seguir por WhatsApp.
//  - 24-nov-2026: en la portada funciona «a pedido» (lib/productos/chat.ts): sin burbuja ni saludo; lo abre el botón
//    «Pruébalo en vivo» con el evento EVENTO_ABRIR_CHAT, con foco en el campo de texto. Abre como MODAL (18:13, Álvaro:
//    «un modal que cubra casi todo»): fondo oscurecido, ~90 % del alto y hasta 720 px de ancho en escritorio, pantalla
//    completa en celular; cierra con la X, Escape o clic fuera; bloquea el scroll de la página; en celular su alto sigue
//    al área visible (visualViewport: alto y desplazamiento) para que con el teclado abierto se sigan viendo el
//    encabezado, los mensajes y el campo; fondo opaco; sin autofoco en pantallas táctiles.
//  - 24-nov-2026 19:36-19:37 (Álvaro probó en su iPhone): en la portada, saludo propio y sin preguntas listas; en todas
//    las rutas, tras enviar, burbuja «escribiendo» mientras se espera la respuesta (se va al llegar la respuesta o a los
//    2 min, cuando se pide el WhatsApp), y con el chat abierto esperando se consulta cada 3 s en vez de 5 s.
//  - 25-nov-2026 (Álvaro): el saludo no aparece al tiro: al abrir, ~2 s de «escribiendo» y luego el saludo. El saludo,
//    el acuse y toda respuesta del bot se escriben en vivo (componente Escribe, 32 c/s o más rápido para terminar en 5 s
//    como máximo), con caret. El texto completo está en el estado desde el inicio; la animación es solo visual. La marca
//    `vistos` (en sessionStorage, dentro de vl_chat) evita volver a animar al recargar. Con prefers-reduced-motion el
//    texto aparece de una. El lector de pantalla recibe el texto completo (región aria-live), no letra por letra.

import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { X, Send } from 'lucide-react';
import { EVENTO_ABRIR_CHAT, preguntasDe, rutaChatAPedido, rutaConChat } from '@/lib/productos/chat';
import { trackCTAClick } from '@/lib/ga4';
import { getLenis } from '@/lib/lenis';
import { eventosActivos, experimento, registrarEvento, sid } from '@/lib/productos/eventos';
import { leerUtm } from '@/lib/productos/utm';

/** Acuse del primer mensaje (Álvaro, 25-nov-2026: sin «en un ratito», que sonaba a horas). */
const ACUSE = 'Recibido. Ya te comento cómo podemos ayudarte.';

type Msg = { de: 'bot' | 'yo'; texto: string; ts?: string };
// vistos: cuántos mensajes ya se mostraron completos (los de índice menor no se vuelven a animar).
type Estado = { t?: string; k: string; msgs: Msg[]; desde?: string; ultimoEnvio?: number; pidioWa?: boolean; dejoWa?: boolean; vistos?: number };

const CLAVE = 'vl_chat';
const CLAVE_SALUDO = 'vl_chat_saludo';
const SALUDO = 'Hola, ¿tienes dudas? Elige una pregunta o escríbeme lo que quieras.';
// Portada: invita a escribir (no hay preguntas para elegir). Sin «automatizar»: palabra vetada en el texto público del sitio.
const SALUDO_PORTADA = '¡Hola! Soy el asistente de Álvaro. Te ayudo a ver qué tareas repetitivas de tu negocio se pueden automatizar. Cuéntame: ¿qué es lo que más se te repite en la semana?';
const SALUDOS = new Set([SALUDO, SALUDO_PORTADA]);
const ESPERA_WA = 120_000; // sin respuesta en 2 min → ofrecer WhatsApp
const ESPERA_MAX = 15 * 60_000; // deja de consultar a los 15 min del último mensaje
const ESPERA_SALUDO = 2000; // «escribiendo» antes del saludo
const CPS_BASE = 32; // caracteres por segundo del efecto de escritura
const MAX_ESCRITURA = 5000; // ninguna escritura dura más de 5 s: si el texto es largo, sube la velocidad

function sinMovimiento(): boolean {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

/** Escribe `texto` de a poco con un caret. El resto del texto ocupa su lugar invisible: la burbuja no cambia de tamaño. */
function Escribe({ texto, onPaso, onFin }: { texto: string; onPaso: (caret: HTMLElement | null) => void; onFin: () => void }) {
  const [n, setN] = useState(0);
  const caret = useRef<HTMLSpanElement>(null);
  const fin = useRef(onFin);
  const paso = useRef(onPaso);
  useEffect(() => {
    fin.current = onFin;
    paso.current = onPaso;
  });
  useEffect(() => {
    if (sinMovimiento()) {
      fin.current();
      return;
    }
    const cps = Math.max(CPS_BASE, (texto.length * 1000) / MAX_ESCRITURA);
    const t0 = performance.now();
    let id = 0;
    const tick = (t: number) => {
      const k = Math.min(texto.length, Math.floor(((t - t0) * cps) / 1000));
      setN(k);
      if (k >= texto.length) {
        fin.current();
        return;
      }
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [texto]);
  useEffect(() => {
    paso.current(caret.current);
  }, [n]);
  return (
    <span aria-hidden>
      {texto.slice(0, n)}
      <span ref={caret} className="relative inline-block h-[1em] w-0 align-[-0.15em]">
        <span className="absolute left-0 top-0 h-full w-[2px] animate-pulse bg-[#5fb2dd]" />
      </span>
      <span className="invisible">{texto.slice(n)}</span>
    </span>
  );
}

function claveNueva(): string {
  const a = new Uint8Array(12);
  crypto.getRandomValues(a);
  return Array.from(a, (b) => b.toString(16).padStart(2, '0')).join('');
}

function leerEstado(): Estado {
  try {
    const raw = sessionStorage.getItem(CLAVE);
    if (raw) {
      const e = JSON.parse(raw) as Estado;
      // Sesiones guardadas antes de la marca: todo lo que ya tenían se considera visto.
      return { ...e, vistos: e.vistos ?? e.msgs.length };
    }
  } catch {
    /* sin almacenamiento */
  }
  return { k: claveNueva(), msgs: [{ de: 'bot', texto: SALUDO }], vistos: 0 };
}

function guardar(e: Estado) {
  try {
    sessionStorage.setItem(CLAVE, JSON.stringify(e));
  } catch {
    /* sin almacenamiento */
  }
}

export default function ChatChibi() {
  const pathname = usePathname();
  const aPedido = rutaChatAPedido(pathname);
  const ruta = rutaConChat(pathname) ?? aPedido;
  const [abierto, setAbierto] = useState(false);
  const [saludo, setSaludo] = useState(false);
  const [estado, setEstado] = useState<Estado | null>(null);
  const [texto, setTexto] = useState('');
  const [wa, setWa] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState('');
  // Reloj para que la burbuja «escribiendo» se apague sola a los 2 min aunque no llegue nada.
  const [ahora, setAhora] = useState(0);
  const lista = useRef<HTMLDivElement>(null);
  // Saludo con espera: se pone en true ~2 s después de abrir (o al tiro si el chat ya venía de la sesión).
  const [saludoListo, setSaludoListo] = useState(false);
  // Texto completo del mensaje que se está escribiendo, para el lector de pantalla (de una vez, no letra por letra).
  const [anuncio, setAnuncio] = useState('');
  const campo = useRef<HTMLInputElement>(null);
  // Área realmente visible (alto y desplazamiento): en iOS, al abrir el teclado, Safari achica Y corre el viewport visual.
  const [vista, setVista] = useState<{ alto: number; arriba: number } | null>(null);
  // En celular no tapa el hero (igual que el botón de WhatsApp de antes): aparece recién al bajar.
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const f = () => setVisible(window.innerWidth >= 640 || window.scrollY > 480);
    f();
    window.addEventListener('scroll', f, { passive: true });
    window.addEventListener('resize', f);
    return () => {
      window.removeEventListener('scroll', f);
      window.removeEventListener('resize', f);
    };
  }, []);
  // En /cotizador también sube: ahí hay una barra fija abajo («Seguir»).
  const enCurso = ruta === '/curso' || ruta === '/cotizador';

  useEffect(() => {
    setEstado(leerEstado());
  }, []);

  const actualizar = useCallback((f: (e: Estado) => Estado) => {
    setEstado((prev) => {
      const n = f(prev ?? leerEstado());
      guardar(n);
      return n;
    });
  }, []);

  // A pedido: la página abre el panel con un evento (botón «Pruébalo en vivo» de la portada).
  useEffect(() => {
    if (!aPedido) return;
    const f = (e: Event) => {
      const origen = (e as CustomEvent<{ origen?: string }>).detail?.origen || 'pagina';
      setAbierto(true);
      setSaludo(false);
      trackCTAClick('pruebalo_en_vivo', `${window.location.pathname}:${origen}`);
      registrarEvento('chat', { detalle: `abrió el chat en ${aPedido} (${origen})` });
      // Autofoco solo con mouse: en pantallas táctiles el teclado taparía el saludo y las preguntas listas.
      if (!window.matchMedia('(pointer: coarse)').matches) window.setTimeout(() => campo.current?.focus({ preventScroll: true }), 80);
    };
    window.addEventListener(EVENTO_ABRIR_CHAT, f);
    return () => window.removeEventListener(EVENTO_ABRIR_CHAT, f);
  }, [aPedido]);

  // A pedido, abierto (modal): Escape cierra y la página de atrás no se mueve.
  // 24-nov-2026 (bug en iPhone, Álvaro: «apreté para escribir y como que se perdió el foco»): `overflow: hidden` no frena
  // el scroll de fondo en iOS Safari; al enfocar el campo la página se corría y el modal quedaba fuera de la vista. El
  // bloqueo que sí aguanta es fijar el <body> en su posición y devolver el scroll al cerrar.
  useEffect(() => {
    if (!aPedido || !abierto) return;
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAbierto(false);
    };
    document.addEventListener('keydown', tecla);
    const html = document.documentElement;
    const body = document.body;
    const y = window.scrollY;
    const antes = { overflow: html.style.overflow, position: body.style.position, top: body.style.top, width: body.style.width };
    html.style.overflow = 'hidden';
    body.style.position = 'fixed';
    body.style.top = `-${y}px`;
    body.style.width = '100%';
    getLenis()?.stop();
    return () => {
      document.removeEventListener('keydown', tecla);
      html.style.overflow = antes.overflow;
      body.style.position = antes.position;
      body.style.top = antes.top;
      body.style.width = antes.width;
      window.scrollTo({ top: y, behavior: 'instant' });
      const lenis = getLenis();
      lenis?.scrollTo(y, { immediate: true, force: true });
      lenis?.start();
    };
  }, [aPedido, abierto]);

  // A pedido, abierto: el modal ocupa EXACTAMENTE el área visible. Se siguen `resize` y `scroll` del viewport visual:
  // con el teclado abierto cambia el alto y, en iOS, también el desplazamiento (offsetTop); sin corregirlo, un elemento
  // `fixed` queda corrido hacia arriba y solo se ve el campo de texto.
  useEffect(() => {
    if (!aPedido || !abierto || !window.visualViewport) return;
    const vv = window.visualViewport;
    const f = () => setVista({ alto: Math.round(vv.height), arriba: Math.max(0, Math.round(vv.offsetTop)) });
    f();
    vv.addEventListener('resize', f);
    vv.addEventListener('scroll', f);
    return () => {
      vv.removeEventListener('resize', f);
      vv.removeEventListener('scroll', f);
      setVista(null);
    };
  }, [aPedido, abierto]);

  // Saludo a los 6 s de estar visible, una vez por sesión.
  useEffect(() => {
    if (!ruta || !visible || aPedido) return;
    let visto = false;
    try {
      visto = sessionStorage.getItem(CLAVE_SALUDO) === '1';
    } catch {
      /* sin almacenamiento */
    }
    if (visto) return;
    const id = window.setTimeout(() => {
      setSaludo(true);
      try {
        sessionStorage.setItem(CLAVE_SALUDO, '1');
      } catch {
        /* sin almacenamiento */
      }
    }, 6000);
    return () => window.clearTimeout(id);
  }, [ruta, visible, aPedido]);

  // Primer mensaje del bot aún no mostrado (los anteriores ya se vieron; los posteriores esperan su turno).
  const vistos = estado?.vistos ?? 0;
  const turno = estado ? estado.msgs.findIndex((m, i) => i >= vistos && m.de === 'bot') : -1;
  const esperandoSaludo = abierto && turno === 0 && !saludoListo;
  useEffect(() => {
    if (!abierto || saludoListo || turno !== 0) return;
    const id = window.setTimeout(() => setSaludoListo(true), ESPERA_SALUDO);
    return () => window.clearTimeout(id);
  }, [abierto, saludoListo, turno]);
  // Al empezar a escribirse un mensaje del bot, el lector de pantalla recibe su texto completo.
  const textoTurno = estado && turno >= 0 && !esperandoSaludo
    ? turno === 0 && !estado.msgs[0].ts && SALUDOS.has(estado.msgs[0].texto) ? (aPedido ? SALUDO_PORTADA : SALUDO) : estado.msgs[turno].texto
    : '';
  useEffect(() => {
    if (textoTurno) setAnuncio(textoTurno);
  }, [textoTurno]);

  // «Escribiendo»: desde el último envío hasta que llega una respuesta posterior a mi último mensaje, o 2 min.
  const ultimoYo = estado ? estado.msgs.map((m) => m.de).lastIndexOf('yo') : -1;
  const respondido = !!estado && estado.msgs.some((m, i) => i > ultimoYo && m.de === 'bot' && !!m.ts);
  const enEspera = !!estado?.ultimoEnvio && !respondido && !estado.pidioWa;
  const escribiendo = esperandoSaludo || (enEspera && ahora - (estado?.ultimoEnvio ?? 0) < ESPERA_WA);
  useEffect(() => {
    const desde = estado?.ultimoEnvio;
    if (!desde) return;
    setAhora(Date.now());
    const resto = desde + ESPERA_WA - Date.now();
    if (resto <= 0) return;
    const id = window.setTimeout(() => setAhora(Date.now()), resto + 50);
    return () => window.clearTimeout(id);
  }, [estado?.ultimoEnvio]);
  // Bajar al último mensaje.
  useEffect(() => {
    lista.current?.scrollTo({ top: lista.current.scrollHeight, behavior: 'smooth' });
  }, [estado?.msgs.length, abierto, estado?.pidioWa, vista?.alto, escribiendo, vistos]);

  // Mientras se escribe, la lista sigue al caret (sin moverse si ya está a la vista).
  const seguirCaret = useCallback((c: HTMLElement | null) => {
    const l = lista.current;
    if (!l || !c) return;
    const abajoCaret = c.getBoundingClientRect().bottom - l.getBoundingClientRect().top + l.scrollTop + 12;
    if (abajoCaret > l.scrollTop + l.clientHeight) l.scrollTop = abajoCaret - l.clientHeight;
  }, []);

  // Con el chat abierto y esperando respuesta se consulta cada 3 s; si no, cada 5 s como antes.
  const rapido = abierto && enEspera;

  // Consultar respuestas mientras haya un chat abierto en Slack y un mensaje reciente.
  useEffect(() => {
    if (!estado?.t || !estado.ultimoEnvio) return;
    let vivo = true;
    const consultar = async () => {
      const e = leerEstado();
      if (!e.t || !e.ultimoEnvio || Date.now() - e.ultimoEnvio > ESPERA_MAX) return;
      try {
        const q = new URLSearchParams({ t: e.t, k: e.k });
        if (e.desde) q.set('desde', e.desde);
        const r = await fetch(`/api/chat?${q}`, { cache: 'no-store' });
        if (r.ok) {
          const d = (await r.json()) as { respuestas?: { ts: string; texto: string }[] };
          const nuevas = (d.respuestas ?? []).filter((x) => !e.msgs.some((m) => m.ts === x.ts));
          if (vivo && nuevas.length) {
            actualizar((s) => ({
              ...s,
              msgs: [...s.msgs, ...nuevas.map((x) => ({ de: 'bot' as const, texto: x.texto, ts: x.ts }))],
              desde: nuevas[nuevas.length - 1].ts,
              pidioWa: s.pidioWa,
            }));
            setSaludo(false);
          }
        }
      } catch {
        /* reintenta en el próximo ciclo */
      }
      // 2 min sin respuesta desde el último mensaje → ofrecer WhatsApp (una vez).
      const s = leerEstado();
      const huboRespuesta = s.msgs.some((m) => m.de === 'bot' && m.ts);
      if (vivo && !huboRespuesta && !s.pidioWa && s.ultimoEnvio && Date.now() - s.ultimoEnvio > ESPERA_WA) {
        actualizar((x) => ({ ...x, pidioWa: true }));
      }
    };
    consultar();
    const id = window.setInterval(consultar, rapido ? 3000 : 5000);
    return () => {
      vivo = false;
      window.clearInterval(id);
    };
  }, [estado?.t, estado?.ultimoEnvio, actualizar, rapido]);

  if (!ruta || !estado) return null;
  const preguntas = preguntasDe(ruta);
  // A pedido y cerrado: no se pinta nada (ni burbuja ni saludo).
  if (aPedido && !abierto) return null;
  const yaPreguntadas = new Set(estado.msgs.filter((m) => m.de === 'yo').map((m) => m.texto));
  const textoDe = (m: Msg, i: number) => (i === 0 && m.de === 'bot' && !m.ts && SALUDOS.has(m.texto) ? (aPedido ? SALUDO_PORTADA : SALUDO) : m.texto);
  const terminoTurno = (i: number) => actualizar((s) => ({ ...s, vistos: Math.max(s.vistos ?? 0, i + 1) }));

  const abrir = () => {
    setAbierto(true);
    setSaludo(false);
    registrarEvento('chat', { detalle: `abrió el chat en ${ruta}` });
  };

  const preguntar = (p: { p: string; r: string }) => {
    actualizar((s) => ({ ...s, msgs: [...s.msgs, { de: 'yo', texto: p.p }, { de: 'bot', texto: p.r }] }));
    registrarEvento('chat', { detalle: `pregunta lista: ${p.p}` });
  };

  const postear = async (tipo: 'mensaje' | 'whatsapp', valor: string) => {
    const u = leerUtm();
    const r = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        tipo,
        sid: sid(),
        k: estado.k,
        t: estado.t,
        texto: valor,
        ruta: location.pathname,
        utm: [u.utm_source, u.utm_campaign].filter(Boolean).join(' / '),
        ...experimento(),
      }),
    });
    const d = (await r.json().catch(() => ({}))) as { ok?: boolean; t?: string; error?: string };
    if (!r.ok || !d.ok) throw new Error(d.error || 'error');
    return d.t;
  };

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    const v = texto.trim();
    if (!v || enviando) return;
    setError('');
    if (!eventosActivos()) {
      // localhost / pruebas automatizadas: no se manda a Slack.
      // Imita el flujo real (acuse + «escribiendo») para poder revisarlo en local; nunca llega respuesta.
      actualizar((s) => ({
        ...s,
        ultimoEnvio: Date.now(),
        msgs: [...s.msgs, { de: 'yo', texto: v }],
      }));
      setTexto('');
      window.setTimeout(() => actualizar((s) => ({ ...s, msgs: [...s.msgs, { de: 'bot', texto: `${ACUSE} (modo prueba: este mensaje no se envía)` }] })), 2500);
      return;
    }
    setEnviando(true);
    actualizar((s) => ({ ...s, msgs: [...s.msgs, { de: 'yo', texto: v }] }));
    setTexto('');
    try {
      const t = await postear('mensaje', v);
      const primera = !estado.t;
      actualizar((s) => ({
        ...s,
        t: t ?? s.t,
        ultimoEnvio: Date.now(),
      }));
      // Acuse a los 2,5 s (Álvaro, 25-nov: «que se tome unos 2 o 3 segundos»), solo en el primer mensaje.
      if (primera)
        window.setTimeout(
          () =>
            actualizar((s) => {
              // Si la respuesta real ya llegó, el acuse sobra.
              const iYo = s.msgs.map((m) => m.de).lastIndexOf('yo');
              if (s.msgs.some((m, i) => i > iYo && m.de === 'bot' && !!m.ts)) return s;
              return { ...s, msgs: [...s.msgs, { de: 'bot', texto: ACUSE }] };
            }),
          2500,
        );
      registrarEvento('chat', { detalle: 'escribió un mensaje en el chat' });
    } catch {
      setError('No se pudo enviar. Prueba de nuevo.');
    } finally {
      setEnviando(false);
    }
  };

  const enviarWa = async (e: React.FormEvent) => {
    e.preventDefault();
    const v = wa.trim();
    if (!/^\+?[\d\s-]{8,20}$/.test(v) || enviando) {
      setError('Escribe un número válido, por ejemplo +56 9 1234 5678.');
      return;
    }
    setError('');
    setEnviando(true);
    try {
      await postear('whatsapp', v);
      actualizar((s) => ({ ...s, dejoWa: true, msgs: [...s.msgs, { de: 'bot', texto: 'Listo, te escribo por WhatsApp a ese número.' }] }));
      registrarEvento('chat', { detalle: 'dejó su WhatsApp en el chat' });
    } catch {
      setError('No se pudo enviar. Prueba de nuevo.');
    } finally {
      setEnviando(false);
    }
  };

  const abajo = ruta === '/cotizador'
    ? 'bottom-[calc(env(safe-area-inset-bottom)+5.5rem)]'
    : enCurso || ruta === '/esqueleto' // 14-nov-2026: /esqueleto tiene barra fija «Siguiente» en celular (pasos 1–4)
    ? 'bottom-[calc(env(safe-area-inset-bottom)+5.5rem)] md:bottom-[calc(env(safe-area-inset-bottom)+1.5rem)]'
    : 'bottom-[calc(env(safe-area-inset-bottom)+1.5rem)]';

  return (
    <div
      data-sin-rastreo
      {...(aPedido ? { 'data-lenis-prevent': true, onClick: (e: React.MouseEvent) => e.target === e.currentTarget && setAbierto(false) } : {})}
      style={aPedido && vista ? { height: vista.alto, transform: `translateY(${vista.arriba}px)` } : undefined}
      className={
        aPedido
          ? // Modal: fondo oscurecido a pantalla completa; el panel va centrado (escritorio) o a pantalla completa (celular).
            // En celular el fondo es opaco: nunca se ve la página detrás, aunque el teclado mueva la vista.
            'fixed inset-x-0 top-0 z-[10000] flex h-[100dvh] items-stretch justify-center bg-[#0d1b2a] sm:items-center sm:bg-black/75 sm:p-6 sm:backdrop-blur-sm'
          : `fixed z-[9999] right-4 sm:right-6 ${abajo} flex flex-col items-end gap-3 transition-opacity duration-300 ${
              visible || abierto ? 'opacity-100' : 'pointer-events-none opacity-0'
            }`
      }
    >
      {abierto && (
        <section
          role="dialog"
          aria-label="Chat con el asistente de Álvaro"
          aria-modal={aPedido ? true : undefined}
          className={`flex flex-col overflow-hidden border-white/10 bg-[#0d1b2a] shadow-[0_18px_60px_rgba(0,0,0,0.45)] ${
            aPedido ? 'h-full w-full sm:h-[90%] sm:max-w-[720px] sm:rounded-2xl sm:border' : 'w-[min(22rem,calc(100vw-2rem))] rounded-2xl border'
          }`}
          style={aPedido ? undefined : { maxHeight: 'min(32rem, calc(100dvh - 9rem))' }}
        >
          <header className="flex shrink-0 items-center gap-3 border-b border-white/10 bg-[#13263b] px-4 py-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/chat/chibi-loop.webp" alt="" width={40} height={40} className="h-10 w-10 rounded-full bg-[#162a44]" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-white">Asistente de Álvaro</p>
              <p className="text-xs text-slate-400">{preguntas.length ? 'Preguntas al tiro · lo demás, en vivo' : 'Te respondo en vivo'}</p>
            </div>
            <button type="button" onClick={() => setAbierto(false)} aria-label="Cerrar chat" className="rounded-full p-1.5 text-slate-400 hover:bg-white/10 hover:text-white">
              <X className="h-5 w-5" />
            </button>
          </header>

          <div ref={lista} data-lenis-prevent className="min-h-0 flex-1 space-y-2 overflow-y-auto overscroll-contain px-4 py-3">
            {estado.msgs.map((m, i) => {
              // Los del bot posteriores al que está en turno esperan; el saludo espera además sus ~2 s.
              if (m.de === 'bot' && turno !== -1 && i > turno) return null;
              if (i === turno && esperandoSaludo) return null;
              const t = textoDe(m, i);
              return (
                <p
                  key={i}
                  className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3 py-2 text-sm leading-snug ${
                    m.de === 'yo' ? 'ml-auto bg-[#2175a1] text-white' : 'bg-white/[0.06] text-slate-200'
                  }`}
                >
                  {i === turno ? (
                    <>
                      <span className="sr-only">{t}</span>
                      <Escribe key={t} texto={t} onPaso={seguirCaret} onFin={() => terminoTurno(i)} />
                    </>
                  ) : (
                    t
                  )}
                </p>
              );
            })}
            <p aria-live="polite" className="sr-only">
              {anuncio}
            </p>
            {escribiendo && (
              <p role="status" className="flex w-fit items-center gap-1 rounded-2xl bg-white/[0.06] px-3 py-2.5 text-sm text-slate-300">
                <span className="sr-only">El asistente está escribiendo</span>
                {[0, 1, 2].map((n) => (
                  <span
                    key={n}
                    aria-hidden
                    className="h-2 w-2 rounded-full bg-slate-300 motion-safe:animate-bounce"
                    style={{ animationDelay: `${n * 0.15}s` }}
                  />
                ))}
                <span aria-hidden className="hidden pl-1 motion-reduce:inline">escribiendo…</span>
              </p>
            )}
            {turno !== 0 && preguntas.some((p) => !yaPreguntadas.has(p.p)) && (
              <div className="flex flex-wrap gap-2 pt-1">
                {preguntas
                  .filter((p) => !yaPreguntadas.has(p.p))
                  .map((p) => (
                    <button
                      key={p.p}
                      type="button"
                      onClick={() => preguntar(p)}
                      className="rounded-full border border-[#5fb2dd]/40 px-3 py-1.5 text-left text-xs text-[#9fd3ef] hover:bg-[#5fb2dd]/10"
                    >
                      {p.p}
                    </button>
                  ))}
              </div>
            )}
            {estado.pidioWa && !estado.dejoWa && (
              <form onSubmit={enviarWa} className="space-y-2 rounded-2xl bg-white/[0.06] p-3">
                <p className="text-sm text-slate-200">Déjame tu WhatsApp y te respondo por ahí.</p>
                <div className="flex gap-2">
                  <input
                    type="tel"
                    inputMode="tel"
                    value={wa}
                    onChange={(e) => setWa(e.target.value)}
                    placeholder="+56 9 1234 5678"
                    aria-label="Tu WhatsApp"
                    className="min-w-0 flex-1 rounded-xl border border-white/10 bg-[#0a1522] px-3 py-2 text-base text-white placeholder:text-slate-500 focus:border-[#5fb2dd] focus:outline-none"
                  />
                  <button type="submit" disabled={enviando} className="rounded-xl bg-[#2175a1] px-3 text-sm font-medium text-white disabled:opacity-50">
                    Enviar
                  </button>
                </div>
              </form>
            )}
          </div>

          <form onSubmit={enviar} className={`flex shrink-0 items-center gap-2 border-t border-white/10 px-3 pt-3 ${aPedido ? 'pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:pb-3' : 'pb-3'}`}>
            <input
              ref={campo}
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              maxLength={600}
              placeholder={preguntas.length ? 'Escribe tu pregunta…' : 'Escribe aquí…'}
              aria-label="Tu mensaje"
              className="min-w-0 flex-1 rounded-xl border border-white/10 bg-[#0a1522] px-3 py-2 text-base text-white placeholder:text-slate-500 focus:border-[#5fb2dd] focus:outline-none"
            />
            <button type="submit" disabled={enviando || !texto.trim()} aria-label="Enviar" className="rounded-xl bg-[#2175a1] p-2.5 text-white disabled:opacity-40">
              <Send className="h-4 w-4" />
            </button>
          </form>
          {error && <p className="px-4 pb-3 text-xs text-red-300">{error}</p>}
        </section>
      )}

      {!abierto && saludo && (
        <div className="relative max-w-[15rem] rounded-2xl rounded-br-sm border border-white/10 bg-[#13263b] px-4 py-3 text-sm text-white shadow-[0_18px_60px_rgba(0,0,0,0.4)]">
          <button type="button" onClick={abrir} className="text-left">
            Hola, ¿tienes dudas? 👋
          </button>
          <button
            type="button"
            onClick={() => setSaludo(false)}
            aria-label="Cerrar saludo"
            className="absolute -left-2 -top-2 rounded-full border border-white/10 bg-[#0d1b2a] p-0.5 text-slate-400 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {!abierto && (
        <button
          type="button"
          onClick={abrir}
          aria-label="Abrir chat: ¿tienes dudas?"
          className="relative h-14 w-14 overflow-hidden rounded-full border-2 border-[#5fb2dd]/60 bg-[#162a44] shadow-[0_18px_60px_rgba(0,0,0,0.35)] transition-transform hover:scale-105 touch-manipulation"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/chat/chibi.webp" alt="" width={56} height={56} className="h-full w-full object-cover" />
        </button>
      )}
    </div>
  );
}
