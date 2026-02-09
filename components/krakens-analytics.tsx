'use client';

import Script from 'next/script';

export function KrakensAnalytics() {
  return (
    <Script
      src="https://krakens.nesohq.org/krakens.js"
      strategy="afterInteractive"
      onLoad={() => {
        if (typeof window !== 'undefined' && (window as any).Krakens) {
          (window as any).Krakens.init('hrd_71ed6609c6b131e0603597472381a12095d53fd282fe6bbe963c7857a19304ff');
        }
      }}
    />
  );
}
