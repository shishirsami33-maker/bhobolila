"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { PortfolioProject, extractYouTubeId } from "@/data/portfolio";
import { useBookingModal } from "@/components/providers/BookingModalContext";

interface YouTubePlayerModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function YouTubePlayerModal({
  project,
  onClose,
}: YouTubePlayerModalProps) {
  const { openBooking } = useBookingModal();

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  if (!project) return null;
  const youtubeId = extractYouTubeId(project.youtubeUrl);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="theatre-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/95 p-4 sm:p-8 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl max-h-[92svh] overflow-y-auto border-2 border-[#F7EFDF]/25 bg-[#000000]"
      >
        <div className="flex items-center justify-between border-b border-[#F7EFDF]/15 px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <Image
              src={siteConfig.brand.logo.trademarkSrc}
              alt={siteConfig.brand.logo.trademarkAlt}
              width={22}
              height={24}
              unoptimized
              className="h-5 w-auto object-contain"
            />
            <span className="text-xs font-bold uppercase tracking-wider text-[#D3302B]">
              {project.category} · {project.year}
            </span>
          </div>
          <button
            type="button"
            aria-label="Close video viewer"
            onClick={onClose}
            className="cursor-pointer p-1 text-[#F7EFDF] hover:text-[#D3302B]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="aspect-video w-full bg-[#000000]">
          {project.videoSrc ? (
            <video
              key={project.id}
              src={project.videoSrc}
              controls
              autoPlay
              playsInline
              preload="auto"
              className="h-full w-full bg-black object-contain"
            />
          ) : youtubeId ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
              title={project.title}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="h-full w-full border-0"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center gap-4">
              <Image
                src={siteConfig.brand.logo.trademarkSrc}
                alt={siteConfig.brand.logo.trademarkAlt}
                width={64}
                height={70}
                unoptimized
                className="h-14 w-auto object-contain"
              />
              <p className="d text-2xl sm:text-3xl text-[#F7EFDF]">
                Video Coming Soon
              </p>
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-5">
          <div>
            <h2
              id="theatre-modal-title"
              className="d text-2xl sm:text-3xl text-[#F7EFDF]"
            >
              {project.title}
            </h2>
            <p className="mt-1 text-sm text-[#8d8676]">{project.description}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              openBooking(project.category);
            }}
            className="cursor-pointer shrink-0 rounded-full bg-[#D3302B] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#F7EFDF] hover:bg-[#F7EFDF] hover:text-[#000000] transition-colors"
          >
            Book a meeting
          </button>
        </div>
      </div>
    </div>
  );
}
