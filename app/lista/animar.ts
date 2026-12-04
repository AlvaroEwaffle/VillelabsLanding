// Estilos de las animaciones de entrada de /lista (19-nov-2026, audio de Álvaro 20:06). Van en el <style> en línea de
// app/lista/page.tsx (no en globals.css). El contenido se ve por defecto: la clase `lista-oculto` solo la pone el JS
// (AnimarLista.tsx), y solo a lo que todavía está bajo el pantallazo. Sin animación con prefers-reduced-motion ni al imprimir.
export const CSS_ANIMAR =
  '.lista-anim{transition:opacity 420ms cubic-bezier(.2,.7,.2,1),transform 420ms cubic-bezier(.2,.7,.2,1);transition-delay:var(--lista-retardo,0ms)}' +
  '.lista-oculto{opacity:0;transform:translate3d(0,14px,0)}' +
  // 26-nov-2026 (Álvaro: «le faltan animaciones»): saludo del chibi al cargar (una vez) y pulso suave de los botones rosados
  // (2 veces, 4,8 s, y se detiene; revisor visual: <5 s; solo el botón de la primera pantalla). Solo CSS: sin JS terminan igual en su estado final, que es el visible.
  '@keyframes lista-saludo{0%{transform:translateY(0) rotate(0)}18%{transform:translateY(-6px) rotate(-7deg)}36%{transform:translateY(0) rotate(6deg)}54%{transform:translateY(-3px) rotate(-4deg)}72%{transform:translateY(0) rotate(2deg)}100%{transform:none}}' +
  '.lista-saludo{transform-origin:50% 90%;animation:lista-saludo 1.3s cubic-bezier(.3,.7,.3,1) .35s 1 both}' +
  '@keyframes lista-brillo{0%,55%,100%{box-shadow:0 8px 28px rgba(255,61,139,.35),0 0 0 0 rgba(255,61,139,.45)}28%{box-shadow:0 8px 28px rgba(255,61,139,.35),0 0 0 9px rgba(255,61,139,0)}}' +
  '.lista-brillo{animation:lista-brillo 2.4s ease-out 1.2s 2}' +
  '@media (prefers-reduced-motion:reduce){.lista-oculto{opacity:1;transform:none}.lista-anim{transition:none}.lista-saludo,.lista-brillo{animation:none}}' +
  '@media print{.lista-oculto{opacity:1!important;transform:none!important}.lista-saludo,.lista-brillo{animation:none!important}}';
