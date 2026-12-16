import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';
import Hero from '@/components/Hero';
import AboutSnippet from '@/components/AboutSnippet';
import Services from '@/components/Services';
import WeAreGlocalSection from '@/components/WeAreGlocalSection';
import HomeTestimonial from '@/components/HomeTestimonial';
import HomePricingTeaser from '@/components/HomePricingTeaser';
import ContactForm from '@/components/ContactForm';
import CTABanner from '@/components/CTABanner';
import MarqueeTicker from '@/components/MarqueeTicker';

export const metadata: Metadata = pageMetadata({
  path: '/',
  absoluteTitle: true,
  title: 'Digitálna agentúra Bratislava – weby, SEO a sociálne siete',
  description:
    'Digitálna agentúra Bratislava: tvorba web stránok od 349 €, SEO a správa sociálnych sietí. Weby do 48–72 hodín, fixné ceny. Bezplatná konzultácia.',
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <MarqueeTicker />
      <AboutSnippet />
      <Services />
      <HomeTestimonial />
      <WeAreGlocalSection />
      <HomePricingTeaser />
      <CTABanner />
      <ContactForm />
    </>
  );
}
