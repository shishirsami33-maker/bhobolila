import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { ServicesClient } from "@/components/services/ServicesClient";

const title = "Services";
const description =
  "Short-Form Video & Reels, Short Film Production, Documentary & Storytelling, Screenwriting, and 10 supporting filmmaking capabilities by Bhobolila Shango.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  openGraph: {
    title: `${title} | ${siteConfig.brand.name}`,
    description,
    url: `${siteConfig.brand.domain}/services`,
    images: [{ url: siteConfig.seo.ogImage, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${siteConfig.brand.name}`,
    description,
    images: [siteConfig.seo.ogImage],
  },
};

export default function ServicesPage() {
  return <ServicesClient />;
}
