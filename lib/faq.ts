/**
 * Preguntas frecuentes de la portada y de /agentes (13-nov-2026, auditoría AI SEO, arreglo 4).
 * Viven aquí, fuera de los componentes 'use client', para que la página (server) arme el FAQPage del JSON-LD con
 * EXACTAMENTE el mismo texto que se ve. Las respuestas van en el HTML (<details>), no solo al abrir.
 */
import { PRECIOS_AGENTES, usd } from '@/lib/precios';

export type Faq = { q: string; a: string };

export const FAQ_HOME: { es: Faq[]; en: Faq[] } = {
  // 24-nov-2026 (lectura de «Rodrigo», cliente ideal): en llano, con «asistente» y sin jerga. Solo lo que ya se afirmaba.
  // Pendiente de Álvaro (no inventar): dónde quedan los datos de los clientes y cuánto demora quedar funcionando.
  es: [
    { q: '¿Qué es esto exactamente?', a: 'Un asistente que hace tareas completas de tu oficina: lee, ordena, deja las respuestas escritas y hace seguimiento, dentro de los límites que tú defines. No es uno de esos robots que solo conversan en las páginas web.' },
    { q: '¿Tengo que saber de computación?', a: 'No. Está pensado para personas que no son de computación. Al armarlo acompañamos a cada persona hasta que lo usa en una tarea de verdad de su día.' },
    { q: '¿Quién ve la información de mi negocio?', a: 'Cada persona ve solo lo que le corresponde, y el asistente solo ve lo que necesita para su tarea. Lo definimos juntos en la primera conversación.' },
    { q: '¿Cuánto cuesta?', a: `La primera conversación, de 30 minutos, no tiene costo. El armado parte en ${usd(PRECIOS_AGENTES.implementacionUsd)}. El acompañamiento mensual es de ${usd(PRECIOS_AGENTES.mantenimientoUsd)} al mes si ya pagas tu programa de IA (Claude), o ${usd(PRECIOS_AGENTES.mantenimientoConLicenciaUsd)} al mes con el programa incluido. Valores exentos de IVA (factura exenta).` },
    { q: '¿Y si un asistente no tiene sentido para mi negocio?', a: 'Te lo decimos en la primera conversación. Preferimos eso a venderte algo que no vas a usar.' },
  ],
  en: [
    { q: 'Is it a chatbot?', a: 'No. A chatbot chats. An agent does complete tasks: reads, sorts, drafts and follows up, within limits you define.' },
    { q: 'Does my team need to code?', a: 'No. It’s built for non-technical teams. During setup we walk each person through until they use their agent on a real flow.' },
    { q: 'What about my company’s information?', a: 'Each person has role-based permissions, and the agent only sees what its task needs. We define it together in the diagnostic.' },
    { q: 'How much does it cost?', a: `The discovery call is free. Setup starts at ${usd(PRECIOS_AGENTES.implementacionUsd)} and upkeep starts at ${usd(PRECIOS_AGENTES.mantenimientoUsd)} per month. Upkeep is ${usd(PRECIOS_AGENTES.mantenimientoUsd)} per month if you already have a Claude license, or ${usd(PRECIOS_AGENTES.mantenimientoConLicenciaUsd)} with the license included. Prices are VAT-exempt.` },
    { q: 'What if an agent doesn’t make sense for my team?', a: 'We’ll tell you on the first call. We’d rather do that than sell you something you won’t use.' },
  ],
};

export const FAQ_AGENTES: Faq[] = [
  { q: '¿Es un chatbot?', a: 'No. Un chatbot conversa. Un agente hace tareas completas: lee, ordena, redacta y hace seguimiento, dentro de los límites que tú defines.' },
  { q: '¿Mi equipo tiene que saber programar?', a: 'No. Está pensado para equipos de 3 a 15 personas sin perfil técnico. En la implementación acompaño a cada persona hasta que usa su agente en una tarea real.' },
  { q: '¿Qué pasa si un agente no tiene sentido para mi equipo?', a: 'Te lo digo en la reunión de descubrimiento. Prefiero eso a venderte algo que no van a usar.' },
];
