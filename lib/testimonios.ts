// Testimonios de la portada (app/(main)/HomeContent.tsx; origen y validación con cada cliente documentados allí, 24-nov-2026).
// Fuente única: /lista (app/lista/Testimonios.tsx) usa las mismas citas de clientes, tal cual.
// `rubro`: atribución sin nombre para /lista (26-nov-2026, Álvaro: sin nombres de clínicas, centros médicos ni doctores).

export type Testimonio = { nombre: string; cita: string; color: string; rubro?: string } & (
  | { tipo: 'cliente'; logo?: { src: string; w: number; h: number } }
  | { tipo: 'colega'; cargo: string }
);
export const TESTIMONIOS: Testimonio[] = [
  { tipo: 'cliente', nombre: 'Dra. Oyarzún', rubro: 'Médica, consulta propia', color: '#ff8fbd', logo: { src: '/portada/clientes/oyarzun.webp', w: 238, h: 240 }, cita: 'Antes respondía yo misma los mensajes de los pacientes, a la hora que fuera. Hoy las preguntas de siempre quedan contestadas y yo reviso lo que de verdad necesita mi criterio. Recuperé tiempo para atender.' },
  { tipo: 'cliente', nombre: 'SAT Car Wash', color: '#5fb2dd', logo: { src: '/portada/clientes/satcarwash.webp', w: 301, h: 240 }, cita: 'Nos ordenaron la comunicación con los clientes: las promociones salen a tiempo y la gente vuelve. Lo que más valoro es que nos acompañan; no nos dejaron solos con una herramienta.' },
  { tipo: 'cliente', nombre: 'Coppelia', color: '#fcd34d', logo: { src: '/portada/clientes/coppelia.webp', w: 547, h: 163 }, cita: 'Teníamos clientes fieles pero no sabíamos quiénes eran. Ahora los conocemos, les escribimos y vuelven. El equipo responde rápido cuando necesitamos algo.' },
  { tipo: 'colega', nombre: 'Diego Orrego', cargo: 'Emprendedor, ingeniero', color: '#ff8fbd', cita: '…busca constantemente gestionar contextos de alto riesgo en donde la creatividad y la innovación en tecnologías son su estandarte.' },
  { tipo: 'cliente', nombre: 'LPEM Producciones', color: '#6ee7b7', logo: { src: '/portada/clientes/lpem.webp', w: 318, h: 112 }, cita: 'Trabajar con Álvaro es tener a alguien que entiende el negocio antes de proponer tecnología. Nos ayudó a ordenar lo repetitivo para dedicarnos a producir.' },
  { tipo: 'colega', nombre: 'Claudio Aliaga', cargo: 'Senior Software Engineer', color: '#5fb2dd', cita: '…es un excelente profesional y un muy buen líder… Tiene un muy buen trato con el equipo y da espacios para la colaboración y la mejora continua de sus integrantes.' },
  { tipo: 'colega', nombre: 'Felipe Luna Guzmán', cargo: 'Agile Coach', color: '#fcd34d', cita: 'Álvaro es un profesional integral… Entregando todas las herramientas e instancias para tener una óptima transformación en nuestro equipo y organización.' },
  { tipo: 'colega', nombre: 'Andrés Felipe García Muñoz', cargo: 'Head of Digital Transformation', color: '#6ee7b7', cita: 'Álvaro es un profesional que gracias a sus habilidades de gestión y calidad humana le permitieron liderar varios tracks de proyectos de tecnología del área comercial.' },
];
