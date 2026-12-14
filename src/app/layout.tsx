import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Suspense } from "react";
import Script from "next/script";
import { Nunito } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BottomNav } from "@/components/layout/BottomNav";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteAnalytics } from "@/components/analytics/SiteAnalytics";
import { WebVitalsReporter } from "@/components/analytics/WebVitalsReporter";
import { AdSenseLoader } from "@/components/ads/AdSenseLoader";
import { organizationSchema, websiteSchema } from "@/lib/seo";
import { ADSENSE_ACCOUNT_ID } from "@/lib/ads";
import "./globals.css";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://maohai.org";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "毛孩照護站 — 狗貓健康工具與飼養知識",
    template: "%s | 毛孩照護站",
  },
  description:
    "提供寵物年齡換算、體重追蹤、養寵花費試算、品種比較等免費工具，以及附來源的狗貓照護文章，幫助台灣毛孩家長做好日常照護。",
  keywords: [
    "寵物照護",
    "狗年齡換算",
    "貓年齡計算",
    "寵物疫苗",
    "狗飼料量",
    "貓熱量",
    "毛孩健康",
    "養狗",
    "養貓",
  ],
  authors: [{ name: "SterioCheng", url: `${SITE_URL}/about` }],
  openGraph: {
    type: "website",
    locale: "zh_TW",
    url: SITE_URL,
    siteName: "毛孩照護站",
    title: "毛孩照護站 — 狗貓健康工具與飼養知識",
    description:
      "提供寵物年齡換算、體重追蹤、養寵花費試算、品種比較等免費工具，以及附來源的狗貓照護文章。",
  },
  twitter: {
    card: "summary_large_image",
    title: "毛孩照護站",
    description: "狗貓健康工具與飼養知識",
  },
  verification: {
    google: "4cQ2afZzsQF5yaoFPSw0hVOO4D5A1Mj71YV3JYTg7gQ",
  },
  other: {
    "google-adsense-account": ADSENSE_ACCOUNT_ID,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
    types: {
      "application/rss+xml": [
        { url: "/feed.xml", title: "毛孩照護站 RSS 訂閱" },
      ],
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-TW"
      className={`${nunito.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col surface text-primary">
        <JsonLd data={organizationSchema()} />
        <JsonLd data={websiteSchema()} />
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config','${GA_ID}');`}
            </Script>
          </>
        )}
        <AdSenseLoader />
        <Suspense fallback={null}>
          <SiteAnalytics />
        </Suspense>
        {GA_ID && <WebVitalsReporter />}
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <BottomNav />
        <Analytics />
      </body>
    </html>
  );
}
