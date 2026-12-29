export interface LinkItem {
  id: string;
  titleSk: string;
  titleEn: string;
  /** Site path ('/blog/…') or an absolute https URL. Never add UTM tags. */
  href: string;
  /** 288×360 JPEG in public/links/ */
  image: string;
}

interface ScheduledLinkItem extends LinkItem {
  /** The entry appears by itself from this moment. Write the offset: +01:00 in winter, +02:00 in summer. */
  showFrom: string;
}

const MAX_ITEMS = 3;

/**
 * Everything under "From our posts" on /links. Add an entry here for each post that
 * says "link in bio"; the page shows the newest three whose `showFrom` has passed.
 */
const ENTRIES: ScheduledLinkItem[] = [
  {
    id: 'two-website-offers',
    titleSk: 'Dve ponuky na jeden web? Pošlite obom týchto 8 otázok',
    titleEn: 'Two offers for one website? Send both these 8 questions',
    href: '/blog/tvorba-web-stranok-cena',
    image: '/links/two-website-offers.jpg',
    showFrom: '2027-01-07T00:00:00+01:00',
  },
  {
    id: 'grand-apartman',
    titleSk: 'Grand Apartman: z Booking.com na vlastný web',
    titleEn: 'Grand Apartman: from Booking.com to its own website',
    href: '/work/grand-apartman',
    image: '/links/grand-apartman.jpg',
    showFrom: '2026-12-23T00:00:00+01:00',
  },
];

export function getLinkItems(now: Date = new Date()): LinkItem[] {
  return ENTRIES.filter((entry) => Date.parse(entry.showFrom) <= now.getTime())
    .sort((a, b) => Date.parse(b.showFrom) - Date.parse(a.showFrom))
    .slice(0, MAX_ITEMS)
    .map(({ showFrom: _showFrom, ...item }) => item);
}
