import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { PortfolioClient } from "@/components/portfolio/PortfolioClient";

const title = "Portfolio & Past Collaborations";
const description =
  "Watch films and campaigns produced by Bhobolila Shango for bKash, BRAC, Walton, Xiaomi, Cha & Chill, Prefine, and more. Almost 60M+ Facebook and 30M+ Instagram views in the last 6 months.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/portfolio" },
  openGraph: {
    title: `${title} | ${siteConfig.brand.name}`,
    description,
    url: `${siteConfig.brand.domain}/portfolio`,
    images: [{ url: siteConfig.seo.ogImage, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${siteConfig.brand.name}`,
    description,
    images: [siteConfig.seo.ogImage],
  },
};

export default function PortfolioPage() {
  return <PortfolioClient />;
}
