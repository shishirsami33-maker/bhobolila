export interface SocialLink {
  id: "youtube" | "facebook" | "instagram" | "linkedin";
  label: string;
  /** Paste your official channel/page URL here when ready (e.g. "https://youtube.com/@...") */
  url: string | null;
}

export interface SiteAnnouncement {
  enabled: boolean;
  label: string;
  text: string;
  href?: string;
}

export const siteConfig = {
  brand: {
    name: "Bhobolila Shango",
    bengaliName: "ভবলীলা সাঙ্গ",
    motto: "ABSOLUTE CINEMA.",
    philosophy: "Scattered Talents. Shared Imagination. Collective Creation.",
    tagline:
      "An independent creative production house bringing stories to life through imagination, collaboration and cinematic craft.",
    domain: "https://bhobolilashango.com",
    yearFounded: 2026,
    logo: {
      markSrc: "/brand/bhobolila-shango-logo.png",
      trademarkSrc: "/brand/bhobolila-shango-trademark.png",
      originalSrc: "/brand/bhobolila-logo-original.png",
      width: 1062,
      height: 694,
      trademarkWidth: 611,
      trademarkHeight: 674,
      alt: "Bhobolila Shango official logo",
      trademarkAlt: "Bhobolila Shango official trademark",
    },
  },

  seo: {
    defaultTitle: "Bhobolila Shango | Independent Creative Production House",
    titleTemplate: "%s | Bhobolila Shango",
    description:
      "Bhobolila Shango is an independent creative production house based in Bangladesh, creating short films, documentaries, branded videos, storytelling productions and original audiovisual content.",
    ogImage: "/og-image.png",
  },

  /**
   * Optional silent background showreel video URL (e.g., "/video/showreel.mp4")
   * Leave as null until original Bhobolila Shango showreel footage is uploaded.
   * Never uses generic stock footage.
   */
  heroShowreelUrl: null as string | null,

  /**
   * Toggle top-level studio announcement (new film release, festival screening, open call).
   */
  announcement: {
    enabled: false,
    label: "PRODUCTION SLATE",
    text: "Now accepting select commissioned films and storytelling collaborations for 2026.",
    href: "/contact",
  } satisfies SiteAnnouncement,

  contact: {
    website: "https://bhobolilashango.com",
    email: "bhobolilashango@gmail.com",
    whatsappDisplay: "+880 1315-349233",
    whatsappHref:
      "https://wa.me/8801315349233?text=Hello%20Bhobolila%20Shango%2C%20I%20would%20like%20to%20discuss%20a%20project.",
    phonePrimaryDisplay: "+880 1816-729550",
    phonePrimaryHref: "tel:+8801816729550",
    phoneSecondaryDisplay: "+880 1960-034824",
    phoneSecondaryHref: "tel:+8801960034824",
    location: "Bangladesh",
    /** Leave empty until an official studio street address is ready to publish */
    streetAddress: "",
    timezone: "Asia/Dhaka",
    timezoneLabel: "Bangladesh Standard Time (GMT+6)",
  },

  booking: {
    ctaLabel: "BOOK A FREE MEETING",
    /**
     * Set NEXT_PUBLIC_SCHEDULING_PROVIDER ("calendly" | "calcom" | "custom")
     * and NEXT_PUBLIC_SCHEDULING_URL in .env.local to connect live calendar slots.
     */
    provider:
      (process.env.NEXT_PUBLIC_SCHEDULING_PROVIDER as
        | "calendly"
        | "calcom"
        | "custom"
        | undefined) || "calendly",
    schedulingUrl: process.env.NEXT_PUBLIC_SCHEDULING_URL || "",
    meetingDurationMinutes: 30,
    preferredTimeWindows: [
      "11:00 AM – 12:00 PM (BST / GMT+6)",
      "02:00 PM – 03:30 PM (BST / GMT+6)",
      "04:30 PM – 06:00 PM (BST / GMT+6)",
      "07:30 PM – 09:00 PM (BST / GMT+6)",
    ],
  },

  navigation: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Team", href: "/team" },
    { label: "Contact", href: "/contact" },
  ],

  socialLinks: [
    { id: "youtube", label: "YouTube", url: null },
    { id: "facebook", label: "Facebook", url: null },
    { id: "instagram", label: "Instagram", url: null },
    { id: "linkedin", label: "LinkedIn", url: null },
  ] satisfies SocialLink[],
} as const;
