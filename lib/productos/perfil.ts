'use client';

// Links personalizados por @usuario (10-dic-2026). Lee `?@usuario~clave` (o `?u=usuario&k=clave`) de la URL, pregunta a la Pages
// Function /api/perfil y devuelve { nombre, rubro, empresa? } o null. Lo usan /inscripcion-taller (= armatuagente.cl) y
// /arma-tu-agente/empresas. Generador de links y datos: ~/.claude/embudo-villelab/perfiles-links.mjs.
//
//   - armatuagente.cl/?@usuario~clave llega como villelab.com/armatuagente?@usuario~clave&src=armatuagente&tema= (la regla de
//     Cloudflare conserva la query). El `@usuario~clave` es una clave sin valor dentro de la query.
//   - Sin clave, clave errada, sin Function (next dev) o sin red → null: la página queda genérica y no se rompe.
//   - ?perfilqa=1 (o ?perfilqa=<rubro>) → perfil ficticio, sin llamar a la Function, para revisar la versión personalizada en local.
//   - Todo lo que viene de afuera se vuelve a limpiar aquí (largo máximo, sin caracteres raros); React escapa al dibujar.

import { useEffect, useState } from 'react';

export type RubroPerfil = 'generica' | 'retail' | 'servicios' | 'educacion' | 'salud' | 'tech';

export interface PerfilVisita {
  /** Solo el primer nombre ('' si no lo tenemos). */
  nombre: string;
  rubro: RubroPerfil;
  empresa?: string;
  /** @ validado por la Function (no viene en modo QA). Va en los detalles del registro para saber quién se inscribió por su link. */
  usuario?: string;
  qa?: boolean;
}

const RUBROS: RubroPerfil[] = ['generica', 'retail', 'servicios', 'educacion', 'salud', 'tech'];
const USUARIO_OK = /^[a-z0-9._]{1,30}$/;
const CLAVE_OK = /^[a-z0-9]{5}$/;
export const MAX_NOMBRE_PERFIL = 20;
const MAX_EMPRESA_PERFIL = 28;

/** Perfil ficticio del modo QA (?perfilqa=1). Nombre inventado: no es nadie de la base. */
const PERFIL_QA: PerfilVisita = { nombre: 'Camila', rubro: 'servicios', empresa: 'Estudio Andes', qa: true };

function limpiarNombre(v: unknown): string {
  const t = String(v ?? '').trim().split(/\s+/)[0] ?? '';
  return /^[\p{L}][\p{L}'-]*$/u.test(t) ? t.slice(0, MAX_NOMBRE_PERFIL) : '';
}

function limpiarEmpresa(v: unknown): string {
  const t = String(v ?? '')
    .replace(/[\u0000-\u001f\u007f<>{}[\]"`\\@]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return t.length >= 2 ? t.slice(0, MAX_EMPRESA_PERFIL) : '';
}

/** Usuario y clave de la URL. Acepta `?@usuario~clave`, `?%40usuario~clave` y `?u=usuario&k=clave`. Nunca lanza. */
export function credencialDeUrl(search: string): { u: string; k: string } | null {
  try {
    const partes = search.replace(/^\?/, '').split('&');
    for (const p of partes) {
      let crudo = p.split('=')[0] ?? '';
      try {
        crudo = decodeURIComponent(crudo.replace(/\+/g, ' '));
      } catch {
        continue;
      }
      if (!crudo.startsWith('@')) continue;
      const [u, k = ''] = crudo.slice(1).replace(/\/+$/, '').split('~');
      const usuario = u.trim().toLowerCase();
      const clave = k.trim().toLowerCase();
      if (USUARIO_OK.test(usuario) && CLAVE_OK.test(clave)) return { u: usuario, k: clave };
      return null; // `?@alguien` sin clave (o con una mal formada): genérica, sin preguntar a nadie
    }
    const q = new URLSearchParams(search);
    const usuario = (q.get('u') ?? '').trim().replace(/^@/, '').toLowerCase();
    const clave = (q.get('k') ?? '').trim().toLowerCase();
    return USUARIO_OK.test(usuario) && CLAVE_OK.test(clave) ? { u: usuario, k: clave } : null;
  } catch {
    return null;
  }
}

function perfilQa(search: string): PerfilVisita | null {
  const v = new URLSearchParams(search).get('perfilqa');
  if (v === null) return null;
  const r = v.trim().toLowerCase() as RubroPerfil;
  return { ...PERFIL_QA, rubro: RUBROS.includes(r) && r !== 'generica' ? r : PERFIL_QA.rubro };
}

async function pedirPerfil(u: string, k: string): Promise<PerfilVisita | null> {
  const ctl = new AbortController();
  const corte = setTimeout(() => ctl.abort(), 3500);
  try {
    const r = await fetch(`/api/perfil?u=${encodeURIComponent(u)}&k=${encodeURIComponent(k)}`, {
      signal: ctl.signal,
      credentials: 'omit',
      headers: { accept: 'application/json' },
    });
    if (!r.ok || !(r.headers.get('content-type') ?? '').includes('application/json')) return null;
    const d = (await r.json()) as Record<string, unknown>;
    const nombre = limpiarNombre(d.nombre);
    const rubro = RUBROS.includes(d.rubro as RubroPerfil) ? (d.rubro as RubroPerfil) : 'generica';
    const empresa = limpiarEmpresa(d.empresa);
    if (!nombre && rubro === 'generica' && !empresa) return null;
    return { nombre, rubro, ...(empresa ? { empresa } : {}), usuario: u };
  } catch {
    return null;
  } finally {
    clearTimeout(corte);
  }
}

// Una sola consulta por carga de página aunque varios componentes usen el hook (hero, formulario de arriba y de abajo).
let enCurso: Promise<PerfilVisita | null> | null = null;

/** Perfil de la visita según la URL, o null. Nunca lanza. */
export function cargarPerfil(): Promise<PerfilVisita | null> {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (!enCurso) {
    const s = window.location.search;
    const qa = perfilQa(s);
    const c = qa ? null : credencialDeUrl(s);
    enCurso = qa ? Promise.resolve(qa) : c ? pedirPerfil(c.u, c.k) : Promise.resolve(null);
  }
  return enCurso;
}

/** Hook: null mientras carga, sin link o con clave errada; el perfil si la Function lo confirma (o el ficticio con ?perfilqa). */
export function usePerfil(): PerfilVisita | null {
  const [perfil, setPerfil] = useState<PerfilVisita | null>(null);
  useEffect(() => {
    let vivo = true;
    cargarPerfil().then((p) => vivo && setPerfil(p));
    return () => {
      vivo = false;
    };
  }, []);
  return perfil;
}
