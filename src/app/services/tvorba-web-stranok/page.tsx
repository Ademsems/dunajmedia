import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';
import WebDesignPageClient from './WebDesignPageClient';

export const metadata: Metadata = pageMetadata({
  path: '/services/tvorba-web-stranok',
  title: 'Tvorba Web Stránok Bratislava | Moderné Weby na Mieru | Dunajmedia',
  description:
    'Profesionálna tvorba web stránok Bratislava. Rýchle, výkonné a SEO optimalizované weby na mieru postavené na Next.js. Dvojjazyčnosť SK/EN. Bezplatná konzultácia.',
});

export default function WebDesignPage() {
  return <WebDesignPageClient />;
}
