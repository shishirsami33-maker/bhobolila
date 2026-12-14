"use client";

import React, { Suspense, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useBookingModal } from "@/components/providers/BookingModalContext";
import { BookingInterface } from "@/components/booking/BookingInterface";

export function BookingModal() {
  const { isOpen, preselectedProjectType, closeBooking } = useBookingModal();

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeBooking();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeBooking]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-heading"
      onClick={closeBooking}
      className="fixed inset-0 z-[75] flex items-start justify-center overflow-y-auto bg-black/90 p-3 sm:p-6 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="my-auto w-full max-w-3xl max-h-[92svh] overflow-y-auto border-2 border-[#F7EFDF]/35 bg-[#000000] shadow-2xl"
      >
        {/* Top Studio Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b-2 border-[#F7EFDF]/20 bg-[#000000] px-5 py-4 sm:px-7">
          <div className="flex items-center gap-3">
            <Image
              src={siteConfig.brand.logo.trademarkSrc}
              alt={siteConfig.brand.logo.trademarkAlt}
              width={28}
              height={31}
              unoptimized
              className="h-7 w-auto object-contain"
            />
            <div>
              <h2
                id="booking-modal-heading"
                className="d text-2xl sm:text-3xl text-[#F7EFDF]"
              >
                Book a free meeting
              </h2>
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#D3302B]">
                30-Min Discovery Session · Dhaka (GMT+6)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/book"
              onClick={closeBooking}
              className="hidden sm:inline-flex items-center gap-1 rounded-full border border-[#F7EFDF]/30 px-3 py-1 text-xs font-bold text-[#F7EFDF] hover:border-[#D3302B] hover:text-[#D3302B]"
            >
              <span>Full page</span>
              <ArrowUpRight className="h-3 w-3" />
            </Link>
            <button
              type="button"
              aria-label="Close booking dialog"
              onClick={closeBooking}
              className="cursor-pointer rounded-full border border-[#F7EFDF]/25 p-1.5 text-[#F7EFDF] hover:border-[#D3302B] hover:bg-[#D3302B] transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-7">
          <Suspense
            fallback={
              <div className="py-10 text-xs text-[#8d8676]">Loading...</div>
            }
          >
            <BookingInterface
              key={preselectedProjectType || "default"}
              defaultProjectType={preselectedProjectType}
              onSuccess={closeBooking}
              compact
            />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
