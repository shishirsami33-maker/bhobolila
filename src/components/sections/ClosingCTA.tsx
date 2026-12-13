"use client";

import React from "react";
import Link from "next/link";
import { useBookingModal } from "@/components/providers/BookingModalContext";

export function ClosingCTA() {
  const { openBooking } = useBookingModal();

  return (
    <section className="section-pad bg-[#000000] text-[#F7EFDF] pb-[clamp(48px,7vw,96px)]">
      <h2 className="d text-[clamp(48px,9.5vw,150px)]">
        Got a story
        <br />
        worth telling?
      </h2>

      <div className="mt-10 flex flex-wrap items-center gap-6">
        <button
          type="button"
          data-cursor
          onClick={() => openBooking()}
          className="pill-cta"
        >
          Book a free meeting
        </button>
        <Link
          href="/contact"
          className="text-base font-semibold text-[#8d8676] underline underline-offset-4 hover:text-[#F7EFDF]"
        >
          Or write to us →
        </Link>
      </div>
    </section>
  );
}
