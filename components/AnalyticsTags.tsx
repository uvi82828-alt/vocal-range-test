'use client';

import { useEffect } from 'react';
import { siteConfig } from '@/lib/site-config';

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  clarity?: ((...args: unknown[]) => void) & { q?: unknown[] };
};

export function AnalyticsTags() {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_BUILD_ENV !== 'production') return;
    const tags = siteConfig.analyticsTags;
    const w = window as AnalyticsWindow;
    const addScript = (src: string, attributes?: Record<string, string>) => {
      const script = document.createElement('script');
      script.src = src;
      script.async = true;
      Object.entries(attributes ?? {}).forEach(([key, value]) => script.setAttribute(key, value));
      document.head.appendChild(script);
    };
    if (tags?.ga4) {
      w.dataLayer = w.dataLayer || [];
      w.gtag = function (...args: unknown[]) { w.dataLayer!.push(args); };
      w.gtag('js', new Date()); w.gtag('config', tags.ga4);
      addScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(tags.ga4)}`);
    }
    if (tags?.clarity) {
      w.clarity = w.clarity || Object.assign((...args: unknown[]) => {
        const clarity = w.clarity!;
        clarity.q = clarity.q || []; clarity.q.push(args);
      }, { q: [] as unknown[] });
      addScript(`https://www.clarity.ms/tag/${encodeURIComponent(tags.clarity)}`);
    }
    if (tags?.gtm) {
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
      addScript(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(tags.gtm)}`);
    }
    if (tags?.cloudflare) addScript('https://static.cloudflareinsights.com/beacon.min.js', { 'data-cf-beacon': JSON.stringify({ token: tags.cloudflare }) });
    if (tags?.plausible?.src && tags.plausible.domain) addScript(tags.plausible.src, { 'data-domain': tags.plausible.domain });
  }, []);
  return null;
}
