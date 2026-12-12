"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { ADSENSE_ID } from "@/lib/ads";
import { isMonetizablePath } from "@/lib/content-policy";

export function AdSenseLoader() {
  const pathname = usePathname();
  // Internal search results are noindex and never carry ads.
  const isSearchPage = pathname === "/search" || pathname.startsWith("/search/");
  if (!ADSENSE_ID || isSearchPage || !isMonetizablePath(pathname)) return null;
  return (
    <Script
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_ID}`}
      crossOrigin="anonymous"
      strategy="afterInteractive"
    />
  );
}
