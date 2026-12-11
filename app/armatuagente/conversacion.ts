// Conversación de /armatuagente. Manda cada mensaje a /api/arma (hilo de Slack) y espera la respuesta del Haiku.
import { registrarLead } from '@/lib/productos/leads';
import { correoValido } from '@/lib/productos/esqueleto/parcial';
import { origenVisita } from '@/lib/productos/origen';
import { LIVE, liveVigente } from '@/lib/productos/live';
import {
  CORREO_LISTO,
  CURSO,
  CURSO_APRENDER,
  LISTO_LM,
  LISTO_TALLER,
  PIDE_CORREO_LM,
  PREG,
  PUERTAS,
  SALUDO,
  TEMAS,
  USO_LM,
  USO_TALLER,
  VUELTA,
  temaDeUrl,
  type Puerta,
} from './textos';

type Msg = { de: 'yo' | 'bot'; texto: string };
type Archivo = { negocio: string; texto: string; tipo?: string };
const PASOS = ['1 · La tarea', '2 · Los límites', '3 · Tu negocio (opcional)'];
const PASOS_APRENDER = ['1 · Tu interés', '2 · Tu punto de partida', '3 · Tus mensajes'];
type Estado = {
  msgs: Msg[];
  paso: number;
  ops: string[];
  listo: boolean;
  archivo: Archivo | null;
  vistos: number;
  k: string;
  sid: string;
  t: string;
  desde: string;
  /** Texto enviado que todavía no tiene respuesta; '' si ya quedó en el hilo. */
  porEnviar: string;
  /** Ya se mandó una vez: antes de repetirlo se mira si la respuesta llegó tarde. */
  reenvio?: boolean;
  correoListo?: boolean;
  cursoVisto?: boolean;
  /** Bienvenida (5-dic): puertas tocadas, en orden; índice en msgs de la última respuesta de puerta y del «listo» del taller. */
  puertas?: Puerta['k'][];
  iPuerta?: number;
  tallerListo?: boolean;
  iListo?: number;
  /** 5-dic: tocó «Crear mi primer agente»: sale de la bienvenida y parte el proceso de 3 pasos con el motor (sin pedir correo). */
  crear?: boolean;
};
type Respuesta = {
  ts: string;
  mensaje?: string;
  paso?: number;
  opciones?: string[];
  listo?: boolean;
  parte?: number;
  de?: number;
  negocio?: string;
  texto?: string;
  tipo?: string;
};

const CLAVE = 'arma-v1';
const azar = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (x) => x.toString(16).padStart(2, '0')).join('');
// Ruta con preguntas fijas (?tema=reuniones|marketing|leads|propuestas|facturas): saludo, pasos y cierre propios (textos.ts, TEMAS).
const temaUrl = () => temaDeUrl(new URLSearchParams(location.search).get('tema'));
const saludo = () => {
  const k = temaUrl();
  return k ? TEMAS[k].saludo : SALUDO;
};
const nuevo = (): Estado => ({
  msgs: [{ de: 'bot', texto: saludo() }],
  paso: 1,
  ops: [],
  listo: false,
  archivo: null,
  vistos: 0,
  k: azar(),
  sid: azar(),
  t: '',
  desde: '',
  porEnviar: '',
});
const espera = (ms: number) => new Promise((ok) => setTimeout(ok, ms));

function leer(): Estado {
  try {
    const e = JSON.parse(sessionStorage.getItem(CLAVE) ?? 'null') as Estado | null;
    if (e?.msgs?.[0]?.texto === saludo() && e.k) return e;
  } catch {
    /* sin almacenamiento */
  }
  return nuevo();
}

function visita() {
  const q = new URLSearchParams(location.search);
  // src: va tal cual a /api/arma (encabezado del hilo 🧩 en Slack) y al registro del curso por correo de las otras rutas. No cambia.
  const src = (q.get('src') ?? q.get('utm_source') ?? 'directo').slice(0, 40) || 'directo';
  // 3-dic-2026 (auditoría, sitio-1 / ads-1): canal (utm_source si viene; si no, src), subcanal y fbclid del registro
  // lm-armatuagente, y el modo prueba (?qa, src=qa…, utm_source=qa… o navegador automatizado). Ver lib/productos/origen.ts.
  return { src, ...origenVisita() };
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, clase = '', texto = ''): HTMLElementTagNameMap[K] {
  const d = document.createElement(tag);
  if (clase) d.className = clase;
  if (texto) d.textContent = texto;
  return d;
}

export function iniciar(raiz: HTMLElement): () => void {
  const log = raiz.querySelector<HTMLElement>('.log')!;
  const f = raiz.querySelector<HTMLFormElement>('.f')!;
  const t = f.querySelector('textarea')!;
  const b = f.querySelector('button')!;
  const pasos = [...raiz.querySelectorAll<HTMLElement>('.pasos div')];
  const re = raiz.querySelector<HTMLButtonElement>('.re')!;
  const barra = raiz.querySelector<HTMLElement>('.pasos')!;
  const h1 = raiz.querySelector<HTMLElement>('h1')!;
  const sub = raiz.querySelector<HTMLElement>('header p')!;
  const calma = matchMedia('(prefers-reduced-motion:reduce)').matches;

  let e = leer();
  let ver = 0; // sube al reiniciar o desmontar: lo que venía en camino se descarta
  let ocupado = false;
  let error = '';
  let copiado = false;
  let quieto = false;
  let raf = 0;
  let pausa = false; // puerta recién tocada: su respuesta ya está en e.msgs, pero primero se muestran los puntos

  const guarda = () => {
    try {
      sessionStorage.setItem(CLAVE, JSON.stringify(e));
    } catch {
      /* sin almacenamiento */
    }
  };

  function puntos() {
    const d = el('div', 'm bot esc');
    d.append(el('i'), el('i'), el('i'));
    d.setAttribute('aria-label', 'Escribiendo');
    return d;
  }

  // Escritura en vivo: el texto completo ya está para el lector de pantalla y ocupa su lugar, así la burbuja no salta.
  function teclea(d: HTMLElement, x: string, listo: () => void, sigue = true) {
    const v = el('span');
    const c = el('span', 'car');
    const o = el('span', 'oc', x);
    [v, c, o].forEach((n) => n.setAttribute('aria-hidden', 'true'));
    d.append(el('span', 'sr', x), v, c, o);
    const l = [...x];
    const cps = Math.max(38, l.length / 4.5);
    const t0 = performance.now();
    let n = -1;
    const fin = () => {
      cancelAnimationFrame(raf);
      listo();
    };
    d.onclick = fin;
    const paso = (ahora: number) => {
      const k = Math.max(0, Math.min(l.length, Math.floor(((ahora - t0) * cps) / 1000)));
      if (k !== n) {
        n = k;
        v.textContent = l.slice(0, k).join('');
        o.textContent = l.slice(k).join('');
        const y = c.getBoundingClientRect().bottom;
        const z = log.getBoundingClientRect().bottom;
        if (sigue && y > z - 8) log.scrollTop += y - z + 24;
      }
      if (k >= l.length) fin();
      else raf = requestAnimationFrame(paso);
    };
    raf = requestAnimationFrame(paso);
  }

  const cierre = () => {
    const x = e.archivo?.tipo ?? '';
    return Object.prototype.hasOwnProperty.call(TEMAS, x) ? TEMAS[x].cierre : x === 'aprender' ? CURSO_APRENDER : CURSO;
  };
  // Tema de esta conversación: la URL lo trae y el primer mensaje no se cambió (si se cambia, el motor sigue la ruta abierta).
  const tema = () => {
    const k = temaUrl();
    return k && e.msgs[0].texto === TEMAS[k].saludo && (e.msgs[1]?.texto ?? TEMAS[k].texto) === TEMAS[k].texto ? k : undefined;
  };
  // Deja escrito el primer mensaje: la persona solo toca «Enviar».
  const prellena = () => {
    const k = temaUrl();
    if (!k || e.msgs[0].texto !== TEMAS[k].saludo || e.msgs.length > 1) return;
    t.value = TEMAS[k].texto;
    t.dispatchEvent(new Event('input'));
  };
  const aprende = () => e.msgs.reduce((a, m) => (m.de !== 'bot' ? a : m.texto.endsWith(PREG) ? true : m.texto.startsWith(VUELTA) ? false : a), false);
  // Bienvenida (5-dic): ruta sin ?tema=, con el saludo de bienvenida, mientras no se haya escrito nada al motor ni tocado «crear».
  // Fuera de la bienvenida aparecen la barra de 3 pasos y el subtítulo del proceso, y ya no se ofrecen puertas ni el correo del taller.
  const bienvenida = () => !temaUrl() && e.msgs[0].texto === SALUDO && !e.t && !e.porEnviar && !e.crear;
  const rotula = () => {
    const k = tema();
    const r = k ? TEMAS[k].pasos : aprende() ? PASOS_APRENDER : PASOS;
    pasos.forEach((d, i) => {
      if (d.textContent !== r[i]) d.textContent = r[i];
    });
    // En la bienvenida no hay pasos todavía: la barra aparece cuando parte la conversación con el motor.
    const bv = bienvenida();
    barra.hidden = bv;
    const ti = temaUrl() ? 'Arma tu asistente en 3 pasos' : 'Arma tu agente';
    const su = bv ? 'Con Álvaro Villena' : 'Conversas y te llevas un archivo de texto';
    if (h1.textContent !== ti) h1.textContent = ti;
    if (sub.textContent !== su) sub.textContent = su;
  };

  // Puerta de la bienvenida: respuesta fija (no pasa por /api/arma). Primero los puntos y después se escribe la respuesta.
  function elegir(p: Puerta) {
    if (ocupado || pausa || e.listo || !bienvenida()) return;
    e.msgs.push({ de: 'yo', texto: p.boton }, { de: 'bot', texto: p.respuesta });
    e.iPuerta = e.msgs.length - 1;
    e.vistos = e.msgs.length - 1;
    e.puertas = [...(e.puertas ?? []), p.k];
    // «crear» (5-dic): abre el proceso original. Al motor solo le llega lo que la persona escriba desde aquí (manda: texto), y él
    // parte con su propio saludo, que pregunta la tarea que más tiempo le quita: la bienvenida y el botón nunca se toman como la tarea.
    if (p.k === 'crear') e.crear = true;
    try {
      const w = window as Window & { dataLayer?: unknown[] };
      (w.dataLayer = w.dataLayer ?? []).push({ event: 'arma_puerta', arma_puerta: p.k });
    } catch {
      /* nunca rompe la página */
    }
    // En «crear» el cursor queda en el campo de escritura (dentro del toque, para que el celular abra el teclado).
    if (p.k === 'crear') t.focus();
    if (calma) return pinta();
    const v = ver;
    pausa = true;
    pinta();
    setTimeout(() => {
      if (v !== ver) return;
      pausa = false;
      pinta();
    }, 700);
  }

  function botones(lista: Puerta[]) {
    const o = el('div', 'ops');
    lista.forEach((p) => {
      const k = el('button', '', p.boton);
      k.type = 'button';
      k.onclick = () => elegir(p);
      o.append(k);
    });
    return o;
  }

  // Correo para el taller grabado, debajo de la última respuesta de puerta. Registro «lm-taller» (la secuencia «taller» manda el
  // taller y después el curso por correo) con src «lm-armatuagente», origen «armatuagente» y la puerta, más canal/subcanal/fbclid
  // y los UTM (registrarLead), igual que la puerta de correo de prospección. En modo prueba (?qa, navegador automatizado) no registra.
  function formTaller() {
    const fm = el('form', 'mail');
    const i = el('input');
    const bt = el('button', '', 'Mándamelo');
    const er = el('div', 'err');
    fm.noValidate = true;
    i.type = 'email';
    i.placeholder = 'Tu correo';
    i.autocomplete = 'email';
    i.inputMode = 'email';
    i.setAttribute('aria-label', 'Tu correo');
    er.setAttribute('role', 'alert');
    fm.append(i, bt, er, el('p', 'uso', USO_TALLER));
    let enviando = false;
    fm.onsubmit = async (ev) => {
      ev.preventDefault();
      if (enviando) return;
      if (!correoValido(i.value)) {
        er.textContent = 'Revisa tu correo: parece que le falta algo.';
        return;
      }
      er.textContent = '';
      enviando = true;
      bt.disabled = true;
      const v = ver;
      const { canal, subcanal, fbclid, prueba } = visita();
      const puerta = e.puertas?.at(-1) ?? '';
      let ok = true;
      if (!prueba)
        ok = await registrarLead({
          nombre: 'Sin nombre',
          correo: i.value.trim(),
          producto: 'lm-taller',
          detalles: { origen: 'armatuagente', src: 'lm-armatuagente', puerta, canal, subcanal, fbclid },
          avisoDetallesPrimero: true,
        });
      if (v !== ver) return;
      if (!ok && navigator.onLine === false) {
        enviando = false;
        bt.disabled = false;
        er.textContent = 'No se pudo enviar: revisa tu internet y vuelve a intentarlo.';
        return;
      }
      e.tallerListo = true;
      e.msgs.push({ de: 'bot', texto: LISTO_TALLER + (prueba ? ' [prueba: no se registró nada]' : '') });
      e.iListo = e.msgs.length - 1;
      try {
        const w = window as Window & { dataLayer?: unknown[] };
        (w.dataLayer = w.dataLayer ?? []).push({ event: 'lm_armatuagente_registro', lm_src: 'lm-armatuagente', lm_puerta: puerta });
      } catch {
        /* nunca rompe la página */
      }
      pinta();
    };
    return fm;
  }

  // Lo que va debajo de la respuesta de puerta: el correo y las puertas que faltan. Tras «crear» no va nada (ya no es bienvenida):
  // la persona escribe abajo y sigue el proceso con el motor.
  function trasPuerta() {
    if (e.tallerListo || !bienvenida()) return;
    log.append(formTaller());
    const vistas = e.puertas ?? [];
    const resto = PUERTAS.filter((p) => p.k !== 'taller' && !vistas.includes(p.k));
    if (resto.length) log.append(botones(resto));
  }

  function lineaLive() {
    if (!liveVigente()) return;
    const d = el('div', 'm bot', `${LIVE.linea} `);
    const a = el('a', '', LIVE.urlCorta);
    a.href = LIVE.url;
    a.target = '_blank';
    a.rel = 'noopener';
    d.append(a);
    log.append(d);
  }

  // Brazo A (3-dic): en prospección el archivo se entrega por correo; el texto y la descarga aparecen recién con el correo.
  const porCorreo = () => e.archivo?.tipo === 'leads';

  function curso() {
    const lm = porCorreo();
    if (lm && e.correoListo) {
      log.append(el('div', 'm bot', LISTO_LM + (visita().prueba ? ' [prueba: no se registró nada]' : '')));
      // 3-dic-2026 (auditoría, sitio-2): el siguiente paso de quien dejó su correo, hasta que termine el live del 16-dic.
      if (liveVigente()) {
        const d = el('div', 'm bot', `${LIVE.linea} `);
        const a = el('a', '', LIVE.urlCorta);
        a.href = LIVE.url;
        a.target = '_blank'; // en otra pestaña: aquí queda el archivo para copiar o descargar
        a.rel = 'noopener';
        d.append(a);
        log.append(d);
      }
      return;
    }
    const d = el('div', 'm bot');
    log.append(d);
    const form = () => {
      if (e.correoListo) {
        log.append(el('div', 'm bot', CORREO_LISTO + (visita().prueba ? ' [prueba: no se registró nada]' : '')));
        return;
      }
      const fm = el('form', 'mail');
      const i = el('input');
      const bt = el('button', '', lm ? 'Mándamelo' : 'Enviármelo');
      const er = el('div', 'err');
      const uso = el('p', 'uso', lm ? USO_LM : 'Uso tu correo solo para mandarte el curso y, después, casos y ejemplos. Cada correo trae cómo darte de baja.');
      fm.noValidate = true;
      i.type = 'email';
      i.placeholder = 'Tu correo';
      i.autocomplete = 'email';
      i.setAttribute('aria-label', 'Tu correo');
      er.setAttribute('role', 'alert');
      fm.append(i, bt, er, uso);
      let enviando = false;
      fm.onsubmit = async (ev) => {
        ev.preventDefault();
        if (enviando) return;
        if (!correoValido(i.value)) {
          er.textContent = 'Revisa tu correo: parece que le falta algo.';
          return;
        }
        er.textContent = '';
        enviando = true;
        bt.disabled = true;
        const v = ver;
        const { src, canal, subcanal, fbclid, prueba } = visita();
        let ok = true;
        if (!prueba)
          ok = await registrarLead(
            lm
              ? {
                  // hilo + k: con eso la secuencia «armatuagente» encuentra el archivo en el hilo de Slack y se lo manda por correo.
                  nombre: 'Sin nombre',
                  correo: i.value.trim(),
                  producto: 'lm-armatuagente',
                  // canal = utm_source de la URL si viene y, si no, su src. hilo y k van antes que subcanal, fbclid y los UTM.
                  detalles: { origen: 'armatuagente', src: 'lm-armatuagente', canal, hilo: e.t, k: e.k, subcanal, fbclid },
                  avisoDetallesPrimero: true,
                }
              : {
                  nombre: 'Sin nombre',
                  correo: i.value.trim(),
                  producto: 'curso-correo',
                  detalles: { origen: 'armatuagente', posicion: 'cierre', src },
                  avisoDetallesPrimero: true,
                },
          );
        if (v !== ver) return;
        if (!ok && navigator.onLine === false) {
          enviando = false;
          bt.disabled = false;
          er.textContent = 'No se pudo enviar: revisa tu internet y vuelve a intentarlo.';
          return;
        }
        e.correoListo = true;
        try {
          const w = window as Window & { dataLayer?: unknown[] };
          (w.dataLayer = w.dataLayer ?? []).push(
            lm ? { event: 'lm_armatuagente_registro', lm_src: 'lm-armatuagente' } : { event: 'curso_correo_suscripcion', curso_correo_posicion: 'armatuagente' },
          );
        } catch {
          /* nunca rompe la página */
        }
        pinta();
      };
      log.append(fm);
    };
    const texto = lm ? PIDE_CORREO_LM : cierre();
    if (calma || e.cursoVisto) {
      d.textContent = texto;
      form();
    } else {
      teclea(
        d,
        texto,
        () => {
          if (e.cursoVisto) return;
          e.cursoVisto = true;
          quieto = true;
          pinta();
        },
        false,
      );
    }
  }

  function baja() {
    const n = (e.archivo?.negocio ?? '')
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    const u = URL.createObjectURL(new Blob(['﻿' + (e.archivo?.texto ?? '')], { type: 'text/plain;charset=utf-8' }));
    const a = el('a');
    a.href = u;
    const x = e.archivo?.tipo ?? '';
    const base = Object.prototype.hasOwnProperty.call(TEMAS, x) ? `mi-asistente-de-${x}` : x === 'aprender' ? 'mi-primer-paso-con-ia' : 'mi-asistente';
    // 9-dic-2026 (Álvaro por WA: «no hagamos un CLAUDE.md, hagamos un ArmaTuAgente.md, más genérico»): el archivo se baja con
    // el nombre que usa el deck del Taller, sirve igual en Claude o ChatGPT. `base` y `n` quedan para el registro.
    void base; void n;
    a.download = 'ArmaTuAgente.md';
    a.click();
    setTimeout(() => URL.revokeObjectURL(u), 4000);
  }

  function pinta() {
    const pos = log.scrollTop;
    cancelAnimationFrame(raf);
    log.replaceChildren();
    const u = e.msgs.length - 1;
    const va = !pausa && e.msgs[u].de === 'bot' && e.vistos < e.msgs.length && !calma;
    if (!va && !pausa) e.vistos = e.msgs.length;
    e.msgs.forEach((m, i) => {
      if (pausa && i === u) return;
      const anima = va && i === u;
      const d = el('div', `m ${m.de}`, anima ? '' : m.texto);
      log.append(d);
      if (anima)
        teclea(d, m.texto, () => {
          e.vistos = e.msgs.length;
          pinta();
        });
      else if (i === e.iPuerta) trasPuerta();
      else if (i === e.iListo) lineaLive();
    });
    if (ocupado || pausa) log.append(puntos());
    else if (bienvenida() && e.msgs.length === 1 && !va) log.append(botones(PUERTAS));
    else if (e.ops.length && !e.listo && !va) {
      const o = el('div', 'ops');
      e.ops.forEach((x) => {
        const k = el('button', '', x);
        k.type = 'button';
        k.onclick = () => enviar(x);
        o.append(k);
      });
      log.append(o);
    }
    if (error) {
      const d = el('div', 'ops');
      const s = el('div', 'err', `${error} `);
      const a = el('a', '', 'Mientras, puedes partir por el curso por correo.');
      a.href = '/curso-por-correo?src=armatuagente';
      s.append(a);
      const k = el('button', '', 'Reintentar');
      k.type = 'button';
      k.onclick = () => void pedir();
      d.append(s, k);
      log.append(d);
    }
    if (e.archivo && !va && porCorreo() && !e.correoListo) curso();
    else if (e.archivo && !va) {
      const c = el('div', 'fin');
      const p = el('pre', '', e.archivo.texto);
      p.tabIndex = 0;
      const k = el('button', 'bt', copiado ? 'Copiado ✓' : 'Copiar el texto');
      k.onclick = async () => {
        try {
          await navigator.clipboard.writeText(e.archivo?.texto ?? '');
          copiado = true;
          k.textContent = 'Copiado ✓';
        } catch {
          k.textContent = 'Selecciónalo y cópialo arriba';
        }
      };
      const a = el('button', 'bt s', 'Descargar el archivo');
      a.onclick = baja;
      c.append(p, k, a);
      log.append(c);
      curso();
    }
    rotula();
    pasos.forEach((d, i) => d.classList.toggle('on', i < e.paso));
    f.style.display = e.listo ? 'none' : '';
    t.disabled = e.listo;
    b.disabled = ocupado || pausa || e.listo;
    const fin = log.querySelector<HTMLElement>('.fin');
    if (e.archivo && !e.correoListo && fin) log.scrollTop = quieto ? pos : fin.offsetTop - log.offsetTop - 8;
    else log.scrollTop = log.scrollHeight;
    guarda();
  }

  async function manda(v: number) {
    let j: { ok: boolean; t?: string } = { ok: false };
    for (let i = 0; i < 4 && v === ver; i++) {
      if (i) await espera(1200 * i);
      const r = await fetch('/api/arma', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ k: e.k, sid: e.sid, t: e.t, texto: e.porEnviar, src: visita().src }),
      });
      j = (await r.json().catch(() => ({ ok: false }))) as typeof j;
      if (r.status !== 503) break; // 503 = Slack pide esperar
    }
    if (v === ver && !(j.ok && j.t)) throw new Error('envío');
    if (v !== ver) return;
    e.t = j.t ?? e.t;
    e.porEnviar = '';
    e.reenvio = false;
    guarda();
  }

  async function lee(): Promise<Respuesta[]> {
    const q = new URLSearchParams({ t: e.t, k: e.k, ...(e.desde ? { desde: e.desde } : {}) });
    const r = await fetch(`/api/arma?${q}`);
    if (!r.ok) return []; // Slack ocupado: se vuelve a preguntar
    return ((await r.json()) as { respuestas?: Respuesta[] }).respuestas ?? [];
  }

  /** Envía lo pendiente y espera la respuesta (y el archivo, si la conversación terminó). */
  async function pedir() {
    const v = ver;
    ocupado = true;
    error = '';
    pinta();
    try {
      const partes = new Map<number, Respuesta>();
      let turno = e.listo;
      const aplica = (rs: Respuesta[]) => {
        for (const r of rs) {
          if (r.parte) {
            partes.set(r.parte, r);
            if (partes.size === r.de)
              e.archivo = { negocio: r.negocio ?? '', tipo: r.tipo, texto: [...partes.entries()].sort((x, y) => x[0] - y[0]).map((x) => x[1].texto ?? '').join('') };
          } else if (r.mensaje) {
            e.msgs.push({ de: 'bot', texto: r.mensaje });
            e.paso = Math.max(e.paso, r.paso ?? 1);
            e.ops = r.opciones ?? [];
            e.listo = Boolean(r.listo);
            turno = true;
          }
          // Con el archivo a medias no se avanza: al reintentar se vuelven a leer todas sus partes.
          if (!r.parte || e.archivo) e.desde = r.ts;
        }
      };
      if (e.reenvio && e.t) {
        const rs = await lee().catch(() => [] as Respuesta[]);
        if (v !== ver) return;
        aplica(rs);
        if (rs.some((r) => r.mensaje) || e.archivo) e.porEnviar = '';
      }
      if (e.porEnviar) await manda(v);
      let limite = Date.now() + (e.listo ? 90_000 : 45_000);
      let avisado = e.listo;
      while (v === ver && !(turno && (!e.listo || e.archivo))) {
        if (Date.now() > limite) throw new Error('demora');
        await espera(e.listo ? 2500 : 1600);
        const rs = v === ver ? await lee().catch(() => [] as Respuesta[]) : [];
        if (v !== ver) return;
        aplica(rs);
        if (e.listo && !avisado) {
          avisado = true;
          limite = Date.now() + 90_000;
          if (!e.archivo) pinta();
        }
      }
    } catch {
      if (v !== ver) return;
      error = e.listo ? 'No pude armar el archivo.' : 'El asistente no está respondiendo ahora.';
      if (!e.listo && !e.porEnviar) e.porEnviar = [...e.msgs].reverse().find((m) => m.de === 'yo')?.texto ?? '';
      else if (e.listo) e.porEnviar = 'Pásamelo al archivo, por favor';
      e.reenvio = Boolean(e.t);
    }
    if (v !== ver) return;
    ocupado = false;
    pinta();
    if (!e.listo && matchMedia('(pointer:fine)').matches) t.focus();
  }

  function enviar(x: string) {
    x = x.trim();
    if (!x || ocupado || pausa || e.listo) return;
    e.msgs.push({ de: 'yo', texto: x });
    e.ops = [];
    e.vistos = e.msgs.length;
    e.porEnviar = x;
    t.value = '';
    t.style.height = '';
    void pedir();
  }

  function parte() {
    if (calma) return pinta();
    const v = ver;
    log.replaceChildren(puntos());
    b.disabled = true;
    ocupado = true;
    setTimeout(() => {
      if (v !== ver) return;
      ocupado = false;
      pinta();
    }, 900);
  }

  f.onsubmit = (ev) => {
    ev.preventDefault();
    enviar(t.value);
  };
  t.onkeydown = (ev) => {
    if (ev.key === 'Enter' && !ev.shiftKey && !ev.isComposing) {
      ev.preventDefault();
      enviar(t.value);
    }
  };
  t.oninput = () => {
    t.style.height = 'auto';
    t.style.height = `${Math.min(140, t.scrollHeight)}px`;
  };
  re.onclick = () => {
    ver++;
    cancelAnimationFrame(raf);
    e = nuevo();
    guarda();
    copiado = quieto = ocupado = pausa = false;
    error = '';
    f.style.display = '';
    t.disabled = false;
    rotula();
    pasos.forEach((d, i) => d.classList.toggle('on', i < 1));
    prellena();
    parte();
  };

  rotula();
  prellena();
  if (e.vistos) pinta();
  else parte();
  if (e.vistos && ((e.listo && !e.archivo) || e.msgs.at(-1)?.de === 'yo')) void pedir();

  return () => {
    ver++;
    cancelAnimationFrame(raf);
  };
}
