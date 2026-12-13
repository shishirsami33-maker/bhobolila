"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { siteConfig } from "@/config/site";
import { coreServices } from "@/data/services";
import {
  extractYouTubeId,
  getYouTubeThumbnailUrl,
  portfolioProjects,
  PortfolioProject,
} from "@/data/portfolio";
import { pastCollaborations } from "@/data/collaborations";
import { associateNetworkDisciplines, teamMembers } from "@/data/team";
import { useBookingModal } from "@/components/providers/BookingModalContext";
import { YouTubePlayerModal } from "@/components/portfolio/YouTubePlayerModal";

interface RoleChipDef {
  label: string;
  x: number;
  y: number;
  rot: number;
  variant: "c" | "r" | "o";
}

const ROLE_CHIPS: RoleChipDef[] = [
  { label: "Director", x: 7, y: 17, rot: -6, variant: "c" },
  { label: "Scriptwriter", x: 68, y: 11, rot: 5, variant: "r" },
  { label: "Cinematographer", x: 10, y: 72, rot: 4, variant: "o" },
  { label: "Editor", x: 76, y: 66, rot: -4, variant: "c" },
  { label: "Sound designer", x: 42, y: 84, rot: 3, variant: "r" },
  { label: "Actor", x: 84, y: 34, rot: 7, variant: "o" },
  { label: "Designer", x: 4, y: 44, rot: -3, variant: "r" },
  { label: "Colourist", x: 56, y: 8, rot: -5, variant: "o" },
  { label: "Production", x: 28, y: 9, rot: 4, variant: "c" },
];

function DraggableChip({
  chip,
  index,
  heroRef,
}: {
  chip: RoleChipDef;
  index: number;
  heroRef: React.RefObject<HTMLElement | null>;
}) {
  const chipRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({
    tx: 0,
    ty: 0,
    sc: 1,
    sx: 0,
    sy: 0,
    ox: 0,
    oy: 0,
  });

  useEffect(() => {
    const el = chipRef.current;
    const hero = heroRef.current;
    if (!el || !hero) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const apply = () => {
      const { tx, ty, sc } = dragState.current;
      el.style.transform = `translate(${tx}px, ${ty}px) rotate(${chip.rot}deg) scale(${sc})`;
    };

    if (!reduce) {
      dragState.current.tx = (hero.clientWidth * (50 - chip.x)) / 100;
      dragState.current.ty = (hero.clientHeight * (46 - chip.y)) / 100;
      dragState.current.sc = 0;
      apply();

      let timerId: ReturnType<typeof setTimeout> | undefined;
      const raf1 = requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          el.style.transition = `transform 1.1s cubic-bezier(.2,1.25,.3,1) ${
            0.2 + index * 0.07
          }s`;
          dragState.current.tx = 0;
          dragState.current.ty = 0;
          dragState.current.sc = 1;
          apply();
          timerId = setTimeout(() => {
            if (chipRef.current) chipRef.current.style.transition = "";
          }, 1600 + index * 70);
        });
      });

      return () => {
        cancelAnimationFrame(raf1);
        if (timerId) clearTimeout(timerId);
      };
    } else {
      apply();
    }
  }, [chip.rot, chip.x, chip.y, heroRef, index]);

  const applyTransform = () => {
    const el = chipRef.current;
    if (!el) return;
    const { tx, ty, sc } = dragState.current;
    el.style.transform = `translate(${tx}px, ${ty}px) rotate(${chip.rot}deg) scale(${sc})`;
  };

  return (
    <div
      ref={chipRef}
      className={`chip ${chip.variant}`}
      style={{ left: `${chip.x}%`, top: `${chip.y}%` }}
      onPointerDown={(e) => {
        const el = chipRef.current;
        if (!el) return;
        el.setPointerCapture(e.pointerId);
        dragState.current.sx = e.clientX;
        dragState.current.sy = e.clientY;
        dragState.current.ox = dragState.current.tx;
        dragState.current.oy = dragState.current.ty;
        dragState.current.sc = 1.08;
        el.style.transition = "";
        applyTransform();
        e.preventDefault();
      }}
      onPointerMove={(e) => {
        const el = chipRef.current;
        if (!el || !el.hasPointerCapture(e.pointerId)) return;
        dragState.current.tx =
          dragState.current.ox + e.clientX - dragState.current.sx;
        dragState.current.ty =
          dragState.current.oy + e.clientY - dragState.current.sy;
        applyTransform();
      }}
      onPointerUp={() => {
        const el = chipRef.current;
        if (!el) return;
        dragState.current.sc = 1;
        el.style.transition = "transform .25s";
        applyTransform();
      }}
    >
      {chip.label}
    </div>
  );
}

const MANIFESTO_LINES: { words: string[]; red?: boolean }[] = [
  { words: ["Scattered", "talents."] },
  { words: ["Shared", "imagination."], red: true },
  { words: ["Collective", "creation."] },
];

export function HomeClient() {
  const router = useRouter();
  const { openBooking } = useBookingModal();
  const heroRef = useRef<HTMLElement>(null);
  const manifestoRef = useRef<HTMLParagraphElement>(null);
  const [fillProgress, setFillProgress] = useState(0);
  const [openRow, setOpenRow] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(
    null
  );

  // Scroll-filled manifesto words matching HTML reference
  useEffect(() => {
    const onScroll = () => {
      const el = manifestoRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(
        1,
        Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.25))
      );
      setFillProgress(p);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const featuredProjects = [...portfolioProjects]
    .sort((a, b) => a.order - b.order)
    .slice(0, 3);

  const totalWords = MANIFESTO_LINES.reduce(
    (acc, line) => acc + line.words.length,
    0
  );
  let wordCounter = 0;

  return (
    <>
      {/* 1. HERO — Full black, giant official logo, flying draggable role chips */}
      <header
        ref={heroRef}
        id="top"
        className="relative grid min-h-[100svh] place-items-center overflow-hidden bg-[#000000] p-0"
      >
        <div className="relative z-[2] px-6 pointer-events-none select-none">
          <Image
            src={siteConfig.brand.logo.markSrc}
            alt={siteConfig.brand.logo.alt}
            width={1062}
            height={694}
            priority
            unoptimized
            className="block h-auto w-[min(740px,82vw)] object-contain"
          />
        </div>

        {ROLE_CHIPS.map((chip, idx) => (
          <DraggableChip
            key={chip.label}
            chip={chip}
            index={idx}
            heroRef={heroRef}
          />
        ))}

        <div className="absolute inset-x-[var(--pad)] bottom-[clamp(20px,4vw,40px)] z-[4] flex flex-col sm:flex-row justify-between gap-4 sm:items-end text-[15px] text-[#8d8676]">
          <div className="space-y-3">
            <p className="text-[#F7EFDF] max-w-[40ch]">
              We don&rsquo;t just make content. We create cinema. An independent
              production house in Bangladesh.
            </p>
            <div className="flex flex-wrap items-center gap-5 text-sm font-semibold text-[#F7EFDF]">
              <Link
                href="/portfolio"
                className="underline underline-offset-4 hover:text-[#D3302B]"
              >
                Explore our work →
              </Link>
              <button
                type="button"
                onClick={() => openBooking()}
                className="cursor-pointer rounded-full bg-[#D3302B] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#F7EFDF] hover:bg-[#F7EFDF] hover:text-[#000000] transition-colors"
              >
                Book a free meeting
              </button>
            </div>
          </div>

          <span className="hidden md:inline">
            Drag the roles around. We&rsquo;re scattered on purpose.
          </span>
        </div>
      </header>

      {/* 2. MANIFESTO — Paper (#F7EFDF) scroll-filled giant typography */}
      <section className="section-pad bg-[#F7EFDF] text-[#000000]">
        <div className="mb-8 flex items-center gap-3">
          <Image
            src={siteConfig.brand.logo.trademarkSrc}
            alt={siteConfig.brand.logo.trademarkAlt}
            width={34}
            height={38}
            unoptimized
            className="h-8 w-auto object-contain"
          />
          <span className="text-xs font-bold uppercase tracking-widest text-[#D3302B]">
            {siteConfig.brand.motto}
          </span>
        </div>
        <p
          ref={manifestoRef}
          className="d text-[clamp(44px,10.2vw,160px)] max-w-none"
        >
          {MANIFESTO_LINES.map((line, lIdx) => (
            <span key={lIdx} className="block">
              {line.words.map((word) => {
                const idx = wordCounter++;
                const isOn = idx / totalWords < fillProgress * 1.08;
                return (
                  <span
                    key={`${lIdx}-${word}`}
                    className="inline-block mr-[0.22em] transition-colors duration-300"
                    style={{
                      color: isOn
                        ? line.red
                          ? "#D3302B"
                          : "#000000"
                        : "rgba(0,0,0,0.13)",
                    }}
                  >
                    {word}
                  </span>
                );
              })}
            </span>
          ))}
        </p>

        <p className="mt-10 text-lg sm:text-[19px] max-w-[46ch] text-[#000000]/85">
          Story first. Collective creativity. Cinematic craft. From the first
          spark of an idea to the final frame.
        </p>
      </section>

      {/* 3. WHAT WE MAKE — Black (#000000) interactive red-sweep rows */}
      <section className="section-pad bg-[#000000] text-[#F7EFDF]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="d text-[clamp(48px,9.5vw,144px)]">What we make</h2>
          <Link
            href="/services"
            className="text-sm font-semibold underline underline-offset-4 text-[#F7EFDF] hover:text-[#D3302B]"
          >
            All services →
          </Link>
        </div>

        <ul className="rows">
          {coreServices.map((srv) => (
            <li
              key={srv.slug}
              tabIndex={0}
              data-cursor
              className={openRow === srv.slug ? "open" : ""}
              onClick={() => {
                if (window.matchMedia("(hover: none)").matches) {
                  setOpenRow(openRow === srv.slug ? null : srv.slug);
                } else {
                  router.push(`/services#${srv.slug}`);
                }
              }}
            >
              <h3 className="d">{srv.title}</h3>
              <p>{srv.shortDescription}</p>
            </li>
          ))}
          <li
            tabIndex={0}
            data-cursor
            className={openRow === "craft" ? "open" : ""}
            onClick={() => {
              if (window.matchMedia("(hover: none)").matches) {
                setOpenRow(openRow === "craft" ? null : "craft");
              } else {
                router.push("/services#capabilities");
              }
            }}
          >
            <h3 className="d">Supporting craft</h3>
            <p>
              Cinematography, editing, colour, motion, photography, sound,
              music, design &amp; research.
            </p>
          </li>
        </ul>
      </section>

      {/* 4. MARQUEE BAND — Solid Red (#D3302B) */}
      <div className="band d" aria-hidden="true">
        <div className="band-track">
          {[...associateNetworkDisciplines, ...associateNetworkDisciplines].map(
            (role, i) => (
              <span key={`${role}-${i}`}>{role} ●</span>
            )
          )}
        </div>
      </div>

      {/* 5. SELECTED WORK & COLLABORATIONS — Paper (#F7EFDF) */}
      <section className="section-pad bg-[#F7EFDF] text-[#000000]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="d text-[clamp(48px,9.5vw,144px)]">Selected work</h2>
            <p className="mt-5 text-[18px] text-[#000000]/80">
              Independent films, documentaries and commissioned stories.
            </p>
          </div>
          <Link
            href="/portfolio"
            className="text-sm font-semibold underline underline-offset-4 text-[#000000] hover:text-[#D3302B]"
          >
            Full archive →
          </Link>
        </div>

        {/* 3D Tilt Posters matching HTML */}
        <div className="posters">
          {featuredProjects.map((project, idx) => {
            const ytId = extractYouTubeId(project.youtubeUrl);
            const thumb =
              project.thumbnailOverride ||
              (ytId ? getYouTubeThumbnailUrl(ytId, "hqdefault") : null);
            const variantClass = `p${(idx % 3) + 1}`;
            return (
              <article
                key={project.id}
                data-cursor
                onClick={() => setActiveProject(project)}
                onPointerMove={(e) => {
                  if (
                    window.matchMedia("(prefers-reduced-motion: reduce)")
                      .matches
                  )
                    return;
                  const el = e.currentTarget;
                  const r = el.getBoundingClientRect();
                  const x = (e.clientX - r.left) / r.width - 0.5;
                  const y = (e.clientY - r.top) / r.height - 0.5;
                  el.style.transform = `rotateY(${x * 14}deg) rotateX(${
                    -y * 14
                  }deg)`;
                }}
                onPointerLeave={(e) => {
                  e.currentTarget.style.transform = "";
                }}
                className={`poster ${variantClass}`}
              >
                {thumb ? (
                  <Image
                    src={thumb}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover opacity-55 transition-opacity hover:opacity-75"
                  />
                ) : (
                  <>
                    <span className="s" />
                    <span className="s" />
                  </>
                )}
                <h3 className="d">{project.category}</h3>
                <small>
                  {project.title} · {project.year}
                </small>
              </article>
            );
          })}
        </div>

        {/* Minimal Past Collaborations strip */}
        <div className="mt-16 pt-10 border-t-2 border-[#000000]/15">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <span className="d text-2xl sm:text-3xl">Past collaborations</span>
            <Link
              href="/portfolio#past-collaborations"
              className="text-xs font-semibold uppercase tracking-wider text-[#000000]/70 hover:text-[#D3302B]"
            >
              Partner archive →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {pastCollaborations.map((partner) => (
              <div
                key={partner.id}
                className="flex h-20 items-center justify-center border border-[#000000]/15 px-4 text-center"
              >
                {partner.logoSrc ? (
                  <Image
                    src={partner.logoSrc}
                    alt={partner.name}
                    width={120}
                    height={48}
                    className="max-h-10 w-auto object-contain grayscale hover:grayscale-0 transition-all"
                  />
                ) : (
                  <span className="text-xs font-semibold text-[#000000]/45">
                    {partner.name}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. COLLECTIVE / TEAM PREVIEW — Black (#000000) */}
      <section className="section-pad bg-[#000000] text-[#F7EFDF] border-b-2 border-[#222222]">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="d text-[clamp(48px,9.5vw,136px)]">
              Different minds.
            </h2>
            <p className="mt-4 text-[18px] text-[#8d8676]">
              One creative vision. Founders, core leads and an associate creator
              network.
            </p>
          </div>
          <Link
            href="/team"
            className="text-sm font-semibold underline underline-offset-4 text-[#F7EFDF] hover:text-[#D3302B]"
          >
            Meet the team →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t-2 border-[#F7EFDF]">
          {teamMembers.map((member) => (
            <Link
              key={member.id}
              href="/team"
              className="group border-b border-[#F7EFDF]/25 py-6 sm:pr-8 flex flex-col justify-between gap-2 no-underline hover:text-[#D3302B] transition-colors"
            >
              <span className="text-xs uppercase tracking-widest text-[#D3302B]">
                {member.designation}
              </span>
              <span className="d text-2xl sm:text-3xl text-[#F7EFDF] group-hover:text-[#D3302B]">
                {member.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. GOT A BRIEF? — Minimal Pill CTA */}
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
            Or send a brief →
          </Link>
        </div>
      </section>

      <YouTubePlayerModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </>
  );
}
