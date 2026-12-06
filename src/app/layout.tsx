import "./globals.css";
import { DocShell } from "@/components/layout/doc-shell";
import { APP_URL } from "@/lib/constant";
import type { Metadata } from "next";
import GoogleAnalytics from "@/components/googleanalytics";
import GoogleAdsense from "@/components/googleAdsense";

export const metadata: Metadata = {
  title: "Monster Hunter API",
  description:
    "All the monster hunter data you'll ever need in one place, easily accessible through a modern free open-source RESTful API. Check out the docs!",
  keywords:
    "モンスターハンター, データ, API, RESTful, オープンソース, モダン, 簡単アクセス",
  authors: [{ name: "TaviNikkiy Team" }],
  creator: "MH API",
  publisher: "MH API",
  metadataBase: new URL(APP_URL),
  alternates: {
    canonical: "/",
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
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: APP_URL,
    siteName: "MH-API",
    title: "Monster Hunter API",
    description:
      "All the monster hunter data you'll ever need in one place, easily accessible through a modern free open-source RESTful API. Check out the docs!",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Monster Hunter API",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Monster Hunter API",
    description:
      "All the monster hunter data you'll ever need in one place, easily accessible through a modern free open-source RESTful API. Check out the docs!",
    images: ["/og-image.png"],
    creator: "@o_ga09",
    site: "@o_ga09",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      {
        url: "/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: "/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/manifest.json",
};

// 初回描画前に保存済みテーマを反映してちらつきを防ぐ（未設定なら OS 設定に従う）
const themeInit = `try{var t=localStorage.getItem("mh-theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body className="antialiased">
        <DocShell>{children}</DocShell>
      </body>
      <GoogleAnalytics />
      <GoogleAdsense />
    </html>
  );
}
