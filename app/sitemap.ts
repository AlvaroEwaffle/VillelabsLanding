import type { MetadataRoute } from 'next';
import { blogPosts } from '@/lib/blog-posts';
import { VERSION_CURSO } from '@/lib/productos/curso/versiones';

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://villelab.com';

export const dynamic = 'force-static';

type Freq = MetadataRoute.Sitemap[number]['changeFrequency'];
// 13-nov-2026 (auditoría AI SEO, arreglo 7): antes todas las URL llevaban la hora del build como fecha, así que el sitemap
// no distinguía lo nuevo de lo viejo. Ahora la fecha va solo donde se conoce de verdad (versión del curso, fecha de cada
// nota del blog); el resto sale sin <lastmod>, que es mejor que una fecha falsa.
const entry = (path: string, priority: number, changeFrequency: Freq = 'monthly', lastModified?: string) => ({
  url: `${baseUrl}${path}`,
  ...(lastModified ? { lastModified } : {}),
  changeFrequency,
  priority,
});
// Las notas de octubre se publicaron el 26-oct-2026; las de marzo solo dicen «Marzo 2026» (sin día confirmado): van sin lastmod.
const fechaNota = (fecha: string) => (fecha.startsWith('Octubre') ? '2026-10-26' : undefined);

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    entry('', 1, 'weekly'),
    // Navbar (26-oct-2026): Catálogo · Servicios · Proyectos · Academia · Blog · Sobre mí · Contacto
    entry('/agentes', 1),
    // 12-nov-2026: cotizador de agentes (herramienta que arma tu cotización), enlazado desde /agentes.
    entry('/cotizador', 0.9),
    entry('/catalogo', 0.9),
    entry('/services', 0.9),
    entry('/work', 0.8),
    entry('/academia', 0.8),
    entry('/blog', 0.8, 'weekly'),
    entry('/sobre-mi', 0.7),
    entry('/contact', 0.9),
    entry('/diagnostic', 0.8),
    // 24-nov-2026: agendador de Capu embebido.
    entry('/agendar', 0.8),
    entry('/asesoria', 0.7),
    // Productos digitales (8-nov-2026): imán gratis, venta de la Guía 1, workshop y curso. La guía (/guia/prospeccion), el módulo 0, las diapositivas y /reels van con noindex.
    entry('/esqueleto', 0.9),
    entry('/guia', 0.9),
    // 18-nov-2026: /workshop sale del sitemap (302 temporal a /lista?src=workshop-viejo, ver public/_redirects).
    entry('/workshop/grabacion', 0.7),
    entry('/curso', 0.9, 'weekly', VERSION_CURSO.fecha),
    // Productos propios (el índice /products redirige al catálogo)
    entry('/products/moca', 0.5),
    entry('/products/capu', 0.5),
    entry('/products/late', 0.5),
    entry('/products/fidelidapp', 0.5),
    // Casos
    entry('/work/puchacay', 0.6),
    entry('/work/ewaffle', 0.6),
    entry('/work/fidelidapp', 0.6),
    entry('/work/defensa-total', 0.6),
    entry('/work/revenue-ai-system', 0.6),
    entry('/work/dra-oyarzun', 0.6),
    entry('/work/samy-studio', 0.6),
    entry('/work/conexion-industrial', 0.6),
    // Talleres antiguos (el índice /workshops redirige a /academia)
    entry('/workshops/ai-agents', 0.4),
    entry('/workshops/vibe-coding', 0.4),
    entry('/workshops/lider-del-futuro', 0.5),
    // Blog
    // 20-nov-2026: las notas con `isoDate` (blog de la marca) llevan su día exacto.
    ...blogPosts.map((p) => entry(`/blog/${p.slug}`, 0.6, 'monthly', p.actualizado ?? p.isoDate ?? fechaNota(p.date))),
    // Legales
    entry('/privacidad', 0.2, 'yearly'),
    entry('/privacy', 0.2, 'yearly'),
    entry('/terminos', 0.2, 'yearly'),
    entry('/terms', 0.2, 'yearly'),
  ];
}
