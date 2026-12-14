import type { Metadata, Viewport } from "next";
import { Anek_Bangla, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { founders } from "@/data/team";
import {
  CinemaMotionProvider,
  CustomCursor,
} from "@/components/motion/CinematicMotion";
import { BookingModalProvider } from "@/components/providers/BookingModalContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BookingModal } from "@/components/booking/BookingModal";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  display: "swap",
});

const anekBangla = Anek_Bangla({
  variable: "--font-anek",
  subsets: ["bengali", "latin"],
  axes: ["wdth"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.brand.domain),
  title: {
    default: siteConfig.seo.defaultTitle,
    template: siteConfig.seo.titleTemplate,
  },
  description: siteConfig.seo.description,
  applicationName: siteConfig.brand.name,
  authors: founders.map((f) => ({ name: f.name, url: f.websiteHref || f.linkedin })),
  creator: siteConfig.brand.name,
  publisher: siteConfig.brand.name,
  category: "Film & Video Production",
  keywords: [
    "Bhobolila Shango",
    "ভবলীলা সাঙ্গ",
    "Bhobolila Sangho",
    "Creative Production House Bangladesh",
    "Film Production House Dhaka",
    "Independent Film Studio Bangladesh",
    "Commercial Video Production Dhaka",
    "Short Film Production Bangladesh",
    "Documentary Filmmaking Bangladesh",
    "Reels & Digital Video Production",
    "Md Shahriar Shishir Sami",
    "Pial Mahmud",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "any" },
      { url: "/favicon-16x16.png?v=2", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png?v=2", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png?v=2", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.brand.domain,
    siteName: siteConfig.brand.name,
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.description,
    images: [
      {
        url: siteConfig.seo.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.brand.name} — ${siteConfig.brand.motto}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.description,
    images: [siteConfig.seo.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProductionCompany",
    name: siteConfig.brand.name,
    alternateName: siteConfig.brand.bengaliName,
    url: siteConfig.brand.domain,
    logo: `${siteConfig.brand.domain}${siteConfig.brand.logo.originalSrc}`,
    image: `${siteConfig.brand.domain}${siteConfig.seo.ogImage}`,
    description: siteConfig.seo.description,
    slogan: siteConfig.brand.motto,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phonePrimaryDisplay,
    founders: founders.map((f) => ({
      "@type": "Person",
      name: f.name,
      jobTitle: f.designation,
      sameAs: [f.linkedin, f.facebook, f.instagram],
    })),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Dhaka Cantonment",
      addressLocality: "Dhaka",
      postalCode: "1206",
      addressCountry: "BD",
    },
    sameAs: siteConfig.socialLinks.map((s) => s.url).filter(Boolean),
  };

  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${anekBangla.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#000000] text-[#F7EFDF]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-[#D3302B] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:uppercase focus:text-[#F7EFDF]"
        >
          Skip to content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />

        <CinemaMotionProvider>
          <BookingModalProvider>
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
            <BookingModal />
            <CustomCursor />
          </BookingModalProvider>
        </CinemaMotionProvider>
      </body>
    </html>
  );
}
