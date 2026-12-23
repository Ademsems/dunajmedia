'use client';

import { usePathname } from 'next/navigation';

/** Hides the shared header/footer on standalone pages (the Instagram bio page). */
export default function SiteChrome({ children }: { children: React.ReactNode }) {
  return usePathname() === '/links' ? null : <>{children}</>;
}
