import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { BookingInterface } from "@/components/booking/BookingInterface";

const title = "Book a Free Meeting";
const description =
  "Schedule a free 30-minute introductory film & content production consultation with Bhobolila Shango in Bangladesh Standard Time (GMT+6).";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/book" },
  openGraph: {
    title: `${title} | ${siteConfig.brand.name}`,
    description,
    url: `${siteConfig.brand.domain}/book`,
    images: [{ url: siteConfig.seo.ogImage, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${siteConfig.brand.name}`,
    description,
    images: [siteConfig.seo.ogImage],
  },
};

export default function BookMeetingPage() {
  return (
    <section className="bg-[#000000] text-[#F7EFDF] px-[var(--pad)] pt-32 pb-24 md:pt-40">
      <div className="flex items-center gap-2.5">
        <Image
          src={siteConfig.brand.logo.trademarkSrc}
          alt={siteConfig.brand.logo.trademarkAlt}
          width={24}
          height={27}
          unoptimized
          className="h-6 w-auto object-contain"
        />
        <p className="text-xs font-semibold uppercase tracking-widest text-[#D3302B]">
          {siteConfig.booking.meetingDurationMinutes} min · Bangladesh Time
        </p>
      </div>
      <h1 className="d mt-4 text-[clamp(44px,9vw,144px)]">
        Book a free
        <br />
        meeting.
      </h1>
      <p className="mt-5 text-[18px] text-[#8d8676]">
        Tell us what you want to make.
      </p>

      <div className="mt-12 max-w-3xl border-2 border-[#F7EFDF]/25 p-6 sm:p-8">
        <Suspense
          fallback={<div className="py-10 text-xs text-[#8d8676]">Loading...</div>}
        >
          <BookingInterface />
        </Suspense>
      </div>
    </section>
  );
}
