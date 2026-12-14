import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { TeamClient } from "@/components/team/TeamClient";

const title = "Founders & Team";
const description =
  "Meet Md Shahriar Shishir Sami (Founder & CEO) and Pial Mahmud (Co-Founder & Chief Creative Director) leading Bhobolila Shango in Dhaka, Bangladesh.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/team" },
  openGraph: {
    title: `${title} | ${siteConfig.brand.name}`,
    description,
    url: `${siteConfig.brand.domain}/team`,
    images: [{ url: siteConfig.seo.ogImage, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${siteConfig.brand.name}`,
    description,
    images: [siteConfig.seo.ogImage],
  },
};

export default function TeamPage() {
  return <TeamClient />;
}
