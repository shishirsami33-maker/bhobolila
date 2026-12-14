"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, Globe, Mail, MessageSquare } from "lucide-react";
import { siteConfig } from "@/config/site";
import { founders } from "@/data/team";
import { CollabMarquee } from "@/components/sections/CollabMarquee";
import { ClosingCTA } from "@/components/sections/ClosingCTA";

export function TeamClient() {
  return (
    <>
      <section className="bg-[#000000] text-[#F7EFDF] px-[var(--pad)] pt-32 pb-20 md:pt-40 md:pb-28">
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
            Team
          </p>
        </div>

        <h1 className="d mt-4 text-[clamp(48px,9.5vw,148px)]">
          The founders.
        </h1>
        <p className="mt-5 text-[18px] text-[#8d8676]">
          Different minds. One creative vision. Running Bhobolila Shango
          together.
        </p>

        {/* Only the 2 Founders */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-2">
          {founders.map((founder) => (
            <article
              key={founder.id}
              className="group border-2 border-[#F7EFDF]/25 bg-[#000000] flex flex-col transition-colors hover:border-[#D3302B]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden border-b-2 border-[#F7EFDF]/20 bg-[#111]">
                <Image
                  src={founder.photoSrc}
                  alt={`${founder.name} — ${founder.designation}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-8">
                <div className="space-y-2">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#D3302B]">
                    {founder.designation}
                  </span>
                  <h2 className="d text-3xl sm:text-5xl text-[#F7EFDF]">
                    {founder.name}
                  </h2>
                </div>

                <div className="space-y-4">
                  {/* Direct Contact Details if provided */}
                  {founder.whatsappDisplay ||
                  founder.email ||
                  founder.websiteDisplay ? (
                    <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-[#F7EFDF]/15 pt-4 text-sm font-semibold text-[#F7EFDF]">
                      {founder.whatsappHref && founder.whatsappDisplay ? (
                        <a
                          href={founder.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 hover:text-[#D3302B]"
                        >
                          <MessageSquare className="h-3.5 w-3.5 text-[#D3302B]" />
                          <span>{founder.whatsappDisplay}</span>
                        </a>
                      ) : null}

                      {founder.email ? (
                        <a
                          href={`mailto:${founder.email}`}
                          className="inline-flex items-center gap-1.5 hover:text-[#D3302B] break-all"
                        >
                          <Mail className="h-3.5 w-3.5 text-[#D3302B]" />
                          <span>{founder.email}</span>
                        </a>
                      ) : null}

                      {founder.websiteHref && founder.websiteDisplay ? (
                        <a
                          href={founder.websiteHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 hover:text-[#D3302B]"
                        >
                          <Globe className="h-3.5 w-3.5 text-[#D3302B]" />
                          <span>{founder.websiteDisplay}</span>
                        </a>
                      ) : null}
                    </div>
                  ) : null}

                  {/* Social Links */}
                  <div className="flex flex-wrap gap-2.5 pt-1">
                    <a
                      href={founder.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#F7EFDF]/30 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#F7EFDF] hover:border-[#D3302B] hover:bg-[#D3302B] transition-colors"
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={founder.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#F7EFDF]/30 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#F7EFDF] hover:border-[#D3302B] hover:bg-[#D3302B] transition-colors"
                    >
                      <span>Facebook</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={founder.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#F7EFDF]/30 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#F7EFDF] hover:border-[#D3302B] hover:bg-[#D3302B] transition-colors"
                    >
                      <span>Instagram</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CollabMarquee variant="paper" />

      <ClosingCTA />
    </>
  );
}
