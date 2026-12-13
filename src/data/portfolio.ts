export const PORTFOLIO_CATEGORIES = [
  "All",
  "Short Films",
  "Commercial Productions",
  "Reels & Digital Films",
  "Documentaries",
  "Experimental Films",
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
  category: PortfolioCategory;
  /** Paste full YouTube URL (watch, share, shorts, embed) or 11-char ID */
  youtubeUrl: string | null;
  thumbnailOverride?: string | null;
  description: string;
  year: string;
  duration?: string;
  isPlaceholder: boolean;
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

export function getYouTubeThumbnailUrl(
  youtubeId: string,
  quality: "maxresdefault" | "hqdefault" = "hqdefault"
): string {
  return `https://i.ytimg.com/vi/${youtubeId}/${quality}.jpg`;
}

/**
 * CENTRALIZED PORTFOLIO ARCHIVE
 * Add, remove, replace, or reorder projects here.
 */
export const portfolioProjects: PortfolioProject[] = [
  {
    id: "archive-01",
    order: 1,
    featured: true,
    title: "Short Film [Slot 01]",
    category: "Short Films",
    youtubeUrl: null,
    thumbnailOverride: null,
    description: "Official YouTube link & synopsis pending.",
    year: "2026",
    isPlaceholder: true,
  },
  {
    id: "archive-02",
    order: 2,
    featured: true,
    title: "Documentary [Slot 02]",
    category: "Documentaries",
    youtubeUrl: null,
    thumbnailOverride: null,
    description: "Official YouTube link & synopsis pending.",
    year: "2026",
    isPlaceholder: true,
  },
  {
    id: "archive-03",
    order: 3,
    featured: true,
    title: "Commercial Film [Slot 03]",
    category: "Commercial Productions",
    youtubeUrl: null,
    thumbnailOverride: null,
    description: "Official YouTube link & synopsis pending.",
    year: "2026",
    isPlaceholder: true,
  },
  {
    id: "archive-04",
    order: 4,
    featured: false,
    title: "Reels & Digital [Slot 04]",
    category: "Reels & Digital Films",
    youtubeUrl: null,
    thumbnailOverride: null,
    description: "Official YouTube link & synopsis pending.",
    year: "2026",
    isPlaceholder: true,
  },
  {
    id: "archive-05",
    order: 5,
    featured: false,
    title: "Experimental Film [Slot 05]",
    category: "Experimental Films",
    youtubeUrl: null,
    thumbnailOverride: null,
    description: "Official YouTube link & synopsis pending.",
    year: "2026",
    isPlaceholder: true,
  },
  {
    id: "archive-06",
    order: 6,
    featured: false,
    title: "Original Production [Slot 06]",
    category: "Original Productions",
    youtubeUrl: null,
    thumbnailOverride: null,
    description: "Official YouTube link & synopsis pending.",
    year: "2026",
    isPlaceholder: true,
  },
];
