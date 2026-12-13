"use client";

import React from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  PortfolioProject,
  extractYouTubeId,
  getYouTubeThumbnailUrl,
} from "@/data/portfolio";

interface ProjectCardProps {
  project: PortfolioProject;
  index: number;
  onWatch: (project: PortfolioProject) => void;
}

export function ProjectCard({ project, index, onWatch }: ProjectCardProps) {
  const youtubeId = extractYouTubeId(project.youtubeUrl);
  const posterSrc =
    project.thumbnailOverride ||
    (youtubeId ? getYouTubeThumbnailUrl(youtubeId, "hqdefault") : null);

  return (
    <article
      data-cursor
      onClick={() => onWatch(project)}
      className="group cursor-pointer border-2 border-[#F7EFDF]/20 bg-[#000000] transition-colors hover:border-[#D3302B]"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-[#111111]">
        {posterSrc ? (
          <Image
            src={posterSrc}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between p-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-[#8d8676]">
                0{index + 1} / {project.category}
              </span>
              <Image
                src={siteConfig.brand.logo.trademarkSrc}
                alt={siteConfig.brand.logo.trademarkAlt}
                width={32}
                height={36}
                unoptimized
                className="h-7 w-auto object-contain opacity-85"
              />
            </div>
            <p className="d text-3xl sm:text-4xl text-[#F7EFDF]/35">
              Awaiting YouTube Link
            </p>
            <span className="text-xs text-[#8d8676]">Bhobolila Shango</span>
          </div>
        )}

        <div className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-[#D3302B] px-3.5 py-1.5 text-xs font-bold text-[#F7EFDF]">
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
