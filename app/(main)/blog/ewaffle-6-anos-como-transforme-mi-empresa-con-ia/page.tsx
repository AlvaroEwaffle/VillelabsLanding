import type { Metadata } from 'next';
import { getBlogPost } from '@/lib/blog-posts';
import { metadataNotaMarca } from '@/lib/blog-metadata';
import { SLUG_EWAFFLE_6_ANOS } from '@/lib/blog-nota-ewaffle-6-anos';
import BlogPostPage from '@/components/BlogPostPage';

// Nota del 8-dic-2026. Texto y SEO en lib/blog-nota-ewaffle-6-anos.ts; metadatos en lib/blog-metadata.ts.
// 8-dic 21:03: slug nuevo con el resultado; /blog/ewaffle-6-anos redirige aquí (301, public/_redirects).
const post = getBlogPost(SLUG_EWAFFLE_6_ANOS)!;

export const metadata: Metadata = metadataNotaMarca(SLUG_EWAFFLE_6_ANOS);

export default function Page() {
  return <BlogPostPage post={post} />;
}
