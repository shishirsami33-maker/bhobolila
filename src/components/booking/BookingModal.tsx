"use client";

import React, { Suspense, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { X } from "lucide-react";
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
      className="fixed inset-0 z-[75] flex items-start justify-center overflow-y-auto bg-black/90 p-4 sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="my-auto w-full max-w-2xl max-h-[92svh] overflow-y-auto border-2 border-[#F7EFDF]/25 bg-[#000000]"
      >
        <div className="flex items-center justify-between border-b border-[#F7EFDF]/15 px-6 py-4">
          <div className="flex items-center gap-3">
            <Image
              src={siteConfig.brand.logo.trademarkSrc}
              alt={siteConfig.brand.logo.trademarkAlt}
              width={26}
              height={29}
              unoptimized
              className="h-6 w-auto object-contain"
            />
            <h2
              id="booking-modal-heading"
              className="d text-2xl sm:text-3xl text-[#F7EFDF]"
            >
              Book a free meeting
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/book"
              onClick={closeBooking}
              className="text-xs underline text-[#8d8676] hover:text-[#F7EFDF]"
            >
              Full page
            </Link>
            <button
              type="button"
              aria-label="Close booking dialog"
              onClick={closeBooking}
              className="cursor-pointer p-1 text-[#F7EFDF] hover:text-[#D3302B]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="p-6">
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
