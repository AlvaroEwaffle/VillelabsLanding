/*
 * Dibujo del asistente de Álvaro tecleando en su computador (25-nov-2026, hero de la portada).
 * Es el mismo personaje del avatar del chat («Asistente de Álvaro»), exportado como SVG plano (~3 KB) desde el rig de
 * ~/Dev/alvaro-reels (pose «typing», laptop sin logo, sin taza). Animación solo con CSS: tecleo (laptop y cuerpo vibran
 * apenas), parpadeo y un leve flotar. Con prefers-reduced-motion queda quieto. Decorativo: aria-hidden.
 */
const SVG = `<g transform="translate(0 0)"><path d="M370 720 Q378 520 520 492 L760 492 Q902 520 910 720Z" fill="#1d1c20" stroke="#1a1412" stroke-width="9"></path><path d="M590 494 Q640 530 690 494" fill="none" stroke="#3a383f" stroke-width="5"></path><path d="M600 498 Q640 610 680 498" fill="none" stroke="#9a978f" stroke-width="5" stroke-linecap="round"></path><path d="M600 498 Q640 610 680 498" fill="none" stroke="#d9d6cf" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="0.1 7"></path><path d="M470 600 q20 -30 40 -40 M810 600 q-20 -30 -40 -40" fill="none" stroke="#33313a" stroke-width="5"></path><ellipse cx="455" cy="600" rx="70" ry="60" fill="#1d1c20" stroke="#1a1412" stroke-width="8" opacity="1"></ellipse><ellipse cx="825" cy="600" rx="70" ry="60" fill="#1d1c20" stroke="#1a1412" stroke-width="8" opacity="1"></ellipse></g><rect x="602" y="455" width="76" height="50" rx="16" fill="#a86d45" stroke="#1a1412" stroke-width="8"></rect><g transform="translate(640 300) rotate(0)"><circle cx="0" cy="-212" r="46" fill="#231a16" stroke="#1a1412" stroke-width="9"></circle><path d="M-30 -230 q30 -20 60 0" fill="none" stroke="#4a3730" stroke-width="5"></path><ellipse cx="-168" cy="10" rx="30" ry="38" fill="#c98d60" stroke="#1a1412" stroke-width="9"></ellipse><ellipse cx="168" cy="10" rx="30" ry="38" fill="#c98d60" stroke="#1a1412" stroke-width="9"></ellipse><rect x="-170" y="-170" width="340" height="330" rx="150" fill="#c98d60" stroke="#1a1412" stroke-width="10"></rect><path d="M-170 -10 Q-176 -176 0 -178 Q176 -176 170 -10 Q150 -90 60 -110 Q0 -88 -60 -110 Q-150 -90 -170 -10Z" fill="#231a16" stroke="#1a1412" stroke-width="9"></path><path d="M-158 40 Q-150 168 0 172 Q150 168 158 40 Q120 98 70 96 Q40 80 0 82 Q-40 80 -70 96 Q-120 98 -158 40Z" fill="#3a2a23" stroke="#1a1412" stroke-width="9"></path><path d="M-40 112 Q0 132 40 112" fill="none" stroke="#e7b49a" stroke-width="7" opacity="1"></path><path d="M-108 -58 q38 -18 76 -2" fill="none" stroke="#1a1412" stroke-width="14"></path><path d="M32 -60 q38 -16 76 2" fill="none" stroke="#1a1412" stroke-width="14"></path><g class="ast-ojos" transform="translate(0 2) scale(1 1)" style="transform-origin:0px 2px"><ellipse cx="-70" cy="2" rx="34" ry="40" fill="#fff" stroke="#1a1412" stroke-width="7"></ellipse><ellipse cx="70" cy="2" rx="34" ry="40" fill="#fff" stroke="#1a1412" stroke-width="7"></ellipse><ellipse cx="-70" cy="12" rx="20" ry="25" fill="#1a1412"></ellipse><ellipse cx="70" cy="12" rx="20" ry="25" fill="#1a1412"></ellipse><circle cx="-62" cy="2" r="7" fill="#fff"></circle><circle cx="78" cy="2" r="7" fill="#fff"></circle></g><circle cx="-70" cy="4" r="52" fill="none" stroke="#1a1412" stroke-width="6"></circle><circle cx="70" cy="4" r="52" fill="none" stroke="#1a1412" stroke-width="6"></circle><path d="M-18 0 Q0 -10 18 0" fill="none" stroke="#1a1412" stroke-width="6"></path><ellipse cx="0" cy="58" rx="16" ry="10" fill="#a86d45" opacity="0.7"></ellipse></g><g class="ast-laptop"><rect x="420" y="560" width="440" height="220" rx="22" fill="url(#ast-alu)" stroke="#1a1412" stroke-width="9"></rect><path d="M434 572 h412" stroke="#ffffff" stroke-opacity="0.5" stroke-width="6"></path></g><defs><linearGradient id="ast-alu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dde2e8"></stop><stop offset="1" stop-color="#a9b1bc"></stop></linearGradient></defs>`;

const CSS = `
.ast-dibujo{animation:ast-flota 4s ease-in-out infinite}
.ast-dibujo .ast-laptop{animation:ast-tecleo .32s steps(2,jump-none) infinite}
.ast-dibujo .ast-ojos{animation:ast-parpadeo 4.6s infinite}
@keyframes ast-flota{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
@keyframes ast-tecleo{from{transform:translateY(0)}to{transform:translateY(2.5px)}}
@keyframes ast-parpadeo{0%,94%,100%{transform:translate(0,2px) scale(1,1)}96%{transform:translate(0,2px) scale(1,.08)}}
@media (prefers-reduced-motion:reduce){.ast-dibujo,.ast-dibujo .ast-laptop,.ast-dibujo .ast-ojos{animation:none}}
`;

export default function AsistenteDibujo({ className = '' }: { className?: string }) {
  return (
    <span className={`block ${className}`} aria-hidden>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <svg
        className="ast-dibujo block h-auto w-full overflow-visible"
        viewBox="340 50 600 740"
        xmlns="http://www.w3.org/2000/svg"
        focusable="false"
        dangerouslySetInnerHTML={{ __html: SVG }}
      />
    </span>
  );
}
