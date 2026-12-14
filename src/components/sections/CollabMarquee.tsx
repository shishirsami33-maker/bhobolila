"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { pastCollaborations } from "@/data/collaborations";

export function CollabMarquee({
  variant = "paper",
}: {
  variant?: "paper" | "ink";
}) {
  const bg = variant === "paper" ? "bg-[#F7EFDF] text-[#000000]" : "bg-[#000000] text-[#F7EFDF]";
  const border =
    variant === "paper" ? "border-y-2 border-[#000000]" : "border-y-2 border-[#F7EFDF]/20";
  const tileBg =
    variant === "paper"
      ? "bg-white border-2 border-[#000000]"
      : "bg-white border-2 border-[#F7EFDF]/25";

  return (
    <div className={`overflow-hidden py-6 ${bg} ${border}`}>
      <div className="px-[var(--pad)] mb-4 flex items-center justify-between gap-4">
        <span className="text-xs font-extrabold uppercase tracking-widest text-[#D3302B]">
          Past Collaborations
        </span>
        <Link
          href="/portfolio#past-collaborations"
          className="text-xs font-bold uppercase tracking-wider underline underline-offset-4 hover:text-[#D3302B]"
        >
          All partners →
        </Link>
      </div>

      <div className="overflow-hidden whitespace-nowrap">
        <div className="collab-track inline-flex items-center gap-6 pr-6">
          {[...pastCollaborations, ...pastCollaborations].map((partner, idx) => (
            <div
              key={`${partner.id}-${idx}`}
              className={`inline-flex h-20 w-36 shrink-0 items-center justify-center p-3 transition-transform hover:scale-105 ${tileBg}`}
              title={partner.name}
            >
              <Image
                src={partner.logoSrc}
                alt={partner.name}
                width={120}
                height={60}
                className="max-h-14 w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
