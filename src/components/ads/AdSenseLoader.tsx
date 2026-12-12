"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { ADSENSE_ID } from "@/lib/ads";
import { isMonetizablePath } from "@/lib/content-policy";

export function AdSenseLoader() {
  const pathname = usePathname();
  if (!ADSENSE_ID || !isMonetizablePath(pathname)) return null;
  return (
    <Script
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_ID}`}
      crossOrigin="anonymous"
      strategy="afterInteractive"
    />
  );
}
