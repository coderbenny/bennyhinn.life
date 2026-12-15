'use client';

import Script from 'next/script';
import { useEffect, useState } from 'react';

// Cloudflare Web Analytics: counts visits without cookies and without
// collecting personal data. Loaded once the page is idle, so it never slows
// the house or the first paint. Only on the live site, so local runs and
// Vercel previews aren't counted.
const TOKEN = '67ccbb1dcd77442d8b27659df0e5e750';

export default function CloudflareAnalytics() {
  const [live, setLive] = useState(false);
  useEffect(() => {
    setLive(/(^|\.)bennyhinn\.life$/.test(window.location.hostname));
  }, []);
  if (!live) return null;
  return (
    <Script
      id="cf-web-analytics"
      strategy="lazyOnload"
      src="https://static.cloudflareinsights.com/beacon.min.js"
      data-cf-beacon={JSON.stringify({ token: TOKEN })}
    />
  );
}
