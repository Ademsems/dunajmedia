'use client';

import { useEffect, useState } from 'react';

/**
 * Pages are prerendered, so a year printed at build time goes stale on 1 January.
 * Starts from the build year (matches the prerendered HTML), then corrects itself in the browser.
 */
export function useCurrentYear(): string {
  const [year, setYear] = useState(process.env.BUILD_YEAR ?? '');
  useEffect(() => setYear(String(new Date().getFullYear())), []);
  return year;
}
