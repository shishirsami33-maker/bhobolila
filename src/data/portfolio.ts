export const PORTFOLIO_CATEGORIES = [
  "All",
  "Commercial Productions",
  "Reels & Digital Films",
  "Original Productions",
] as const;

export type PortfolioCategory = Exclude<
  (typeof PORTFOLIO_CATEGORIES)[number],
  "All"
>;

export interface PortfolioProject {
  id: string;
  order: number;
  featured: boolean;
  title: string;
  client?: string;
  category: PortfolioCategory;
  videoSrc?: string | null;
  posterSrc?: string | null;
  youtubeUrl?: string | null;
  partnerLogo?: string | null;
  description: string;
  year: string;
}

export function extractYouTubeId(input: string | null | undefined): string | null {
  if (!input) return null;
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  try {
    const url = new URL(trimmed);
    const host = url.hostname.replace(/^www\./, "");
    if (host === "youtu.be") {
      const id = url.pathname.split("/").filter(Boolean)[0];
      return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }
    if (
      host === "youtube.com" ||
      host === "m.youtube.com" ||
      host === "youtube-nocookie.com"
    ) {
      const v = url.searchParams.get("v");
      if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;
      const segments = url.pathname.split("/").filter(Boolean);
      const idx = segments.findIndex((s) =>
        ["embed", "shorts", "live", "v"].includes(s)
      );
      if (idx !== -1 && segments[idx + 1]) {
        const candidate = segments[idx + 1];
        return /^[a-zA-Z0-9_-]{11}$/.test(candidate) ? candidate : null;
      }
    }
  } catch {
    return null;
  }
  return null;
}

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "bkash",
    order: 1,
    featured: true,
    title: "bKash",
    client: "bKash",
    category: "Commercial Productions",
    videoSrc: "/api/videos/bkash",
    posterSrc: "/video-posters/bkash.jpg",
    partnerLogo: "/collaborations/bkash.jpg",
    description: "Commercial production for bKash.",
    year: "2026",
  },
  {
    id: "brac",
    order: 2,
    featured: true,
    title: "BRAC",
    client: "BRAC",
    category: "Commercial Productions",
    videoSrc: "/api/videos/brac",
    posterSrc: "/video-posters/brac.jpg",
    partnerLogo: "/collaborations/brac.png",
    description: "Story-led visual production for BRAC.",
    year: "2026",
  },
  {
    id: "walton",
    order: 3,
    featured: true,
    title: "Walton",
    client: "Walton",
    category: "Commercial Productions",
    videoSrc: "/api/videos/walton",
    posterSrc: "/video-posters/walton.jpg",
    partnerLogo: "/collaborations/walton.jpg",
    description: "Brand campaign film for Walton.",
    year: "2026",
  },
  {
    id: "xiaomi",
    order: 4,
    featured: true,
    title: "Xiaomi",
    client: "Xiaomi",
    category: "Commercial Productions",
    videoSrc: "/api/videos/xiaomi",
    posterSrc: "/video-posters/xiaomi.jpg",
    partnerLogo: "/collaborations/xiaomi.png",
    description: "Digital commercial production for Xiaomi.",
    year: "2026",
  },
  {
    id: "cha-and-chill",
    order: 5,
    featured: false,
    title: "Cha & Chill",
    client: "Cha & Chill",
    category: "Commercial Productions",
    videoSrc: "/api/videos/cha-and-chill",
    posterSrc: "/video-posters/cha-and-chill.jpg",
    partnerLogo: "/collaborations/cha-and-chill.jpg",
    description: "Brand film and visual storytelling for Cha & Chill.",
    year: "2026",
  },
  {
    id: "fit-elegance",
    order: 6,
    featured: false,
    title: "Fit Elegance",
    client: "Fit Elegance",
    category: "Reels & Digital Films",
    videoSrc: "/api/videos/fit-elegance",
    posterSrc: "/video-posters/fit-elegance.jpg",
    partnerLogo: "/collaborations/fit-elegance.jpg",
    description: "Short-form commercial content for Fit Elegance.",
    year: "2026",
  },
  {
    id: "goody-bro",
    order: 7,
    featured: false,
    title: "Goody Bro",
    client: "Goody Bro",
    category: "Reels & Digital Films",
    videoSrc: "/api/videos/goody-bro",
    posterSrc: "/video-posters/goody-bro.jpg",
    partnerLogo: "/collaborations/goody-bro.jpg",
    description: "Digital video production for Goody Bro.",
    year: "2026",
  },
  {
    id: "posh-lounge",
    order: 8,
    featured: false,
    title: "Posh Lounge",
    client: "Posh Lounge",
    category: "Commercial Productions",
    videoSrc: "/api/videos/posh-lounge",
    posterSrc: "/video-posters/posh-lounge.jpg",
    partnerLogo: "/collaborations/posh-lounge.jpg",
    description: "Atmospheric hospitality film for Posh Lounge.",
    year: "2026",
  },
  {
    id: "prefine",
    order: 9,
    featured: false,
    title: "Prefine — Brand Film",
    client: "Prefine",
    category: "Commercial Productions",
    videoSrc: "/api/videos/prefine",
    posterSrc: "/video-posters/prefine.jpg",
    partnerLogo: "/collaborations/prefine.jpg",
    description: "Brand storytelling piece for Prefine.",
    year: "2026",
  },
  {
    id: "prefine-ads",
    order: 10,
    featured: false,
    title: "Prefine — Ad Cut",
    client: "Prefine",
    category: "Reels & Digital Films",
    videoSrc: "/api/videos/prefine-ads",
    posterSrc: "/video-posters/prefine-ads.jpg",
    partnerLogo: "/collaborations/prefine.jpg",
    description: "Ad content cut produced for Prefine.",
    year: "2026",
  },
  {
    id: "vibe-wear-bd",
    order: 11,
    featured: false,
    title: "Vibe Wear BD",
    client: "Vibe Wear BD",
    category: "Reels & Digital Films",
    videoSrc: "/api/videos/vibe-wear-bd",
    posterSrc: "/video-posters/vibe-wear-bd.jpg",
    partnerLogo: "/collaborations/vibe-wear-bd.jpg",
    description: "Apparel campaign film for Vibe Wear BD.",
    year: "2026",
  },
  {
    id: "waazir",
    order: 12,
    featured: false,
    title: "Waazir",
    client: "Waazir",
    category: "Commercial Productions",
    videoSrc: "/api/videos/waazir",
    posterSrc: "/video-posters/waazir.jpg",
    partnerLogo: "/collaborations/waazir.jpg",
    description: "Brand video production for Waazir.",
    year: "2026",
  },
  {
    id: "zebra-outfit",
    order: 13,
    featured: false,
    title: "Zebra Outfit",
    client: "Zebra",
    category: "Reels & Digital Films",
    videoSrc: "/api/videos/zebra-outfit",
    posterSrc: "/video-posters/zebra-outfit.jpg",
    partnerLogo: "/collaborations/zebra.jpg",
    description: "Fashion reel production for Zebra.",
    year: "2026",
  },
  {
    id: "regular-01",
    order: 14,
    featured: false,
    title: "Original Series Cut I",
    category: "Original Productions",
    videoSrc: "/api/videos/regular",
    posterSrc: "/video-posters/regular.jpg",
    description: "Original digital narrative cut by Bhobolila Shango.",
    year: "2026",
  },
  {
    id: "regular-02",
    order: 15,
    featured: false,
    title: "Original Series Cut II",
    category: "Original Productions",
    videoSrc: "/api/videos/regularr",
    posterSrc: "/video-posters/regularr.jpg",
    description: "Original short-form storytelling by Bhobolila Shango.",
    year: "2026",
  },
  {
    id: "regular-content",
    order: 16,
    featured: false,
    title: "Original Content Reel",
    category: "Original Productions",
    videoSrc: "/api/videos/regular-content",
    posterSrc: "/video-posters/regular-content.jpg",
    description: "Platform-native narrative production by Bhobolila Shango.",
    year: "2026",
  },
];
