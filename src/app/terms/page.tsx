import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Official Terms and Conditions for ${siteConfig.brand.name} (${siteConfig.contact.streetAddress}).`,
  alternates: { canonical: "/terms" },
  openGraph: {
    title: `Terms & Conditions | ${siteConfig.brand.name}`,
    description: `Official Terms and Conditions for ${siteConfig.brand.name}.`,
    url: `${siteConfig.brand.domain}/terms`,
  },
};

export default function TermsPage() {
  return (
    <section className="bg-[#000000] text-[#F7EFDF] px-[var(--pad)] pt-32 pb-24 md:pt-40 max-w-4xl">
      <p className="text-xs font-extrabold uppercase tracking-widest text-[#D3302B]">
        Legal · {siteConfig.brand.name}
      </p>
      <h1 className="d mt-3 text-[clamp(44px,7.5vw,108px)]">
        Terms &amp; Conditions
      </h1>
      <p className="mt-4 text-sm font-bold text-[#8d8676]">
        {siteConfig.contact.streetAddress} · Effective {siteConfig.brand.yearFounded}
      </p>

      <div className="mt-12 space-y-8 border-t-2 border-[#F7EFDF]/25 pt-8 text-base text-[#F7EFDF]/90">
        <div className="space-y-2">
          <h2 className="d text-2xl text-[#F7EFDF]">
            1. Intellectual Property &amp; Portfolio Works
          </h2>
          <p className="text-[#8d8676]">
            All trademarks, brand marks, films, scripts, edits, photographs, and
            audiovisual works showcased on {siteConfig.brand.domain} belong to{" "}
            {siteConfig.brand.name} or their respective commissioned clients and
            collaborators. Reproduction, re-uploading, or commercial reuse
            without prior written consent is prohibited.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="d text-2xl text-[#F7EFDF]">
            2. Inquiries &amp; Production Agreements
          </h2>
          <p className="text-[#8d8676]">
            Submitting a project brief or requesting a free introductory meeting
            does not establish a binding production commitment. All commissioned
            productions, budgets, shooting schedules, usage rights, and
            deliverables are governed by a separate written agreement signed by{" "}
            {siteConfig.brand.name} and the client.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="d text-2xl text-[#F7EFDF]">
            3. Client Materials &amp; Revisions
          </h2>
          <p className="text-[#8d8676]">
            Clients warrant that logos, audio, footage, or references supplied
            for production are cleared for use. Revision rounds and delivery
            timelines follow the project scope agreed prior to shoot or edit.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="d text-2xl text-[#F7EFDF]">
            4. Governing Law &amp; Contact
          </h2>
          <p className="text-[#8d8676]">
            These terms are governed by the laws of Bangladesh. For questions or
            licensing requests, contact{" "}
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="font-bold text-[#F7EFDF] underline decoration-[#D3302B]"
            >
              {siteConfig.contact.email}
            </a>{" "}
            or call {siteConfig.contact.phonePrimaryDisplay}.
          </p>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t-2 border-[#F7EFDF]/20">
        <Link
          href="/contact"
          className="text-sm font-bold uppercase tracking-wider underline hover:text-[#D3302B]"
        >
          ← Back to Contact
        </Link>
      </div>
    </section>
  );
}
