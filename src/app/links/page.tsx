import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';
import { getLinkItems } from '@/lib/linkItems';
import LinksPageClient from './LinksPageClient';

// New entries published in /studio show up within a minute.
export const revalidate = 60;

export const metadata: Metadata = pageMetadata({
  path: '/links',
  title: 'Dunajmedia – digitálna marketingová agentúra v Bratislave',
  absoluteTitle: true,
  description: 'Tvorba webov, SEO, GEO, AEO a správa sociálnych sietí. Digitálna marketingová agentúra v Bratislave.',
  // Landing page for the Instagram bio, not a search result
  robots: { index: false, follow: true },
});

export default async function Page() {
  return <LinksPageClient items={await getLinkItems()} />;
}
