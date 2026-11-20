import { EXP25_SOBRE } from './sorteo';

// EXP-25 (20-nov-2026): texto que cambia entre A (la ganadora de EXP-24 tal cual) y B (con la promesa de la hoja).
// Apagado (EXP25_SOBRE = null): devuelve solo el texto de producción, sin envoltorio, y el HTML queda igual que hoy.
// Encendido: van los dos y el CSS de abajo muestra uno según data-exp25 en <html>, que el script en línea pone antes de
// pintar (sin parpadeo). Sin JS se ve A.
export const CSS_EXP25 = EXP25_SOBRE
  ? '.exp25-b{display:none}html[data-exp25="B"] .exp25-b{display:inline}html[data-exp25="B"] .exp25-a{display:none}'
  : '';

// Los botones pasan el texto con su espacio final (a="… WhatsApp "): así, apagado, el nodo de texto es el mismo de producción.
export default function TextoExp25({ a, b }: { a: string; b: string }) {
  if (!EXP25_SOBRE) return <>{a}</>;
  return (
    <>
      <span className="exp25-a">{a}</span>
      <span className="exp25-b">{b}</span>
    </>
  );
}
