import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';
import PricingPageClient from './PricingPageClient';

export const metadata: Metadata = pageMetadata({
  path: '/pricing',
  title: 'Cenník | Webové Služby od €349 — Dunajmedia',
  description:
    'Transparentné ceny za tvorbu web stránok a digitálny marketing. Expres Start €349, Business Pro €549, Agency Elite €999. Žiadne skryté poplatky.',
});

export default function Page() {
  return <PricingPageClient />;
}
