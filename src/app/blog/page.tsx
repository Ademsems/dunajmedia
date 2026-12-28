import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';
import { getBlogIndex } from '@/lib/sanity';
import BlogPageClient from './BlogPageClient';

// Publishing refreshes this page through /api/revalidate; this is only the safety net.
export const revalidate = 600;

export const metadata: Metadata = pageMetadata({
  path: '/blog',
  title: 'Blog | Digitálny Marketing, SEO, AI Trendy — Dunajmedia',
  description:
    'Blog Dunajmedia: aktuálne insights o tvorbe web stránok, správe sociálnych sietí, AI-driven SEO a growth marketingu na Slovensku.',
});

export default async function Page() {
  const { posts, categories } = await getBlogIndex();
  return <BlogPageClient posts={posts} categories={categories} />;
}
