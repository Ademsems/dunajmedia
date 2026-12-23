'use client';

import Image from 'next/image';
import Link from 'next/link';
import { AppWindow, Linkedin, Mail, MessageSquareMore, Phone, Search } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { gaEvent } from '@/lib/gtag';
import type { LinkItem } from '@/lib/linkItems';

const services = [
  { id: 'web_design', href: '/services/tvorba-web-stranok', Icon: AppWindow, labelKey: 'links.services.web' },
  { id: 'seo', href: '/services/seo-optimalizacia', Icon: Search, labelKey: 'links.services.seo' },
  { id: 'social_media', href: '/services/sprava-socialnych-sieti', Icon: MessageSquareMore, labelKey: 'links.services.social' },
];

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00F0FF]';
const surface = 'border border-[#1F4152] bg-[#0B1224] transition-colors duration-200 hover:border-[#00F0FF]';
const iconButton = `flex h-[54px] w-[54px] items-center justify-center rounded-full text-white hover:text-[#00F0FF] ${surface} ${focusRing}`;

const track = (linkName: string) => gaEvent('links_page_click', { link_name: linkName });

export default function LinksPageClient({ items }: { items: LinkItem[] }) {
  const { t, locale, setLocale } = useLanguage();
  const isSk = locale === 'sk';

  return (
    <div
      className="flex min-h-[100svh] flex-col bg-[#060913] font-body text-white"
      style={{ backgroundImage: 'radial-gradient(circle at 88% 0%, #06303C 0%, #060913 420px)' }}
    >
      <div className="mx-auto flex w-full max-w-[480px] flex-1 flex-col px-5 pb-8 pt-4">
        <button
          type="button"
          onClick={() => setLocale(isSk ? 'en' : 'sk')}
          aria-label={isSk ? 'Switch to English' : 'Prepnúť do slovenčiny'}
          className={`flex h-11 min-w-[44px] items-center justify-end self-end text-sm font-medium text-[#A9B6CA] hover:text-[#00F0FF] ${focusRing}`}
        >
          {isSk ? 'EN' : 'SK'}
        </button>

        <header className="flex flex-col items-center gap-4 pb-11 pt-3 text-center">
          <h1>
            <Link href="/" onClick={() => track('home')} className={`block py-1.5 ${focusRing}`}>
              <Image
                src="/branding/dunajmedia-logo.svg"
                alt="DunajMedia"
                width={262}
                height={43}
                priority
                unoptimized
              />
            </Link>
          </h1>
          <p className="text-[17px] leading-normal text-[#C3CEDF]">{t('links.tagline')}</p>
        </header>

        <section className="flex flex-col gap-3.5">
          <h2 className="font-display text-[19px] font-semibold">{t('links.services.title')}</h2>
          <div className="grid grid-cols-3 gap-2">
            {services.map(({ id, href, Icon, labelKey }) => (
              <Link
                key={id}
                href={href}
                onClick={() => track(id)}
                className={`flex min-h-[112px] flex-col items-center gap-3 rounded-[14px] px-1.5 pb-3 pt-[18px] text-center text-sm font-semibold leading-tight ${surface} ${focusRing}`}
              >
                <Icon size={26} strokeWidth={1.7} className="shrink-0 text-[#00F0FF]" aria-hidden="true" />
                {t(labelKey)}
              </Link>
            ))}
          </div>
        </section>

        {items.length > 0 && (
          <section className="flex flex-col gap-3.5 pt-10">
            <h2 className="font-display text-[19px] font-semibold">{t('links.posts')}</h2>
            <ul className="flex flex-col gap-4">
              {items.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={() => track(`post: ${item.href}`)}
                    className={`flex items-center gap-4 rounded-[10px] transition-colors duration-200 hover:text-[#00F0FF] ${focusRing}`}
                  >
                    {item.image && (
                      <Image
                        src={item.image}
                        alt=""
                        width={80}
                        height={100}
                        className="h-[100px] w-20 shrink-0 rounded-[10px] border border-[#1F4152] object-cover"
                      />
                    )}
                    <span className="text-[17px] font-semibold leading-snug">{isSk ? item.titleSk : item.titleEn}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <footer className="mt-auto flex justify-center gap-4 pt-11">
          <a
            href="https://www.linkedin.com/company/dunajmedia"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            onClick={() => track('linkedin')}
            className={iconButton}
          >
            <Linkedin size={22} strokeWidth={1.8} aria-hidden="true" />
          </a>
          <a
            href="tel:+421952049119"
            aria-label={t('links.call')}
            onClick={() => {
              track('call');
              gaEvent('contact_click', { event_label: 'phone_click' });
            }}
            className={iconButton}
          >
            <Phone size={22} strokeWidth={1.8} aria-hidden="true" />
          </a>
          <a
            href="mailto:info@dunajmedia.sk"
            aria-label={t('links.email')}
            onClick={() => track('email')}
            className={iconButton}
          >
            <Mail size={22} strokeWidth={1.8} aria-hidden="true" />
          </a>
        </footer>
      </div>
    </div>
  );
}
