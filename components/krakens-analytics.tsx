'use client';

import Script from 'next/script';

export function KrakensAnalytics() {
  return (
    <Script
      src="https://krakens.nesohq.org/krakens.js"
      strategy="afterInteractive"
      onLoad={() => {
        const key = process.env.NEXT_PUBLIC_KRAKENS_ANALYTICS_KEY;
        if (typeof window !== 'undefined' && (window as any).Krakens && key) {
          (window as any).Krakens.init(key);
        }
      }}
    />
  );
}
