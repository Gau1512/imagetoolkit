import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "ImgToolkit — Free Online Image Tools | Compress, Convert, Resize",
    template: "%s | ImgToolkit",
  },
  description:
    "Free online image tools to compress, convert, resize images and create PDFs. Fast, secure, and works in your browser.",
  metadataBase: new URL("https://imgtoolkit.in"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "ImgToolkit",
    url: "https://imgtoolkit.in",
    title: "ImgToolkit — Free Online Image Tools",
    description:
      "Compress, convert, resize images and create PDFs online for free.",
    images: [
      {
        url: "/og-image.png", // ensure this exists in public folder
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ImgToolkit — Free Online Image Tools",
    description:
      "Compress, convert, resize images and create PDFs online for free.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-gradient-main">

        {/* ✅ Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-RJ4G1PPTQ7"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-RJ4G1PPTQ7');
          `}
        </Script>

        {/* ✅ Google AdSense */}
        <Script
          async
          strategy="afterInteractive"
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3985111019740533"
          crossOrigin="anonymous"
        />

        {/* ✅ Schema (SEO boost) */}
        <Script id="schema" type="application/ld+json" strategy="afterInteractive">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "ImgToolkit",
            url: "https://imgtoolkit.in",
          })}
        </Script>

        <Navbar />
        <main className="flex-1 relative z-10">{children}</main>
        <Footer />

      </body>
    </html>
  );
}