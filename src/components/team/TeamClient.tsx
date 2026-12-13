"use client";

import React from "react";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import {
  associateNetworkDisciplines,
  TeamMember,
  teamMembers,
} from "@/data/team";
import { ClosingCTA } from "@/components/sections/ClosingCTA";

function MemberCard({ member }: { member: TeamMember }) {
  return (
    <article className="border-2 border-[#F7EFDF]/20 bg-[#000000] flex flex-col">
      <div className="relative aspect-[3/4] w-full overflow-hidden border-b border-[#F7EFDF]/20 bg-[#0d0d0d]">
        {member.photoSrc ? (
          <Image
            src={member.photoSrc}
            alt={`${member.name} — ${member.designation}`}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover grayscale hover:grayscale-0 transition-all duration-500"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center gap-3 text-[#8d8676]">
            <Image
              src={siteConfig.brand.logo.trademarkSrc}
              alt={siteConfig.brand.logo.trademarkAlt}
              width={56}
              height={62}
              unoptimized
              className="h-14 w-auto object-contain opacity-65"
            />
            <span className="text-xs uppercase tracking-wider">
              Photo Pending
            </span>
          </div>
        )}
      </div>

      <div className="p-5 space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-[#D3302B]">
          {member.designation}
        </p>
        <h3 className="d text-2xl sm:text-3xl text-[#F7EFDF]">{member.name}</h3>
        <p className="text-sm text-[#8d8676]">{member.bio}</p>
      </div>
    </article>
  );
}

export function TeamClient() {
  const founders = teamMembers.filter((m) => m.group === "founders");
  const coreTeam = teamMembers.filter((m) => m.group === "core");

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
            Team
          </p>
        </div>
        <h1 className="d mt-4 text-[clamp(48px,9.5vw,148px)]">
          Different minds.
          <br />
          One vision.
        </h1>
        <p className="mt-5 text-[18px] text-[#8d8676]">
          Edit names, photos and bios centrally in{" "}
          <code className="text-[#F7EFDF]">src/data/team.ts</code>.
        </p>

        {/* Founders */}
        <div className="mt-16 space-y-6">
          <h2 className="d text-3xl sm:text-5xl">Founders</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:max-w-4xl">
            {founders.map((m) => (
              <MemberCard key={m.id} member={m} />
            ))}
          </div>
        </div>

        {/* Core Team */}
        <div className="mt-20 space-y-6">
          <h2 className="d text-3xl sm:text-5xl">Core team</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {coreTeam.map((m) => (
              <MemberCard key={m.id} member={m} />
            ))}
          </div>
        </div>
      </section>

      {/* Associate Creator Network (#F7EFDF) */}
      <section className="section-pad bg-[#F7EFDF] text-[#000000]">
        <h2 className="d text-[clamp(44px,8vw,116px)]">
          Associate creator network
        </h2>
        <p className="mt-4 text-[18px] text-[#000000]/75">
          Independent artists across Bangladesh brought together per project.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          {associateNetworkDisciplines.map((d, i) => (
            <span
              key={d}
              className={`rounded-full px-5 py-2.5 text-sm font-bold ${
                i % 3 === 0
                  ? "bg-[#000000] text-[#F7EFDF]"
                  : i % 3 === 1
                  ? "bg-[#D3302B] text-[#F7EFDF]"
                  : "border-2 border-[#000000] text-[#000000]"
              }`}
            >
              {d}
            </span>
          ))}
        </div>
      </section>

      <ClosingCTA />
    </>
  );
}
