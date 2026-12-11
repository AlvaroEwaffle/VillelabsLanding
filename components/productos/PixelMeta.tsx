'use client';

// Píxel de Meta (8-nov-2026). Carga fbevents.js una vez y manda PageView en la primera página y en cada
// navegación interna. Además marca InitiateCheckout cuando alguien toca un link de pago de Hotmart.
// /reels es una vitrina interna: no se mide.
// 10-dic-2026 (EXP-TALLER): sin PageView en la página A que se está yendo a B por el reparto (window.__vlReparto); el PageView lo
// marca B, que recibe el fbclid en la URL. Ver lib/productos/exp-taller.ts.

import { useEffect, useRef } from 'react';
import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { eventoPixel, PIXEL_ID } from '@/lib/productos/pixel';
import { MONEDA_CURSO, PRECIO_FUNDADOR } from '@/lib/productos/curso/precio';

const IGNORAR = /^\/reels(\/|$)/;

const SNIPPET = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;
n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${PIXEL_ID}');
if(!window.__vlReparto&&!/^\\/reels(\\/|$)/.test(location.pathname))fbq('track','PageView');`;

export default function PixelMeta() {
  const ruta = usePathname();
  const ultima = useRef<string | null>(null);

  useEffect(() => {
    if (!ruta || ultima.current === ruta) return;
    const primera = ultima.current === null;
    ultima.current = ruta;
    // La primera página la marca el snippet al cargar; acá solo las navegaciones internas.
    if (primera || IGNORAR.test(ruta)) return;
    eventoPixel('PageView');
  }, [ruta]);

  useEffect(() => {
    const alClic = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest('a') as HTMLAnchorElement | null;
      if (!a || !/pay\.hotmart\.com/.test(a.href)) return;
      // 25-nov-2026: el taller en vivo del 2-dic (W108661224N) con su valor según la oferta (preventa USD 19 · normal USD 37).
      if (/W108661224N/.test(a.href)) {
        eventoPixel('InitiateCheckout', { content_name: 'Taller', currency: 'USD', value: /off=aggzufeu/.test(a.href) ? 37 : 19 });
        return;
      }
      const producto = /H108396355K/.test(a.href) ? 'Guía 1' : 'Curso';
      // 13-nov-2026 (pedido de ads-villelab para la campaña de ventas): el curso lleva su valor (PRECIO_FUNDADOR). Con
      // utm_source=qa o navegador automatizado no sale (eventoPixel, lib/productos/pixel.ts).
      // 18-nov-2026: el precio pasa a USD 87 (antes CLP 29990), así que la moneda del evento pasa a USD.
      const valor = producto === 'Curso' && PRECIO_FUNDADOR ? { value: PRECIO_FUNDADOR } : {};
      eventoPixel('InitiateCheckout', { content_name: producto, currency: MONEDA_CURSO, ...valor });
    };
    document.addEventListener('click', alClic, { capture: true, passive: true });
    return () => document.removeEventListener('click', alClic, { capture: true });
  }, []);

  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: SNIPPET }} />
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img height="1" width="1" style={{ display: 'none' }} alt="" src={`https://www.facebook.com/tr?id=${PIXEL_ID}&ev=PageView&noscript=1`} />
      </noscript>
    </>
  );
}
