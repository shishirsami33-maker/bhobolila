"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import {
  PORTFOLIO_CATEGORIES,
  PortfolioProject,
  portfolioProjects,
} from "@/data/portfolio";
import { pastCollaborations } from "@/data/collaborations";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { YouTubePlayerModal } from "@/components/portfolio/YouTubePlayerModal";
import { ClosingCTA } from "@/components/sections/ClosingCTA";

export function PortfolioClient() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof PORTFOLIO_CATEGORIES)[number]>("All");
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(
    null
  );

  const sortedProjects = useMemo(
    () => [...portfolioProjects].sort((a, b) => a.order - b.order),
    []
  );

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return sortedProjects;
    return sortedProjects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory, sortedProjects]);

  const sortedCollaborations = useMemo(
    () => [...pastCollaborations].sort((a, b) => a.order - b.order),
    []
  );

  return (
    <>
      {/* Our Work (#000000) */}
      <section
        id="our-work"
        className="bg-[#000000] text-[#F7EFDF] px-[var(--pad)] pt-32 pb-20 md:pt-40 md:pb-28"
      >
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
            Portfolio
          </p>
        </div>
        <h1 className="d mt-4 text-[clamp(48px,9.5vw,148px)]">Our work.</h1>
        <p className="mt-5 text-[18px] text-[#8d8676]">
          Independent films, documentaries and commissioned stories.
        </p>

        {/* Minimal Category Pills */}
        <div
          role="tablist"
          aria-label="Filter productions by category"
          className="mt-10 flex flex-wrap gap-2"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                  active
                    ? "bg-[#D3302B] text-[#F7EFDF]"
                    : "border border-[#F7EFDF]/35 text-[#F7EFDF] hover:border-[#F7EFDF]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onWatch={setActiveProject}
            />
          ))}
        </div>
      </section>

      {/* Past Collaborations (#F7EFDF) */}
      <section
        id="past-collaborations"
        className="section-pad bg-[#F7EFDF] text-[#000000] scroll-mt-20"
      >
        <h2 className="d text-[clamp(44px,8vw,116px)]">
          Past collaborations
        </h2>
        <p className="mt-4 text-[18px] text-[#000000]/75">
          Brands, organisations and creative partners.
        </p>

        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border-t-2 border-l-2 border-[#000000]">
          {sortedCollaborations.map((partner) => {
            const cell = (
              <div className="flex aspect-[3/2] items-center justify-center border-r-2 border-b-2 border-[#000000] p-6 hover:bg-[#000000] hover:text-[#F7EFDF] transition-colors">
                {partner.logoSrc ? (
                  <Image
                    src={partner.logoSrc}
                    alt={partner.name}
                    width={140}
                    height={56}
                    className="max-h-11 w-auto object-contain grayscale hover:grayscale-0 transition-all"
                  />
                ) : (
                  <span className="text-xs font-semibold opacity-55 text-center">
                    {partner.name}
                  </span>
                )}
              </div>
            );

            if (partner.websiteUrl) {
              return (
                <a
                  key={partner.id}
                  href={partner.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={partner.name}
                >
                  {cell}
                </a>
              );
            }
            return <div key={partner.id}>{cell}</div>;
          })}
        </div>
      </section>

      <ClosingCTA />

      <YouTubePlayerModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </>
  );
}
