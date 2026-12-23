import { freshClient, urlFor } from '@/lib/sanity';

export interface LinkItem {
  id: string;
  titleSk: string;
  titleEn: string;
  /** Site path ('/blog/…') or an absolute https URL */
  href: string;
  image: string | null;
}

const MAX_ITEMS = 3;

/** Older entry that fills the list until newer ones from Sanity push it out. */
const BUILT_IN: LinkItem[] = [
  {
    id: 'grand-apartman',
    titleSk: 'Grand Apartman: z Booking.com na vlastný web',
    titleEn: 'Grand Apartman: from Booking.com to its own website',
    href: '/work/grand-apartman',
    image: '/links/grand-apartman.jpg',
  },
];

interface SanityLinkItem {
  _id: string;
  titleSk: string;
  titleEn?: string;
  url: string;
  image?: { asset?: unknown };
}

/** Same-site URLs become paths so they open through next/link. */
function toHref(url: string): string {
  const path = url.trim().replace(/^https?:\/\/(www\.)?dunajmedia\.sk(?=\/|$)/, '');
  return path === '' ? '/' : path;
}

export async function getLinkItems(): Promise<LinkItem[]> {
  let items: LinkItem[] = [];
  try {
    const docs = await freshClient.fetch<SanityLinkItem[]>(
      `*[_type == "linkItem" && active != false && defined(url) && defined(titleSk) && !(_id in path("drafts.**"))]
        | order(date desc) [0...${MAX_ITEMS}] { _id, titleSk, titleEn, url, image }`,
      {},
      { next: { revalidate: 60 } }
    );
    items = docs.map((doc) => ({
      id: doc._id,
      titleSk: doc.titleSk,
      titleEn: doc.titleEn || doc.titleSk,
      href: toHref(doc.url),
      image: doc.image?.asset ? urlFor(doc.image).width(288).height(360).fit('crop').url() : null,
    }));
  } catch (error) {
    console.error('getLinkItems error:', error);
  }

  const taken = new Set(items.map((item) => item.href));
  return [...items, ...BUILT_IN.filter((item) => !taken.has(item.href))].slice(0, MAX_ITEMS);
}

