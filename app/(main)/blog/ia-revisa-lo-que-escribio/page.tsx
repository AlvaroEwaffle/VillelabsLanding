import type { Metadata } from 'next';
import { getBlogPost } from '@/lib/blog-posts';
import { metadataNotaMarca } from '@/lib/blog-metadata';
import BlogPostPage from '@/components/BlogPostPage';

// Blog de la marca «Álvaro Villena IA» (20-nov-2026). Texto y SEO en lib/blog-notas-marca.ts; metadatos en lib/blog-metadata.ts.
const post = getBlogPost('ia-revisa-lo-que-escribio')!;

export const metadata: Metadata = metadataNotaMarca('ia-revisa-lo-que-escribio');

export default function Page() {
  return <BlogPostPage post={post} />;
}
