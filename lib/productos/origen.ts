// Origen de un registro del Funnel v1.1: /taller, /live y la puerta de correo de /armatuagente.
// 3-dic-2026, auditoría del Funnel v1.1 (hallazgos sitio-1 y ads-1): antes el canal era el `src` de la URL y, como la regla
// de Cloudflare de armatuagente.cl siempre agrega src=armatuagente, un registro pagado quedaba igual que uno orgánico.
//
//   canal    = utm_source de la URL si viene (meta, email…); si no, src (armatuagente, curso-correo…); si no, «directo».
//   subcanal = el src de la URL cuando el canal salió de utm_source y es distinto (meta + armatuagente, email + curso-correo),
//              para no perder ese dato. Ojo: ~/.claude/embudo-villelab/estado-funnel.mjs separa a quien ya estaba suscrito
//              buscando «canal: curso-correo» en el aviso de Slack; «subcanal: curso-correo» le sigue calzando.
//   fbclid   = «si» cuando la URL trae fbclid (clic desde Facebook o Instagram). El identificador completo no se guarda:
//              lo lee el píxel de Meta directo de la URL, por eso el paso de /armatuagente a /taller o /live conserva la query.
//   prueba   = ?qa, src=qa…, utm_source=qa… o navegador automatizado: el formulario muestra el éxito y no registra nada.
//
// Los utm_* completos (source, medium, campaign, content) los agrega registrarLead (lib/productos/leads.ts → leerUtm).

export interface OrigenVisita {
  canal: string;
  subcanal?: string;
  fbclid?: string;
  prueba: boolean;
}

/** Origen de la visita según la URL actual. Nunca lanza. */
export function origenVisita(): OrigenVisita {
  try {
    const q = new URLSearchParams(window.location.search);
    const corto = (k: string) => (q.get(k) ?? '').trim().slice(0, 40);
    const utm = corto('utm_source');
    const src = corto('src');
    const prueba =
      Boolean((navigator as Navigator & { webdriver?: boolean }).webdriver) || q.has('qa') || /^qa/i.test(src) || /^qa/i.test(utm);
    return {
      canal: utm || src || 'directo',
      subcanal: utm && src && src !== utm ? src : undefined,
      fbclid: q.get('fbclid') ? 'si' : undefined,
      prueba,
    };
  } catch {
    return { canal: 'directo', prueba: false };
  }
}
