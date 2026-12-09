/*
 * Precios públicos de Villelabs. Fuente: VPM/Villelabs/pricing/price-book.json (repo Vilo).
 * Si cambia el price book, cambia acá y se actualizan home, catálogo, servicios y /agentes.
 *
 * Agentes como servicio (decisión de Álvaro, 3-nov-2026):
 *   1. Reunión de descubrimiento: gratis, 30 minutos.
 *   2. Implementación: desde 12 UF (≈ CLP 500.000; UF 3-nov-2026 = 41.263,57 → 12 UF ≈ 495.163).
 *   3. Mantenimiento (prueba de Álvaro, 7-nov-2026): 3 UF al mes si el cliente ya tiene su licencia de Claude,
 *      o 6 UF al mes con la licencia incluida (Claude de USD 100, que ponemos nosotros a través de un equipo).
 *      Antes: 4 UF al mes.
 * Reemplaza el precio anterior (instalación USD 2.420 + USD 2.960/mes).
 *
 * 9-dic-2026 (Álvaro: «Sitio en UF pasar a USD»): se mantiene el nivel de precio y se publica en dólares.
 * Conversión con UF 41.495,04 (8-dic) y dólar 1.035,9 (7-dic), mindicador.cl:
 *   12 UF = USD 480,7 → USD 480 · 3 UF = USD 120,2 → USD 120 · 6 UF = USD 240,3 → USD 240.
 * Todos los valores van SIN IVA: Villelab emite factura exenta (decisión de Álvaro, 3-nov-2026).
 */

export const PRECIOS_AGENTES = {
  implementacionUsd: 480,
  mantenimientoUsd: 120,
  mantenimientoConLicenciaUsd: 240,
  licenciaIncluidaUsd: 100,
  licenciaUsdMin: 25,
  licenciaUsdMax: 30,
} as const;

export const PRECIO_CTO_USD = 3500;

export const usd = (n: number) => `USD $${n.toLocaleString('es-CL')}`;

export const NOTA_IVA = {
  es: 'Valores exentos de IVA (factura exenta).',
  en: 'VAT-exempt prices (exempt invoice).',
};

export const TEXTO_PRECIO_AGENTES = {
  es: `implementación desde ${usd(PRECIOS_AGENTES.implementacionUsd)} + mantenimiento desde ${usd(PRECIOS_AGENTES.mantenimientoUsd)}/mes`,
  en: `setup from ${usd(PRECIOS_AGENTES.implementacionUsd)} + upkeep from ${usd(PRECIOS_AGENTES.mantenimientoUsd)}/month`,
};
