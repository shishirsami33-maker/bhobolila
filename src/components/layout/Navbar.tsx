"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useBookingModal } from "@/components/providers/BookingModalContext";

export function Navbar() {
  const pathname = usePathname();
  const { openBooking } = useBookingModal();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const mobileOpen = openPath === pathname;

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPath(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between px-[var(--pad)] py-4"
        style={{ paddingTop: "max(16px, env(safe-area-inset-top, 16px))" }}
      >
        {/* Left Brand Lockup with Trademark Icon (true colors preserved) */}
        <Link
          href="/"
          className="pointer-events-auto inline-flex items-center gap-2.5 rounded-full border border-[#F7EFDF]/20 bg-[#000000]/90 px-3.5 py-1.5 text-[#F7EFDF] no-underline transition-transform hover:scale-[1.02]"
        >
          <Image
            src={siteConfig.brand.logo.trademarkSrc}
            alt={siteConfig.brand.logo.trademarkAlt}
            width={28}
            height={31}
            priority
            unoptimized
            className="h-6 w-auto object-contain"
          />
          <span className="d text-[19px] tracking-[-0.02em]">
            Bhobolila Shango
          </span>
        </Link>

        {/* Desktop links — Home before Services, minimal floating nav */}
        <nav
          aria-label="Primary Navigation"
          className="pointer-events-auto hidden md:flex items-center gap-[clamp(14px,2.4vw,30px)] text-[16px] font-semibold text-white mix-blend-difference"
        >
          {siteConfig.navigation.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`no-underline hover:underline underline-offset-[5px] ${
                  active ? "underline" : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() => openBooking()}
            className="cursor-pointer rounded-full border-2 border-white px-4 py-1.5 text-[14px] font-bold hover:bg-white hover:text-black transition-colors"
          >
            Book a meeting
          </button>
        </nav>

        {/* Mobile controls */}
        <div className="pointer-events-auto flex md:hidden items-center gap-2.5">
          <button
            type="button"
            onClick={() => openBooking()}
            className="rounded-full border border-[#F7EFDF]/35 bg-[#000000]/90 px-3 py-1.5 text-[12px] font-bold text-[#F7EFDF]"
          >
            Book
          </button>
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setOpenPath(mobileOpen ? null : pathname)}
            className="rounded-full border border-[#F7EFDF]/25 bg-[#000000]/90 p-2 text-[#F7EFDF]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-40 flex flex-col justify-between bg-[#000000] px-[var(--pad)] pt-24 pb-10 md:hidden overflow-y-auto">
          <div className="flex flex-col border-t-2 border-[#F7EFDF]">
            {siteConfig.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpenPath(null)}
                className="d border-b-2 border-[#F7EFDF] py-5 text-4xl text-[#F7EFDF] no-underline hover:bg-[#D3302B] hover:px-3 transition-all"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="pt-8 space-y-4">
            <button
              type="button"
              onClick={() => {
                setOpenPath(null);
                openBooking();
              }}
              className="pill-cta w-full justify-center"
            >
              Book a free meeting
            </button>
            <div className="flex items-center gap-3">
              <Image
                src={siteConfig.brand.logo.trademarkSrc}
                alt={siteConfig.brand.logo.trademarkAlt}
                width={26}
                height={29}
                unoptimized
                className="h-6 w-auto object-contain"
              />
              <p className="text-sm text-[#8d8676]">
                {siteConfig.contact.email} · {siteConfig.contact.whatsappDisplay}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
