// Backend de leads de los productos digitales (8-nov-2026).
//
// El sitio es export estático (sin API propia), así que cada lead se registra directo en Fidelidapp,
// en la cuenta «Alvaro Villena» (marca personal), con el mismo endpoint público que ya usan los
// formularios de villelab.com (lib/api/fidelidapp.ts → POST /api/landing/register).
// Ahí quedan como clientes con etiquetas por producto, listos para correos y seguimiento automático
// (regla: las automatizaciones viven en Fidelidapp).
//
// CORS: la API acepta el origen https://villelab.com. En localhost responde 403, así que en desarrollo
// el lead queda en la cola local y se reintenta en producción.
// Si falla la red, el lead no se pierde: queda en una cola en localStorage y se reintenta en la
// siguiente registro exitoso (reintentarPendientes).

import { registrarEvento } from './eventos';
import { eventoPixel } from './pixel';
import { leerUtm } from './utm';

const API = process.env.NEXT_PUBLIC_FIDELIDAPP_API_URL ?? 'https://api.fidelidapp.cl';
/** Cuenta Fidelidapp «Alvaro Villena» (marca personal). Es un id público, como el de los otros formularios del sitio. */
const CUENTA = process.env.NEXT_PUBLIC_FIDELIDAPP_CUENTA_PRODUCTOS ?? '678e4df080622b7c255a9220';
const CLAVE_COLA = 'villelab_leads_pendientes';

/** «curso-lead»: dejó el correo en /curso sin comprar y partió por el esqueleto gratis (9-nov-2026). */
/** «curso-modulo0»: dejó el correo en /curso para ver el módulo 0 gratis (11-nov-2026). */
/** «cotizador-agentes»: pidió que le manden su cotización de agentes desde /cotizador (borrador 12-nov-2026). */
/** «lista-taller»: pidió en /lista que le avisen por correo cuando abran las inscripciones del taller del 2-dic (19-nov-2026). */
/** «blog-novedades»: dejó nombre y correo al final de una nota del blog para recibir novedades y el detalle del taller (21-nov-2026). */
/** «diagnostico»: dejó correo y/o WhatsApp (nombre opcional) bajo el resultado de /diagnostic (24-nov-2026; desde el 25-nov, después del resultado). */
/** «curso-correo»: se suscribió en /curso-por-correo al curso «5 días para armar tu primer asistente» (borrador 30-nov-2026). */
export type ProductoLead =
  | 'esqueleto'
  | 'workshop'
  | 'guia-1'
  | 'curso'
  | 'curso-lead'
  | 'curso-modulo0'
  | 'cotizador-agentes'
  | 'lista-taller'
  | 'blog-novedades'
  | 'diagnostico'
  | 'curso-correo'
  /** Funnel v1.1 (3-dic-2026), prueba A/B del lead magnet: «lm-taller» pidió el taller grabado en /taller (armatuagente.cl/taller). */
  | 'lm-taller'
  /** «lm-armatuagente»: dejó el correo en armatuagente.cl/prospeccion para que le mande su asistente (y el curso por correo). */
  | 'lm-armatuagente'
  /** «live-16dic»: se inscribió en /live (armatuagente.cl/live) al live del miércoles 16-dic-2026, 17:00 de Chile (3-dic-2026). */
  | 'live-16dic'
  /**
   * «diagnostico-arma»: dejó nombre (opcional) y correo bajo el resultado del diagnóstico de «Arma tu agente»
   * (/arma-tu-agente/diagnostico, borrador 8-dic-2026, sin desplegar). Etiquetas: src:diagnostico-arma, empieza:<área>,
   * semaforo:<listo|casi|por-preparar>, preparacion:<n>-de-10, puntajes y respuestas.
   */
  | 'diagnostico-arma'
  /**
   * «enterprise-guia»: dejó nombre y correo en /arma-tu-agente/empresas (Taller Enterprise «Arma tu agente», borrador 9-dic-2026,
   * sin desplegar) para recibir la guía interactiva del método. Etiquetas: rubro, empresa, ubicacion (hero|cierre), canal.
   */
  | 'enterprise-guia';

export interface DatosLead {
  nombre: string;
  correo: string;
  whatsapp?: string;
  producto: ProductoLead;
  /** Detalles extra que quedan como etiquetas «clave:valor» (rubro, cargo, etc.). */
  detalles?: Record<string, string | undefined>;
  /**
   * En el aviso de Slack caben 6 datos (12 en los productos lm-* y live-*: functions/api/evento.ts). Con true van primero los
   * `detalles` propios y después los UTM; sin esto (todos los demás productos) el orden sigue siendo UTM primero. Las etiquetas
   * de Fidelidapp no cambian.
   */
  avisoDetallesPrimero?: boolean;
}

type Pendiente = { cuerpo: Record<string, string>; intentos: number; fecha: string };

const limpiarEtiqueta = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40);

function armarCuerpo(datos: DatosLead): Record<string, string> {
  const etiquetas = ['villelab-productos', `producto:${datos.producto}`];
  for (const [k, v] of Object.entries(datos.detalles ?? {})) {
    if (v && v.trim()) etiquetas.push(`${limpiarEtiqueta(k)}:${limpiarEtiqueta(v)}`);
  }
  const cuerpo: Record<string, string> = {
    name: datos.nombre.trim(),
    email: datos.correo.trim().toLowerCase(),
    accountId: CUENTA,
    tags: etiquetas.join(','),
  };
  const tel = (datos.whatsapp ?? '').replace(/[^\d+]/g, '');
  if (tel) cuerpo.phone = tel;
  return cuerpo;
}

async function enviar(cuerpo: Record<string, string>): Promise<boolean> {
  try {
    const r = await fetch(`${API}/api/landing/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cuerpo),
      keepalive: true,
    });
    // 409 / «ya existe» también cuenta como registrado: el contacto ya está en la cuenta.
    return r.ok || r.status === 409;
  } catch {
    return false;
  }
}

function leerCola(): Pendiente[] {
  try {
    return JSON.parse(window.localStorage.getItem(CLAVE_COLA) ?? '[]') as Pendiente[];
  } catch {
    return [];
  }
}

function guardarCola(cola: Pendiente[]) {
  try {
    if (cola.length) window.localStorage.setItem(CLAVE_COLA, JSON.stringify(cola.slice(-20)));
    else window.localStorage.removeItem(CLAVE_COLA);
  } catch {
    // Sin almacenamiento: no hay nada más que hacer.
  }
}

/** Registra un lead en Fidelidapp. Nunca lanza: si falla, lo deja en la cola local para reintentar. */
export async function registrarLead(datos: DatosLead): Promise<boolean> {
  if (typeof window === 'undefined') return false;
  // 25-nov-2026 (/diagnostic): se puede dejar solo el WhatsApp. /api/landing/register exige correo, así que sin correo
  // el contacto no entra a Fidelidapp, pero sí sale el aviso a Slack (con el número) y el Lead de Meta.
  const soloWhatsapp = !datos.correo?.trim() && Boolean((datos.whatsapp ?? '').replace(/[^\d]/g, ''));
  if (!datos.correo?.trim() && !soloWhatsapp) return false;
  // Los UTM de la visita (lib/productos/utm.ts) viajan en los detalles de todo lead, para atribuir por canal.
  const propios = datos.detalles ?? {};
  const utm = leerUtm();
  datos = { ...datos, detalles: datos.avisoDetallesPrimero ? { ...propios, ...utm } : { ...utm, ...propios } };
  const cuerpo = armarCuerpo(datos);
  // Aviso al Slack de Villelabs (en el hilo de la visita), salga o no el registro en Fidelidapp.
  registrarEvento('lead', {
    detalle: datos.producto,
    nombre: datos.nombre,
    correo: soloWhatsapp ? `WhatsApp ${(datos.whatsapp ?? '').replace(/[^\d+]/g, '')}` : datos.correo,
    datos: datos.detalles ?? {},
  });
  // Con utm_source=qa o navegador automatizado, eventoPixel no manda el Lead a Meta (lib/productos/pixel.ts).
  eventoPixel('Lead', { content_name: datos.producto });
  if (soloWhatsapp) return true;
  const ok = await enviar(cuerpo);
  if (!ok) guardarCola([...leerCola(), { cuerpo, intentos: 1, fecha: new Date().toISOString() }]);
  // Si la red respondió, aprovecha de despachar lo que haya quedado pendiente de antes.
  else void reintentarPendientes();
  return ok;
}

/** Reintenta los leads que no salieron (se llama al cargar las páginas de producto). */
export async function reintentarPendientes(): Promise<void> {
  if (typeof window === 'undefined') return;
  const cola = leerCola();
  if (!cola.length) return;
  const quedan: Pendiente[] = [];
  for (const p of cola) {
    const ok = await enviar(p.cuerpo);
    if (!ok && p.intentos < 5) quedan.push({ ...p, intentos: p.intentos + 1 });
  }
  guardarCola(quedan);
}
