import type { Metadata } from 'next';
import { getBlogPost } from '@/lib/blog-posts';
import { metadataNotaMarca } from '@/lib/blog-metadata';
import BlogPostPage from '@/components/BlogPostPage';

// Nota del 2-dic-2026. Texto y SEO en lib/blog-nota-toque-humano.ts; metadatos en lib/blog-metadata.ts.
const post = getBlogPost('prospeccion-en-frio-agentes-ia')!;

export const metadata: Metadata = metadataNotaMarca('prospeccion-en-frio-agentes-ia');

export default function Page() {
  return <BlogPostPage post={post} />;
}
