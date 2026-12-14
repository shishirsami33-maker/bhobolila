export interface SocialLink {
  id: "instagram" | "facebook" | "linkedin" | "youtube";
  label: string;
  handle: string;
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
      "An independent creative production house in Bangladesh bringing stories to life through cinema, direction and collective craft.",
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
      "Bhobolila Shango is an independent creative production house based in Dhaka Cantonment, Dhaka, Bangladesh, creating commercial films, short films, documentaries, reels and original audiovisual storytelling.",
    ogImage: "/og-image.png",
  },

  /** Verified recent reach across Bhobolila Shango productions */
  reachHighlights: {
    period: "Last 6 Months",
    facebookViews: "60M+",
    instagramViews: "30M+",
    combinedSummary: "Almost 60M+ Facebook views & 30M+ Instagram views in the last 6 months.",
  },

  heroShowreelUrl: null as string | null,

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
    phonePrimaryDisplay: "+880 1315-349233",
    phonePrimaryHref: "tel:+8801315349233",
    location: "Bangladesh",
    streetAddress: "Dhaka Cantonment, Dhaka, Bangladesh, 1206",
    timezone: "Asia/Dhaka",
    timezoneLabel: "Bangladesh Standard Time (GMT+6)",
  },

  booking: {
    ctaLabel: "BOOK A FREE MEETING",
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
    {
      id: "instagram",
      label: "Instagram",
      handle: "@bhobolila_shango",
      url: "https://www.instagram.com/bhobolila_shango",
    },
    {
      id: "facebook",
      label: "Facebook",
      handle: "bhobolilashango",
      url: "https://www.facebook.com/bhobolilashango",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "bhobolila-shango",
      url: "https://www.linkedin.com/company/bhobolila-shango",
    },
    {
      id: "youtube",
      label: "YouTube",
      handle: "@BhobolilaShango",
      url: "https://www.youtube.com/@BhobolilaShango",
    },
  ] satisfies SocialLink[],
} as const;
