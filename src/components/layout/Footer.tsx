"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { useBookingModal } from "@/components/providers/BookingModalContext";

export function Footer() {
  const { openBooking } = useBookingModal();

  return (
    <footer className="bg-[#000000] text-[#8d8676] border-t-2 border-[#222222] px-[var(--pad)] py-10 text-sm">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <Image
              src={siteConfig.brand.logo.trademarkSrc}
              alt={siteConfig.brand.logo.trademarkAlt}
              width={40}
              height={44}
              unoptimized
              className="h-9 w-auto object-contain"
            />
            <p className="d text-2xl text-[#F7EFDF]">
              {siteConfig.brand.name}{" "}
              <span className="font-normal text-lg text-[#8d8676]">
                ({siteConfig.brand.bengaliName})
              </span>
            </p>
          </div>
          <p className="text-[#F7EFDF]">
            {siteConfig.brand.motto} {siteConfig.brand.philosophy}
          </p>
          <p className="text-xs">
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="hover:text-[#F7EFDF]"
            >
              {siteConfig.contact.email}
            </a>{" "}
            ·{" "}
            <a
              href={siteConfig.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F7EFDF]"
            >
              WhatsApp {siteConfig.contact.whatsappDisplay}
            </a>{" "}
            · {siteConfig.contact.phonePrimaryDisplay} ·{" "}
            {siteConfig.contact.phoneSecondaryDisplay} ·{" "}
            {siteConfig.contact.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[#F7EFDF]">
          <Link href="/" className="hover:text-[#D3302B]">
            Home
          </Link>
          <Link href="/services" className="hover:text-[#D3302B]">
            Services
          </Link>
          <Link href="/portfolio" className="hover:text-[#D3302B]">
            Portfolio
          </Link>
          <Link href="/team" className="hover:text-[#D3302B]">
            Team
          </Link>
          <Link href="/contact" className="hover:text-[#D3302B]">
            Contact
          </Link>
          <button
            type="button"
            onClick={() => openBooking()}
            className="cursor-pointer text-[#D3302B] font-semibold hover:underline"
          >
            Book a Free Meeting
          </button>
        </div>
      </div>

      <div className="mt-8 pt-5 border-t border-[#222222] flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex flex-wrap items-center gap-5">
          {siteConfig.socialLinks.map((s) =>
            s.url ? (
              <a
                key={s.id}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F7EFDF] hover:text-[#D3302B]"
              >
                {s.label}
              </a>
            ) : (
              <span key={s.id} className="text-[#8d8676]/60">
                {s.label}
              </span>
            )
          )}
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <Link href="/privacy" className="hover:text-[#F7EFDF]">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-[#F7EFDF]">
            Terms
          </Link>
          <span>© {siteConfig.brand.yearFounded} Bhobolila Shango</span>
        </div>
      </div>
    </footer>
  );
}
