'use client';
import { useEffect } from 'react';
import { trackEvent } from '@/lib/events';
export function Events() {
  useEffect(() => {
    let entrance = true;
    try {
      const external = !!document.referrer && new URL(document.referrer).host !== location.host;
      entrance = !sessionStorage.getItem('site_visited') || external;
      sessionStorage.setItem('site_visited', '1');
    } catch { /* Storage can be unavailable. */ }
    trackEvent('page_view', { entrance });
  }, []);
  return null;
}
