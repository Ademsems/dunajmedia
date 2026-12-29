import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';
import { getLinkItems } from '@/lib/linkItems';
import LinksPageClient from './LinksPageClient';

// Checked on every visit, so an entry appears exactly at its `showFrom` time. A cached page
// would show the first visitor after a quiet night the old list.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = pageMetadata({
  path: '/links',
  title: 'Dunajmedia – digitálna marketingová agentúra v Bratislave',
  absoluteTitle: true,
  description: 'Tvorba webov, SEO, GEO, AEO a správa sociálnych sietí. Digitálna marketingová agentúra v Bratislave.',
  // Landing page for the Instagram bio, not a search result
  robots: { index: false, follow: true },
});

export default function Page() {
  return <LinksPageClient items={getLinkItems()} />;
}
