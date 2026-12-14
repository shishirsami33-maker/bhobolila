"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useBookingModal } from "@/components/providers/BookingModalContext";

export function Footer() {
  const { openBooking } = useBookingModal();

  return (
    <footer className="bg-[#000000] text-[#F7EFDF] border-t-4 border-[#F7EFDF] px-[var(--pad)] py-16 md:py-24">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 pb-12 border-b-2 border-[#F7EFDF]/25">
        {/* Bold Brand Block */}
        <div className="lg:col-span-5 space-y-5">
          <div className="flex items-center gap-4">
            <Image
              src={siteConfig.brand.logo.trademarkSrc}
              alt={siteConfig.brand.logo.trademarkAlt}
              width={56}
              height={62}
              unoptimized
              className="h-14 w-auto object-contain"
            />
            <div>
              <p className="d text-3xl sm:text-4xl text-[#F7EFDF]">
                {siteConfig.brand.name}
              </p>
              <p className="text-base font-bold text-[#D3302B]">
                {siteConfig.brand.bengaliName} · {siteConfig.brand.motto}
              </p>
            </div>
          </div>

          <p className="text-lg font-bold text-[#F7EFDF]/90">
            {siteConfig.brand.philosophy}
          </p>

          <button
            type="button"
            onClick={() => openBooking()}
            className="cursor-pointer rounded-full bg-[#D3302B] px-6 py-3 text-sm font-extrabold uppercase tracking-wider text-[#F7EFDF] hover:bg-[#F7EFDF] hover:text-[#000000] transition-colors"
          >
            Book a Free Meeting
          </button>
        </div>

        {/* Bold Contact Info */}
        <div className="lg:col-span-4 space-y-4">
          <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#D3302B]">
            Studio Contact
          </h3>
          <div className="space-y-3 text-base sm:text-lg font-bold text-[#F7EFDF]">
            <p>{siteConfig.contact.streetAddress}</p>
            <p>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="underline decoration-[#D3302B] decoration-2 underline-offset-4 hover:text-[#D3302B] break-all"
              >
                {siteConfig.contact.email}
              </a>
            </p>
            <p>
              Call / WhatsApp:{" "}
              <a
                href={siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#D3302B] decoration-2 underline-offset-4 hover:text-[#D3302B]"
              >
                {siteConfig.contact.phonePrimaryDisplay}
              </a>
            </p>
            <p>
              <a
                href={siteConfig.contact.website}
                className="hover:text-[#D3302B]"
              >
                bhobolilashango.com
              </a>
            </p>
          </div>
        </div>

        {/* Bold Navigation + Social */}
        <div className="lg:col-span-3 grid grid-cols-2 gap-8">
          <div className="space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#D3302B]">
              Navigate
            </h3>
            <ul className="space-y-2.5 text-base font-bold">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#D3302B]">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/book" className="hover:text-[#D3302B]">
                  Book Meeting
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#D3302B]">
              Follow
            </h3>
            <ul className="space-y-2.5 text-base font-bold">
              {siteConfig.socialLinks
                .filter((s) => s.url)
                .map((s) => (
                  <li key={s.id}>
                    <a
                      href={s.url!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#D3302B]"
                    >
                      <span>{s.label}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Copyright Bar — Bold & Clear */}
      <div className="pt-8 flex flex-wrap items-center justify-between gap-4 text-sm sm:text-base font-bold">
        <p className="text-[#F7EFDF]">
          © {siteConfig.brand.yearFounded} Bhobolila Shango. All Rights Reserved.
        </p>

        <div className="flex flex-wrap items-center gap-6">
          <Link
            href="/terms"
            className="text-[#F7EFDF] underline decoration-[#D3302B] decoration-2 underline-offset-4 hover:text-[#D3302B]"
          >
            Terms &amp; Conditions
          </Link>
          <Link
            href="/privacy"
            className="text-[#F7EFDF] underline decoration-[#F7EFDF]/40 underline-offset-4 hover:text-[#D3302B]"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
