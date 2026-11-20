import type { Metadata } from 'next';
import { getBlogPost } from '@/lib/blog-posts';
import BlogPostPage from '@/components/BlogPostPage';

// Blog de la marca «Álvaro Villena IA» (20-nov-2026). Texto en lib/blog-notas-marca.ts.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://villelab.com';
const post = getBlogPost('antes-de-conectar-ia-a-whatsapp')!;

export const metadata: Metadata = {
  title: post.title,
  description: post.excerpt,
  keywords: post.keywords,
  authors: [{ name: 'Álvaro Villena', url: `${siteUrl}/sobre-mi` }],
  alternates: { canonical: `${siteUrl}/blog/antes-de-conectar-ia-a-whatsapp` },
  openGraph: {
    title: `${post.title} | Villelab Blog`,
    description: post.excerpt,
    url: `${siteUrl}/blog/antes-de-conectar-ia-a-whatsapp`,
    type: 'article',
    publishedTime: '2026-11-20T00:00:00-03:00',
    authors: ['Álvaro Villena'],
  },
  twitter: {
    card: 'summary_large_image',
    title: post.title,
    description: post.excerpt,
  },
};

export default function Page() {
  return <BlogPostPage post={post} />;
}
