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
  ogTitle: 'Dunajmedia | Prémiová Digitálna Agentúra Bratislava',
  ogDescription:
    'Tvorba web stránok, správa sociálnych sietí, AI-SEO a growth marketing. Vaša úspešná digitálna prítomnosť začína tu.',
  title: 'Domov | Dunajmedia — Digitálna Agentúra Bratislava',
  description:
    'Prémiová digitálna agentúra Bratislava. Tvorba web stránok, správa sociálnych sietí, AI-driven SEO a growth marketing pre úspešné slovenské firmy.',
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
