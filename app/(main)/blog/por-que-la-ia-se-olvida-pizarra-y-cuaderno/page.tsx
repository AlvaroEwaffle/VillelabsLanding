import type { Metadata } from 'next';
import { getBlogPost } from '@/lib/blog-posts';
import { metadataNotaMarca } from '@/lib/blog-metadata';
import BlogPostPage from '@/components/BlogPostPage';

// Nota de octubre reescrita en primera persona (21-nov-2026). Texto y SEO en lib/blog-notas-marca.ts; metadatos en lib/blog-metadata.ts.
const post = getBlogPost('por-que-la-ia-se-olvida-pizarra-y-cuaderno')!;

export const metadata: Metadata = metadataNotaMarca('por-que-la-ia-se-olvida-pizarra-y-cuaderno');

export default function Page() {
  return <BlogPostPage post={post} />;
}
