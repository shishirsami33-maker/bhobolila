"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { coreServices, supportingCapabilities } from "@/data/services";
import { useBookingModal } from "@/components/providers/BookingModalContext";
import { CollabMarquee } from "@/components/sections/CollabMarquee";
import { ClosingCTA } from "@/components/sections/ClosingCTA";

export function ServicesClient() {
  const { openBooking } = useBookingModal();

  return (
    <>
      <section className="bg-[#000000] text-[#F7EFDF] px-[var(--pad)] pt-32 pb-16 md:pt-40 md:pb-24">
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
            Services
          </p>
        </div>
        <h1 className="d mt-4 text-[clamp(48px,9.5vw,148px)]">
          What we make.
        </h1>
        <p className="mt-6 text-lg text-[#8d8676] max-w-[48ch]">
          Content creation and film production. Almost{" "}
          <span className="text-[#F7EFDF] font-semibold">
            {siteConfig.reachHighlights.facebookViews} Facebook
          </span>{" "}
          and{" "}
          <span className="text-[#F7EFDF] font-semibold">
            {siteConfig.reachHighlights.instagramViews} Instagram
          </span>{" "}
          views across productions in the last 6 months.
        </p>

        {/* Core Services */}
        <ul className="rows">
          {coreServices.map((service) => (
            <li
              key={service.slug}
              id={service.slug}
              tabIndex={0}
              data-cursor
              onClick={() => openBooking(service.title)}
            >
              <div>
                <span className="text-xs font-mono text-[#D3302B] block mb-2">
                  {service.number}
                </span>
                <h2 className="d">{service.title}</h2>
              </div>
              <div className="space-y-3">
                <p>{service.shortDescription}</p>
                <div className="flex flex-wrap gap-2">
                  {service.deliverableFormats.map((fmt) => (
                    <span
                      key={fmt}
                      className="rounded-full border border-current/30 px-3 py-0.5 text-xs"
                    >
                      {fmt}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={() => openBooking()}
            className="pill-cta"
            data-cursor
          >
            Book a free meeting
          </button>
          <Link
            href="/portfolio"
            className="text-sm font-semibold underline underline-offset-4 text-[#F7EFDF] hover:text-[#D3302B]"
          >
            See selected work →
          </Link>
        </div>
      </section>

      {/* Supporting Capabilities (#F7EFDF) */}
      <section
        id="capabilities"
        className="section-pad bg-[#F7EFDF] text-[#000000]"
      >
        <h2 className="d text-[clamp(44px,8vw,116px)]">Supporting craft</h2>
        <p className="mt-4 text-[18px] text-[#000000]/75">
          Available standalone or as part of a full production.
        </p>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t-2 border-l-2 border-[#000000]">
          {supportingCapabilities.map((cap) => (
            <div
              key={cap.name}
              className="border-r-2 border-b-2 border-[#000000] p-6 flex flex-col justify-between gap-8 hover:bg-[#D3302B] hover:text-[#F7EFDF] transition-colors"
            >
              <span className="font-mono text-xs opacity-60">{cap.index}</span>
              <h3 className="d text-2xl sm:text-3xl">{cap.name}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Collaborations logo marquee */}
      <CollabMarquee variant="ink" />

      <ClosingCTA />
    </>
  );
}
