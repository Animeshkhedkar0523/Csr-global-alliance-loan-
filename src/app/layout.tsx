import type { Metadata } from "next";
import Script from "next/script";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import "@fontsource/noto-sans-kannada/400.css";
import "@fontsource/noto-sans-kannada/500.css";
import "@fontsource/noto-sans-kannada/700.css";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { ApplyModalProvider } from "@/context/ApplyModalContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import GlobalOverlays from "@/components/GlobalOverlays";
import { getSiteUrl } from "@/lib/siteUrl";

const siteUrl = getSiteUrl();
const isDemoMode = process.env.NEXT_PUBLIC_SITE_MODE === "demo";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...(isDemoMode ? { robots: { index: false, follow: false } } : {}),
  title: {
    default: "Construction Equipment Loan in Kolar & Bengaluru | CSR Global Alliance",
    template: "%s | CSR Global Alliance",
  },
  description:
    "CSR Global Alliance is a trusted loan facilitation & DSA agency in Kolar and Bengaluru helping contractors, fleet owners, farmers & MSMEs secure Construction Equipment, JCB, Commercial Vehicle, Business & Property Loans.",
  keywords: [
    "JCB loan Kolar",
    "construction equipment loan Bengaluru",
    "excavator finance Karnataka",
    "used JCB loan",
    "business loan Kolar",
    "loan agency Bengaluru",
    "CSR Global Alliance",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "CSR Global Alliance",
    title: "CSR Global Alliance | Trusted Loan Partner in Kolar & Bengaluru",
    description:
      "Finance for JCBs, excavators, cranes, tippers, tractors, MSMEs & homes across Kolar and Bengaluru. Zero upfront fees.",
    images: [{ url: "/images/hero-excavator.webp", width: 1200, height: 630, alt: "CSR Global Alliance Construction Equipment Loans" }],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

const LOCAL_BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FinancialService",
  name: "CSR Global Alliance",
  description:
    "Loan facilitation and DSA advisory agency in Kolar and Bengaluru for construction equipment, commercial vehicles, tractors, MSME business loans, and property loans.",
  telephone: "+91-70191-69994",
  email: "loans@csrglobalalliance.in",
  url: siteUrl,
  areaServed: ["Kolar", "Bengaluru", "Karnataka"],
  openingHours: "Mo-Sa 09:30-18:30",
  location: [
    {
      "@type": "Place",
      name: "CSR Global Alliance – Kolar Head Office",
      address: {
        "@type": "PostalAddress",
        streetAddress: "MB Road (NH-75), Near Clock Tower Circle",
        addressLocality: "Kolar",
        addressRegion: "Karnataka",
        postalCode: "563101",
        addressCountry: "IN",
      },
    },
    {
      "@type": "Place",
      name: "CSR Global Alliance – Bengaluru Branch",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Outer Ring Road / KR Puram Corridor, East Bengaluru",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        postalCode: "560036",
        addressCountry: "IN",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;

  return (
    <html lang="en">
      <head>
        <link rel="preload" as="image" href="/images/hero-excavator.webp" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(LOCAL_BUSINESS_SCHEMA) }}
        />
      </head>
      <body className="min-h-screen bg-white text-[#4B5563] antialiased selection:bg-[#F4A300]/30 selection:text-[#0B2545]">
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
            </Script>
          </>
        )}
        {metaPixelId && (
          <Script id="meta-pixel-init" strategy="afterInteractive">
            {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${metaPixelId}');fbq('track','PageView');`}
          </Script>
        )}

        <LanguageProvider>
          <ApplyModalProvider>
            <Navbar />
            <main>{children}</main>
            <Footer />
            <FloatingActions />
            <GlobalOverlays />
          </ApplyModalProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
