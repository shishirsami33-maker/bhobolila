import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { ContactClient } from "@/components/contact/ContactClient";

const title = "Contact";
const description =
  "Contact Bhobolila Shango at Dhaka Cantonment, Dhaka 1206, Bangladesh. Call or WhatsApp +880 1315-349233 or email bhobolilashango@gmail.com.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `${title} | ${siteConfig.brand.name}`,
    description,
    url: `${siteConfig.brand.domain}/contact`,
    images: [{ url: siteConfig.seo.ogImage, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${siteConfig.brand.name}`,
    description,
    images: [siteConfig.seo.ogImage],
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
