'use client';

import Script from 'next/script';
import { useEffect, useState } from 'react';

// Google AdSense, loaded after hydration so it never blocks the first paint.
// Not in the 3D house (3d.bennyhinn.life), which has no ads. The house is
// told apart by its host, known only in the browser; the script loads after
// hydration anyway. (The house also hides anything AdSense places, see
// HouseLoader.)
export default function AdSenseScript() {
  const [inHouse, setInHouse] = useState(true);
  useEffect(() => setInHouse(window.location.hostname.startsWith('3d.')), []);
  if (inHouse) return null;
  return (
    <Script
      id="adsbygoogle-init"
      strategy="afterInteractive"
      crossOrigin="anonymous"
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4090506137434256"
    />
  );
}
