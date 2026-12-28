import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: '2024-01-01',
  useCdn: true,
  token: process.env.SANITY_API_TOKEN,
});

// Cache tag for post-dependent server fetches; the /api/revalidate webhook busts it on publish.
export const POST_TAG = 'sanity-post';

// Uncached-by-CDN client for server code that must see a publish immediately (sitemap).
export const freshClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: '2024-01-01',
  useCdn: false,
});

const builder = imageUrlBuilder(client);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function urlFor(source: any) {
  return builder.image(source);
}

export async function getAllPosts() {
  try {
    return await client.fetch(`
      *[_type == "post"] | order(publishedAt desc) {
        _id,
        title,
        seoTitle,
        slug,
        excerpt,
        publishedAt,
        mainImage,
        "category": categories[0]->title,
        "readTime": round(length(pt::text(body)) / 5 / 180) + " min",
        body
      }
    `);
  } catch (error) {
    console.error('getAllPosts error:', error);
    return [];
  }
}

export interface BlogListPost {
  _id: string;
  title: string;
  slug: { current: string };
  excerpt?: string;
  publishedAt: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  mainImage?: { alt?: string | null; [key: string]: any };
  category?: string;
  readTime?: string;
}

export interface BlogCategory {
  _id: string;
  title: string;
}

// Server-side data for the /blog index. Published posts only. Deliberately does NOT catch errors:
// if Sanity is unreachable, Next keeps serving the last good page instead of caching an empty list.
export async function getBlogIndex(): Promise<{ posts: BlogListPost[]; categories: BlogCategory[] }> {
  return freshClient.fetch(
    `{
      "posts": *[_type == "post" && defined(slug.current) && !(_id in path("drafts.**"))] | order(publishedAt desc) {
        _id,
        title,
        slug,
        excerpt,
        publishedAt,
        mainImage,
        "category": categories[0]->title,
        "readTime": round(length(pt::text(body)) / 5 / 180) + " min"
      },
      "categories": *[_type == "category" && !(_id in path("drafts.**"))] | order(title asc) { _id, title }
    }`,
    {},
    { next: { tags: [POST_TAG] } }
  );
}

export async function getPostBySlug(slug: string) {
  try {
    return await client.fetch(`
      *[_type == "post" && slug.current == $slug][0] {
        _id,
        _updatedAt,
        title,
        seoTitle,
        slug,
        excerpt,
        publishedAt,
        mainImage,
        "category": categories[0]->title,
        "readTime": round(length(pt::text(body)) / 5 / 180) + " min",
        body,
        faq[]{ question, answer }
      }
    `, { slug });
  } catch (error) {
    console.error('getPostBySlug error:', error);
    return null;
  }
}

export async function getAllCategories() {
  try {
    return await client.fetch(`
      *[_type == "category"] | order(title asc) {
        _id,
        title
      }
    `);
  } catch (error) {
    console.error('getAllCategories error:', error);
    return [];
  }
}

export async function getPostsByCategory(category: string) {
  try {
    return await client.fetch(`
      *[_type == "post" && $category in categories[]->title] | order(publishedAt desc) {
        _id,
        title,
        seoTitle,
        slug,
        excerpt,
        publishedAt,
        mainImage,
        "category": categories[0]->title,
        "readTime": round(length(pt::text(body)) / 5 / 180) + " min"
      }
    `, { category });
  } catch (error) {
    console.error('getPostsByCategory error:', error);
    return [];
  }
}