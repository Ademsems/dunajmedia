import type { Metadata } from 'next';
import { Syne, DM_Sans, DM_Mono, Instrument_Serif } from 'next/font/google';
import './globals.css';
import { GoogleAnalytics } from '@next/third-parties/google';
import { LanguageProvider } from '@/context/LanguageContext';
import TopBar from '@/components/TopBar';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CookieBanner from '@/components/CookieBanner';
import Preloader from '@/components/Preloader';
import SiteChrome from '@/components/SiteChrome';
import CustomCursor from '@/components/CustomCursor';
import { ToastProvider } from '@/components/Toaster';
import { introGuardScript } from '@/lib/intro';
import { SITE_URL } from '@/lib/site';

const ViewportMeta = () => (
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
);

const SchemaOrg = () => (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "Dunajmedia",
          "image": `${SITE_URL}/og-image.jpg`,
          "url": SITE_URL,
          "telephone": "+421952049119",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Obchodná 12",
            "addressLocality": "Bratislava",
            "postalCode": "811 06",
            "addressCountry": "SK"
          },
          "hasMap": "https://www.google.com/maps/search/Dunajmedia", // Replace with actual map URL
          "openingHours": "Mo-Fr 09:00-17:00",
          "pricerange": "$$$",
          "makesOffer": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Tvorba Web Stránok"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Správa Sociálnych Sietí"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "AI-driven SEO"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Growth Marketing"
              }
            }
          ]
        })
      }}
    />
);

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
  weight: ['300', '400', '500', '600'],
});

const dmMono = DM_Mono({
  subsets: ['latin'],
  variable: '--font-dm-mono',
  display: 'swap',
  weight: ['400', '500'],
});

// Italic editorial accent face, paired with Syne on display headlines
const instrumentSerif = Instrument_Serif({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-instrument-serif',
  display: 'swap',
  weight: '400',
  style: 'italic',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Dunajmedia | Digitálna Agentúra Bratislava | Tvorba Web Stránok & SEO',
    template: '%s | Dunajmedia',
  },
  description:
    'Dunajmedia je prémiová marketingová agentúra Bratislava. Poskytujeme tvorbu web stránok, správu sociálnych sietí, AI-driven SEO a growth marketing pre slovenské firmy.',
  keywords: [
    'digitálna agentúra Bratislava',
    'tvorba web stránok',
    'správa sociálnych sietí',
    'marketingová agentúra Bratislava',
    'optimalizácia pre AI',
    'digital marketing agency Slovakia',
    'web development services',
    'social media management',
    'growth marketing Bratislava',
    'AI-driven SEO',
  ],
  authors: [{ name: 'Dunajmedia' }],
  creator: 'Dunajmedia',
  publisher: 'Dunajmedia',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  openGraph: {
    type: 'website',
    locale: 'sk_SK',
    alternateLocale: 'en_US',
    url: SITE_URL,
    siteName: 'Dunajmedia',
    title: 'Dunajmedia | Prémiová Digitálna Agentúra Bratislava',
    description: 'Tvorba web stránok, správa sociálnych sietí, AI-SEO a growth marketing. Vaša úspešná digitálna prítomnosť začína tu.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Dunajmedia Digital Agency' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dunajmedia | Digital Marketing Agency Slovakia',
    description: 'Premium web development, AI-driven SEO, and growth marketing from Bratislava.',
    images: ['/og-image.jpg'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const gaId = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID;

  return (
    <html
      lang="sk"
      className={`${syne.variable} ${dmSans.variable} ${dmMono.variable} ${instrumentSerif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <ViewportMeta />
        <SchemaOrg />
        {/* Runs before first paint: skips the intro for returning sessions / reduced motion */}
        <script dangerouslySetInnerHTML={{ __html: introGuardScript }} />
        <noscript>
          <style>{'.preloader{display:none}'}</style>
        </noscript>
      </head>
      <body className="bg-navy text-slate-light font-body antialiased" suppressHydrationWarning>
        <LanguageProvider>
          <ToastProvider>
            <Preloader />
            <SiteChrome>
              <TopBar />
              <Navbar />
            </SiteChrome>
            <main className="min-h-screen">{children}</main>
            <SiteChrome>
              <Footer />
            </SiteChrome>
            <CookieBanner />
            <CustomCursor />
          </ToastProvider>
        </LanguageProvider>
        <div className="grain" aria-hidden="true" />
      </body>
      {gaId && <GoogleAnalytics gaId={gaId} />}
    </html>
  );
}