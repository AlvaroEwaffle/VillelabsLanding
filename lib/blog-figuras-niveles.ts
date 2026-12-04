/*
 * Apoyo visual de la nota «cinco-niveles-ia-en-tu-negocio» (24-nov-2026, pedido de Álvaro: «le faltan diagramas, por ejemplo
 * de los niveles, e imágenes de apoyo»). Todo es HTML/CSS y SVG en línea: sin fotos, sin logos, sin archivos externos.
 *
 * Se inserta dentro de `content` (lib/blog-notas-marca.ts), que BlogPostPage pinta con dangerouslySetInnerHTML en
 * `.blog-content`. Por eso el CSS viaja en un <style> propio (solo pesa en esta nota) y todo va con prefijo `nv-`.
 * Las figuras no usan <p> ni <ul>, para no heredar los estilos de `.blog-content p` / `.blog-content ul li`.
 *
 * Reglas: letra ≥ 16 px, contraste ≥ 4,5:1 sobre #0f172a, apilado en celular (360 px), cada figura con role="img" y
 * aria-label. Colores del sitio: #ededed (texto), #5fb2dd (azul claro de enlaces), #ff8fbd (rosa claro) y #cbd5e1.
 * Los nombres de los escalones son los del texto de la nota; los textos nuevos dicen «asistente».
 */

type Nivel = 'b' | 'i' | 'a';

const svg = (d: string, lado = 24) =>
  `<svg viewBox="0 0 24 24" width="${lado}" height="${lado}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}</svg>`;

// Íconos propios, de trazo simple (uno por escalón).
const ICONO = [
  '<path d="M4 5h16v11H10l-6 4z"/>', // 1 · el chat
  '<path d="M3 6h6l2 2h10v11H3z"/><path d="M8 13h8"/>', // 2 · carpeta con lo de tu negocio
  '<path d="M6 3h12v18H6z"/><path d="M9 12l2 2 4-4"/>', // 3 · la tarea lista para revisar
  '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', // 4 · con horario
  '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M10.8 7.2L6.2 15.8M13.2 7.2l4.6 8.6M7.5 18h9"/>', // 5 · varios coordinados
];

const NOMBRE_NIVEL: Record<Nivel, string> = { b: 'Básico', i: 'Intermedio', a: 'Avanzado' };

const ESCALONES: { nivel: Nivel; nombre: string; frase: string }[] = [
  { nivel: 'b', nombre: 'El chat', frase: 'Le preguntas y te responde, pero partes de cero.' },
  { nivel: 'b', nombre: 'Un chat que conoce tu negocio', frase: 'Guarda tus precios, tus plantillas y tu forma de hablar.' },
  { nivel: 'i', nombre: 'Un agente que hace una tarea', frase: 'Te deja el borrador listo cuando tú lo llamas.' },
  { nivel: 'a', nombre: 'Un agente con horario', frase: 'Cada mañana te deja el resumen de la bandeja.' },
  { nivel: 'a', nombre: 'Varios agentes coordinados, con frenos', frase: 'Cada uno hace lo suyo; lo importante te lo preguntan antes.' },
];

const CSS = `<style>
.nv-fig{margin:2rem 0;color:#ededed;font-size:1rem;line-height:1.45;font-weight:400}
.nv-fig *{box-sizing:border-box}
.nv-b{--c:#cbd5e1}.nv-i{--c:#5fb2dd}.nv-a{--c:#ff8fbd}
.nv-cap{display:block;margin-top:.75rem;color:#cbd5e1;font-size:1rem;line-height:1.5}
.nv-esc{display:grid;gap:.625rem}
.nv-pic{display:block;overflow:hidden;border-radius:.75rem;background:#f4f7fb;line-height:0}
.nv-pic img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 100%}
.nv-niv{display:grid;gap:.625rem}
.nv-niv .nv-mini{margin:0}
.nv-paso{display:flex;gap:.875rem;align-items:flex-start;padding:.875rem 1rem;border:1px solid rgba(255,255,255,.12);border-left:4px solid var(--c);border-radius:.75rem;background:rgba(255,255,255,.04)}
.nv-ico{flex:none;display:flex;align-items:center;justify-content:center;width:2.75rem;height:2.75rem;border-radius:.625rem;background:rgba(255,255,255,.07);color:var(--c)}
.nv-txt{min-width:0}
.nv-tag{display:block;color:var(--c);font-size:1rem;font-weight:600}
.nv-nom{display:block;margin-top:.125rem;color:#fff;font-size:1.125rem;font-weight:600;line-height:1.3}
.nv-fra{display:block;margin-top:.25rem;color:#cbd5e1;font-size:1rem}
.nv-mini{display:flex;align-items:center;gap:.875rem;margin:0;padding:.75rem 1rem;border:1px solid rgba(255,255,255,.12);border-radius:.75rem;background:rgba(255,255,255,.04);color:#ededed;font-size:1rem;line-height:1.4}
.nv-mini svg{flex:none}
.nv-mini .nv-icos{display:flex;gap:.5rem;color:var(--c)}
.nv-mini b{color:var(--c);font-weight:600}
.nv-dos{display:grid;gap:.75rem}
.nv-col{padding:1rem;border:1px solid rgba(255,255,255,.12);border-top:4px solid var(--c);border-radius:.75rem;background:rgba(255,255,255,.04)}
.nv-col .nv-tit{display:block;margin-bottom:.5rem;color:var(--c);font-size:1.125rem;font-weight:600}
.nv-it{display:flex;gap:.625rem;align-items:flex-start;padding:.375rem 0;color:#ededed;font-size:1rem}
.nv-it svg{flex:none;margin-top:.125rem;color:var(--c)}
.nv-fle{display:flex;justify-content:center;color:#cbd5e1}
.nv-cual{display:grid;gap:1rem;padding:1.25rem 1rem;border:1px solid rgba(95,178,221,.45);border-radius:1rem;background:rgba(33,117,161,.12)}
.nv-cual .nv-tit{display:block;margin-bottom:.75rem;color:#fff;font-size:1.25rem;font-weight:600;line-height:1.3}
.nv-op{display:flex;flex-direction:column;gap:.125rem;padding:.75rem 0 .75rem .875rem;border-left:4px solid var(--c);margin-bottom:.625rem;font-size:1rem}
.nv-op span{color:#ededed}
.nv-op b{color:var(--c);font-size:1.125rem;font-weight:600}
.blog-content a.nv-ir{display:flex;align-items:center;justify-content:center;gap:.5rem;min-height:3rem;margin-top:.5rem;padding:.625rem 1rem;border:1px solid #5fb2dd;border-radius:999px;color:#fff;font-size:1rem;font-weight:600;text-decoration:none}
.blog-content a.nv-ir:hover{background:rgba(95,178,221,.18);color:#fff}
@media (min-width:768px){
.nv-esc{grid-template-columns:1fr 1fr}
.nv-niv{grid-template-columns:minmax(0,340px) minmax(0,1fr);align-items:center}
.nv-cual{grid-template-columns:minmax(0,5fr) minmax(0,6fr);align-items:center}
.nv-dos{grid-template-columns:1fr auto 1fr;align-items:stretch}
.nv-fle{align-items:center}
.nv-fle svg{transform:rotate(-90deg)}
.nv-cual{padding:1.5rem}
}
@media (min-width:1100px){
.nv-esc{grid-template-columns:repeat(3,1fr)}
.nv-fig{width:min(1040px,calc(100vw - 6rem));margin-left:50%;transform:translateX(-50%)}
}
</style>`;

/**
 * Ilustraciones del mini cómic de la marca (Álvaro y su ayudante), 24-nov-2026: cuadros fijos sacados con Remotion desde
 * ~/Dev/alvaro-reels/src/v1123/comic/blog-niveles-stills.tsx (mismos personajes del reel «Los tres niveles»), en WebP de
 * 880 × 652 dentro de public/blog/niveles/. En los textos públicos y alt van como «Álvaro» y «su ayudante».
 */
const dibujo = (nombre: string, alt: string) =>
  `<span class="nv-pic"><img src="/blog/niveles/${nombre}.webp" width="880" height="652" loading="lazy" decoding="async" alt="${alt}"></span>`;

/** 1 · Diagrama principal: los cinco escalones (apilados 1→5 en celular; en escritorio, grilla de 2 o 3 columnas en orden 1→5, con el dibujo en la primera celda). */
const ESCALERA = `${CSS}
<figure class="nv-fig">
<div role="img" aria-label="Álvaro y su ayudante presentan los cinco escalones, del más simple al más avanzado. ${ESCALONES.map(
  (e, i) => `Escalón ${i + 1}, nivel ${NOMBRE_NIVEL[e.nivel].toLowerCase()}: ${e.nombre.toLowerCase()}. ${e.frase}`
).join(' ')}">
<div class="nv-esc">
${dibujo('escalera', 'Dibujo: Álvaro y su ayudante, un robot rojo, muestran una escalera de cinco peldaños.')}
${ESCALONES.map(
  (e, i) =>
    `<div class="nv-paso nv-${e.nivel}" style="--n:${i}"><span class="nv-ico">${svg(ICONO[i], 26)}</span><span class="nv-txt"><span class="nv-tag">Escalón ${i + 1} · ${NOMBRE_NIVEL[e.nivel]}</span><span class="nv-nom">${e.nombre}</span><span class="nv-fra">${e.frase}</span></span></div>`
).join('\n')}
</div>
</div>
<figcaption class="nv-cap">Los cinco escalones: dos del nivel básico, uno del intermedio y dos del avanzado.</figcaption>
</figure>`;

/** Mini escalera de cinco barras con las del nivel encendidas. */
const barras = (encendidas: number[], color: string) =>
  `<svg viewBox="0 0 84 40" width="84" height="40" aria-hidden="true" focusable="false">${[0, 1, 2, 3, 4]
    .map((i) => {
      const h = 8 + i * 8;
      return `<rect x="${i * 18}" y="${40 - h}" width="12" height="${h}" rx="2" fill="${encendidas.includes(i + 1) ? color : 'rgba(255,255,255,.2)'}"/>`;
    })
    .join('')}</svg>`;

const COLOR: Record<Nivel, string> = { b: '#cbd5e1', i: '#5fb2dd', a: '#ff8fbd' };

/** 2 · Apoyo chico bajo el subtítulo de cada nivel: en qué parte de la escalera está. */
const mini = (nivel: Nivel, pasos: number[], texto: string, img: string, alt: string) =>
  `<div class="nv-fig nv-niv">${dibujo(img, alt)}<div class="nv-mini nv-${nivel}" role="img" aria-label="Nivel ${NOMBRE_NIVEL[nivel].toLowerCase()}: ${texto} de los cinco.">${barras(pasos, COLOR[nivel])}<span><b>${NOMBRE_NIVEL[nivel]}</b><br>${texto} de cinco</span><span class="nv-icos">${pasos.map((p) => svg(ICONO[p - 1])).join('')}</span></div></div>`;

const MINI_BASICO = mini('b', [1, 2], 'escalones 1 y 2', 'basico', 'Dibujo: Álvaro y su ayudante conversan con globos de chat sobre una mesa vacía.');
const MINI_INTERMEDIO = mini('i', [3], 'escalón 3', 'intermedio', 'Dibujo: el ayudante le entrega a Álvaro una hoja con un gráfico ya hecho.');
const MINI_AVANZADO = mini('a', [4, 5], 'escalones 4 y 5', 'avanzado', 'Dibujo: Álvaro revisa con un lápiz la hoja que su ayudante le dejó lista en la bandeja.');

const CHECK = svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 20);
const items = (lista: string[]) => lista.map((t) => `<span class="nv-it">${CHECK}<span>${t}</span></span>`).join('');

const TU = ['Escribes las reglas una vez', 'Das una sola instrucción', 'Respondes lo importante que te pregunta'];
const ASISTENTE = ['Los mensajes a cada persona', 'Horarios reales de tu agenda', 'La lista de quienes pidieron hablar'];

/** 2b · Nivel avanzado: qué haces tú y qué deja listo el asistente (sale del ejemplo del evento, tal como está en el texto). */
const TU_Y_ASISTENTE = `<figure class="nv-fig">
<div class="nv-dos" role="img" aria-label="Esquema del nivel avanzado. Qué haces tú: ${TU.join(', ').toLowerCase()}. Qué deja listo el asistente: ${ASISTENTE.join(', ').toLowerCase()}.">
<div class="nv-col nv-i"><span class="nv-tit">Qué haces tú</span>${items(TU)}</div>
<div class="nv-fle">${svg('<path d="M12 4v15M6 13l6 6 6-6"/>', 28)}</div>
<div class="nv-col nv-a"><span class="nv-tit">Qué deja listo el asistente</span>${items(ASISTENTE)}</div>
</div>
<figcaption class="nv-cap">Mi ejemplo del evento: unas 30 personas, una instrucción y 4 reuniones.</figcaption>
</figure>`;

const OPCIONES: [Nivel, string][] = [
  ['b', 'Solo converso con la IA'],
  ['i', 'Ya le pido resultados concretos'],
  ['a', 'Tengo un agente con rutinas, reglas y memoria'],
];

/** 3 · Cierre: «¿En qué nivel estás tú?», que baja al llamado de la nota (el formulario de NovedadesPorCorreo, #novedades). */
const CIERRE = `<div class="nv-fig nv-cual">
${dibujo('cierre', 'Dibujo: Álvaro y su ayudante con un globo con un signo de pregunta.')}
<div><div role="img" aria-label="¿En qué nivel estás tú? ${OPCIONES.map(([n, t]) => `${t}: nivel ${NOMBRE_NIVEL[n].toLowerCase()}.`).join(' ')}">
<span class="nv-tit">¿En qué nivel estás tú?</span>
${OPCIONES.map(([n, t]) => `<div class="nv-op nv-${n}"><b>${NOMBRE_NIVEL[n]}</b><span>${t}</span></div>`).join('\n')}
</div>
<a class="nv-ir" href="#novedades">Cómo subir un nivel ${svg('<path d="M12 4v15M6 13l6 6 6-6"/>', 20)}</a></div>
</div>`;

export const figurasNiveles = {
  escalera: ESCALERA,
  basico: MINI_BASICO,
  intermedio: MINI_INTERMEDIO,
  avanzado: MINI_AVANZADO,
  tuYAsistente: TU_Y_ASISTENTE,
  cierre: CIERRE,
};
