import type { Metadata } from 'next';
import { getBlogPost } from './blog-posts';

// Metadatos de las notas del blog de la marca (20-nov-2026, pasada SEO; desde el 21-nov también las 3 de octubre).
// <title> corto (la plantilla del layout suma « | Villelab»), description de 140–160, canonical, Open Graph completo
// (el openGraph de la página reemplaza al del layout, por eso va siteName/locale/imagen aquí) y Twitter con imagen.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://villelab.com';

export function metadataNotaMarca(slug: string): Metadata {
  const post = getBlogPost(slug)!;
  const seo = post.seo!;
  const url = `${SITE_URL}/blog/${slug}`;
  const fecha = `${post.isoDate}T00:00:00-03:00`;
  return {
    title: seo.title,
    description: seo.description,
    keywords: post.keywords,
    authors: [{ name: 'Álvaro Villena', url: `${SITE_URL}/sobre-mi` }],
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      locale: 'es_CL',
      siteName: 'Villelab',
      url,
      title: post.title,
      description: seo.description,
      publishedTime: fecha,
      modifiedTime: post.actualizado ? `${post.actualizado}T00:00:00-03:00` : fecha,
      authors: [`${SITE_URL}/sobre-mi`],
      section: post.category,
      images: [{ url: seo.image, width: 1200, height: 630, alt: seo.imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: seo.description,
      images: [{ url: seo.image, alt: seo.imageAlt }],
    },
  };
}
