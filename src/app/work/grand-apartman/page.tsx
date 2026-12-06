import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';
import GrandApartmanClient from './GrandApartmanClient';

export const metadata: Metadata = pageMetadata({
  path: '/work/grand-apartman',
  title: 'Grand Apartman — Prípadová štúdia',
  description:
    'Prípadová štúdia: dvojjazyčná webová stránka pre luxusné apartmány Grand Apartman v Podhájskej.',
  robots: { index: false },
});

export default function GrandApartmanPage() {
  return <GrandApartmanClient />;
}
