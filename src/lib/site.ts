import type { Metadata } from 'next';

/**
 * The single canonical origin. https://dunajmedia.sk 307-redirects to this host,
 * so every absolute URL we emit (canonical, og:url, sitemap, robots, JSON-LD) must use it.
 */
export const SITE_URL = 'https://www.dunajmedia.sk';

/** Absolute URL on the canonical origin. `path` is '/', '/about', '/blog/slug', … */
export function absoluteUrl(path = '/'): string {
  return path === '/' ? SITE_URL : `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

export const OG_IMAGE = {
  url: `${SITE_URL}/og-image.jpg`,
  width: 1200,
  height: 630,
  alt: 'Dunajmedia Digital Agency',
};

interface PageMetadataInput {
  /** Path of the page itself, e.g. '/services/seo-optimalizacia' */
  path: string;
  title: string;
  /** Use `title` verbatim (skip the layout's " | Dunajmedia" suffix) */
  absoluteTitle?: boolean;
  description: string;
  /** Override og:title / og:description when they should differ from <title> / description */
  ogTitle?: string;
  ogDescription?: string;
  robots?: Metadata['robots'];
}

/**
 * Per-page metadata with a self-referencing canonical and og:url.
 * Next replaces `openGraph` wholesale when a page sets it, so the shared
 * fields (type, locale, siteName, image) are repeated here on purpose.
 */
export function pageMetadata({
  path,
  title,
  absoluteTitle,
  description,
  ogTitle,
  ogDescription,
  robots,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(robots ? { robots } : {}),
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'sk_SK',
      alternateLocale: 'en_US',
      siteName: 'Dunajmedia',
      url,
      title: ogTitle ?? title,
      description: ogDescription ?? description,
      images: [OG_IMAGE],
    },
  };
}
