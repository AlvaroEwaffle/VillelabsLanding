// Letras pixel 5×7 de las portadas del Instagram (línea del Paso 0: ~/Dev/alvaro-reels/out/portadas/paso0-linea/linea_lib.py),
// dibujadas como SVG nítido: bloques blancos con sombra Azul marino 3 (#1E2C48) y las palabras entre *asteriscos* en rosa #FF3D8B.
// Uso: <PixelTexto texto={'¿QUÉ ES UN *AGENTE*?'} bloque={3} />. Decorativo (aria-hidden): el texto accesible va aparte.

const G: Record<string, string[]> = {
  A: ['.111.', '1...1', '1...1', '11111', '1...1', '1...1', '1...1'],
  B: ['1111.', '1...1', '1...1', '1111.', '1...1', '1...1', '1111.'],
  C: ['.1111', '1....', '1....', '1....', '1....', '1....', '.1111'],
  D: ['1111.', '1...1', '1...1', '1...1', '1...1', '1...1', '1111.'],
  E: ['11111', '1....', '1....', '1111.', '1....', '1....', '11111'],
  F: ['11111', '1....', '1....', '1111.', '1....', '1....', '1....'],
  G: ['.1111', '1....', '1....', '1.111', '1...1', '1...1', '.111.'],
  H: ['1...1', '1...1', '1...1', '11111', '1...1', '1...1', '1...1'],
  I: ['111', '.1.', '.1.', '.1.', '.1.', '.1.', '111'],
  J: ['..111', '...1.', '...1.', '...1.', '...1.', '1..1.', '.11..'],
  K: ['1...1', '1..1.', '1.1..', '11...', '1.1..', '1..1.', '1...1'],
  L: ['1....', '1....', '1....', '1....', '1....', '1....', '11111'],
  M: ['1...1', '11.11', '1.1.1', '1.1.1', '1...1', '1...1', '1...1'],
  N: ['1...1', '11..1', '1.1.1', '1..11', '1...1', '1...1', '1...1'],
  O: ['.111.', '1...1', '1...1', '1...1', '1...1', '1...1', '.111.'],
  P: ['1111.', '1...1', '1...1', '1111.', '1....', '1....', '1....'],
  Q: ['.111.', '1...1', '1...1', '1...1', '1.1.1', '1..1.', '.11.1'],
  R: ['1111.', '1...1', '1...1', '1111.', '1.1..', '1..1.', '1...1'],
  S: ['.1111', '1....', '1....', '.111.', '....1', '....1', '1111.'],
  T: ['11111', '..1..', '..1..', '..1..', '..1..', '..1..', '..1..'],
  U: ['1...1', '1...1', '1...1', '1...1', '1...1', '1...1', '.111.'],
  V: ['1...1', '1...1', '1...1', '1...1', '1...1', '.1.1.', '..1..'],
  W: ['1...1', '1...1', '1...1', '1.1.1', '1.1.1', '11.11', '1...1'],
  X: ['1...1', '1...1', '.1.1.', '..1..', '.1.1.', '1...1', '1...1'],
  Y: ['1...1', '1...1', '.1.1.', '..1..', '..1..', '..1..', '..1..'],
  Z: ['11111', '....1', '...1.', '..1..', '.1...', '1....', '11111'],
  '0': ['.111.', '1...1', '1...1', '1...1', '1...1', '1...1', '.111.'],
  '1': ['..1..', '.11..', '..1..', '..1..', '..1..', '..1..', '.111.'],
  '2': ['.111.', '1...1', '....1', '...1.', '..1..', '.1...', '11111'],
  '3': ['1111.', '....1', '....1', '.111.', '....1', '....1', '1111.'],
  '4': ['...1.', '..11.', '.1.1.', '1..1.', '11111', '...1.', '...1.'],
  '5': ['11111', '1....', '1111.', '....1', '....1', '1...1', '.111.'],
  '6': ['.111.', '1....', '1....', '1111.', '1...1', '1...1', '.111.'],
  '7': ['11111', '....1', '...1.', '..1..', '.1...', '.1...', '.1...'],
  '8': ['.111.', '1...1', '1...1', '.111.', '1...1', '1...1', '.111.'],
  '9': ['.111.', '1...1', '1...1', '.1111', '....1', '....1', '.111.'],
  '?': ['.111.', '1...1', '....1', '...1.', '..1..', '.....', '..1..'],
  '¿': ['..1..', '.....', '..1..', '.1...', '1....', '1...1', '.111.'],
  '!': ['1', '1', '1', '1', '1', '.', '1'],
  '-': ['...', '...', '...', '111', '...', '...', '...'],
  ':': ['.', '.', '1', '.', '1', '.', '.'],
  '.': ['.', '.', '.', '.', '.', '.', '1'],
  ',': ['.', '.', '.', '.', '.', '1', '1'],
  "'": ['1', '1', '.', '.', '.', '.', '.'],
};
// tildes: dos filas sobre la letra (con una fila de aire)
const TILDE: Record<string, [string, string[]]> = {
  Á: ['A', ['...1.', '..1..']],
  É: ['E', ['...1.', '..1..']],
  Í: ['I', ['..1', '.1.']],
  Ó: ['O', ['...1.', '..1..']],
  Ú: ['U', ['...1.', '..1..']],
  Ñ: ['N', ['.11.1', '1.11.']],
};

type Bloque = { x: number; y: number; w: number; rosa: boolean };

function maquetar(linea: string, y0: number, conTilde: boolean) {
  const bloques: Bloque[] = [];
  let x = 0;
  let rosa = false;
  for (const ch of linea) {
    if (ch === '*') {
      rosa = !rosa;
      continue;
    }
    if (ch === ' ') {
      x += 4;
      continue;
    }
    const t = TILDE[ch];
    const glifo = G[t ? t[0] : ch] ?? G['?'];
    const filas = conTilde ? [...(t ? t[1] : ['', '']), '', ...glifo] : glifo;
    filas.forEach((fila, r) => {
      let k = 0;
      while (k < fila.length) {
        if (fila[k] !== '1') {
          k++;
          continue;
        }
        let w = 0;
        while (fila[k + w] === '1') w++;
        bloques.push({ x: x + k, y: y0 + r, w, rosa });
        k += w;
      }
    });
    x += glifo[0].length + 1;
  }
  return { bloques, ancho: Math.max(0, x - 1) };
}

/** bloque = px CSS por pixel; con max (px CSS) baja el bloque en pasos de 0,5 hasta que quepa (en celular sigue siendo pixel entero). */
export default function PixelTexto({ texto, bloque = 3, max, className = '' }: { texto: string; bloque?: number; max?: number; className?: string }) {
  const lineas = texto.split('\n');
  const altoLinea = (l: string) => (/[ÁÉÍÓÚÑ]/.test(l) ? 10 : 7);
  let y = 0;
  const todas: Bloque[] = [];
  let ancho = 0;
  lineas.forEach((l, i) => {
    const conTilde = altoLinea(l) === 10;
    const m = maquetar(l, y, conTilde);
    // cada línea se centra respecto de la más ancha (se corrige abajo)
    todas.push(...m.bloques.map((b) => ({ ...b, linea: i, anchoLinea: m.ancho }) as Bloque & { linea: number; anchoLinea: number }));
    ancho = Math.max(ancho, m.ancho);
    y += altoLinea(l) + (i < lineas.length - 1 ? 3 : 0);
  });
  const centrados = (todas as (Bloque & { anchoLinea: number })[]).map((b) => ({ ...b, x: b.x + Math.floor((ancho - b.anchoLinea) / 2) }));
  const sombra = 0.4;
  const W = ancho + sombra;
  const H = y + sombra;
  let b = bloque;
  if (max) while (b > 1 && W * b > max) b -= 0.5;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      width={Math.round(W * b)}
      height={Math.round(H * b)}
      shapeRendering="crispEdges"
      aria-hidden
      focusable="false"
      className={`block h-auto max-w-full ${className}`}
    >
      {centrados.map((q, i) => (
        <rect key={`s${i}`} x={q.x + sombra} y={q.y + sombra} width={q.w} height={1} fill="#1E2C48" />
      ))}
      {centrados.map((q, i) => (
        <rect key={`b${i}`} x={q.x} y={q.y} width={q.w} height={1} fill={q.rosa ? '#FF3D8B' : '#F1F5F9'} />
      ))}
    </svg>
  );
}
