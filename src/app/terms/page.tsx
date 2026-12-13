import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and Conditions for ${siteConfig.brand.name}.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <section className="bg-[#000000] text-[#F7EFDF] px-[var(--pad)] pt-32 pb-24 md:pt-40 max-w-3xl">
      <h1 className="d text-[clamp(40px,7vw,96px)]">Terms &amp; conditions</h1>
      <div className="mt-8 space-y-5 text-base text-[#8d8676]">
        <p>
          All original logos, films, scripts and visual materials on{" "}
          {siteConfig.brand.domain} belong to {siteConfig.brand.name} or its
          collaborators.
        </p>
        <p>
          Booking requests and inquiries do not constitute a binding production
          contract; commissioned productions are governed by separate written
          agreements.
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
