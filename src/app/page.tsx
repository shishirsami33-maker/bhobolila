import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { HomeClient } from "@/components/home/HomeClient";

export const metadata: Metadata = {
  title: siteConfig.seo.defaultTitle,
  description: siteConfig.seo.description,
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return <HomeClient />;
}
