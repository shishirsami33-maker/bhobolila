"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { siteConfig } from "@/config/site";
import { PortfolioProject, extractYouTubeId } from "@/data/portfolio";

interface ProjectCardProps {
  project: PortfolioProject;
  index: number;
  onWatch: (project: PortfolioProject) => void;
}

export function ProjectCard({ project, index, onWatch }: ProjectCardProps) {
  const [hovered, setHovered] = useState(false);
  const youtubeId = extractYouTubeId(project.youtubeUrl);

  const thumbSrc =
    project.posterSrc ||
    (youtubeId ? `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg` : null);

  return (
    <article
      data-cursor
      onClick={() => onWatch(project)}
      onMouseEnter={() => {
        if (window.matchMedia("(hover: hover)").matches) setHovered(true);
      }}
      onMouseLeave={() => setHovered(false)}
      className="group cursor-pointer border-2 border-[#F7EFDF]/20 bg-[#000000] transition-colors hover:border-[#D3302B]"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-[#0c0c0c]">
        {thumbSrc ? (
          <Image
            src={thumbSrc}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between p-6">
            <span className="font-mono text-xs text-[#8d8676]">
              0{index + 1} / {project.category}
            </span>
            <Image
              src={siteConfig.brand.logo.trademarkSrc}
              alt={siteConfig.brand.logo.trademarkAlt}
              width={40}
              height={44}
              unoptimized
              className="h-10 w-auto object-contain"
            />
          </div>
        )}

        {/* Lightweight desktop hover preview — only streams when hovered */}
        {hovered && project.videoSrc ? (
          <video
            src={project.videoSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : null}

        {project.partnerLogo ? (
          <div className="absolute left-3 top-3 z-[2] flex h-10 w-10 items-center justify-center rounded-md bg-white p-1.5 shadow">
            <Image
              src={project.partnerLogo}
              alt={project.client || project.title}
              width={32}
              height={32}
              className="max-h-7 w-auto object-contain"
            />
          </div>
        ) : null}

        <div className="absolute bottom-4 right-4 z-[2] inline-flex items-center gap-1.5 rounded-full bg-[#D3302B] px-3.5 py-1.5 text-xs font-bold text-[#F7EFDF]">
          <Play className="h-3 w-3 fill-current" />
          <span>Watch</span>
        </div>
      </div>

      <div className="flex items-start justify-between gap-4 p-5">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#D3302B]">
            {project.category}
          </span>
          <h3 className="d mt-1 text-2xl sm:text-3xl text-[#F7EFDF]">
            {project.title}
          </h3>
          <p className="mt-1.5 text-sm text-[#8d8676]">{project.description}</p>
        </div>
        <span className="font-mono text-xs text-[#8d8676] shrink-0">
          {project.year}
        </span>
      </div>
    </article>
  );
}
