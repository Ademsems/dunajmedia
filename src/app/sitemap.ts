import { MetadataRoute } from 'next';
import { freshClient, POST_TAG } from '@/lib/sanity';
import { SITE_URL } from '@/lib/site';

// On-demand refresh comes from the Sanity webhook (/api/revalidate); this is only the safety net.
export const revalidate = 600;

const BASE_URL = SITE_URL;

const staticPages: MetadataRoute.Sitemap = [
  { url: `${BASE_URL}`,                                           lastModified: new Date(), changeFrequency: 'weekly',  priority: 1.0 },
  { url: `${BASE_URL}/about`,                                     lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
  { url: `${BASE_URL}/services`,                                  lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
  { url: `${BASE_URL}/services/tvorba-web-stranok`,               lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
  { url: `${BASE_URL}/services/seo-optimalizacia`,                lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
  { url: `${BASE_URL}/services/sprava-socialnych-sieti`,          lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
  { url: `${BASE_URL}/how-we-work`,                               lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
  { url: `${BASE_URL}/work`,                                      lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
  { url: `${BASE_URL}/pricing`,                                   lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
  { url: `${BASE_URL}/blog`,                                      lastModified: new Date(), changeFrequency: 'daily',   priority: 0.8 },
  { url: `${BASE_URL}/contact`,                                   lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let blogPosts: MetadataRoute.Sitemap = [];

  try {
    const posts = await freshClient.fetch<{ slug: string; _updatedAt: string }[]>(
      `*[_type == "post" && defined(slug.current) && !(_id in path("drafts.**"))] | order(publishedAt desc) {
        "slug": slug.current,
        _updatedAt
      }`,
      {},
      { next: { tags: [POST_TAG] } }
    );

    blogPosts = posts.map(({ slug, _updatedAt }) => ({
      url: `${BASE_URL}/blog/${slug}`,
      lastModified: new Date(_updatedAt),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }));
  } catch (error) {
    console.error('sitemap: failed to fetch blog posts from Sanity', error);
  }

  return [...staticPages, ...blogPosts];
}
