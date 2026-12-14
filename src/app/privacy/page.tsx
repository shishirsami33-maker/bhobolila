import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

const title = "Privacy Policy";
const description = `Privacy Policy for ${siteConfig.brand.name} (${siteConfig.contact.streetAddress}).`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: `${title} | ${siteConfig.brand.name}`,
    description,
    url: `${siteConfig.brand.domain}/privacy`,
    images: [{ url: siteConfig.seo.ogImage, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${siteConfig.brand.name}`,
    description,
    images: [siteConfig.seo.ogImage],
  },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-[#000000] text-[#F7EFDF] px-[var(--pad)] pt-32 pb-24 md:pt-40 max-w-3xl">
      <h1 className="d text-[clamp(40px,7vw,96px)]">Privacy policy</h1>
      <div className="mt-8 space-y-5 text-base text-[#8d8676]">
        <p>
          {siteConfig.brand.name} uses information submitted via our contact and
          booking forms solely to respond to inquiries and schedule meetings.
        </p>
        <p>
          We never sell or share your details with third-party marketers.
          Embedded YouTube videos or external schedulers follow their own
          privacy terms.
        </p>
        <p>
          Questions:{" "}
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="text-[#F7EFDF] underline"
          >
            {siteConfig.contact.email}
          </a>
        </p>
      </div>
    </section>
  );
}
