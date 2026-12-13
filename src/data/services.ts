export interface CoreService {
  number: string;
  slug: string;
  title: string;
  shortDescription: string;
  deliverableFormats: string[];
}

export interface SupportingCapability {
  index: string;
  name: string;
}

export const coreServices: CoreService[] = [
  {
    number: "01",
    slug: "short-form-video-and-reels",
    title: "Short-form & Reels",
    shortDescription:
      "Social-first videos, branded short videos, vertical storytelling and platform-native content.",
    deliverableFormats: ["Reels & Shorts", "Vertical Films", "Campaign Cuts"],
  },
  {
    number: "02",
    slug: "short-film-production",
    title: "Short Film Production",
    shortDescription:
      "Narrative short films, concept-driven films, experimental films and commissioned film productions.",
    deliverableFormats: ["Narrative Shorts", "Experimental Cinema", "Commissioned Films"],
  },
  {
    number: "03",
    slug: "documentary-and-storytelling",
    title: "Documentary & Storytelling",
    shortDescription:
      "Documentaries, interviews, web series, episodic content and other audiovisual storytelling.",
    deliverableFormats: ["Documentaries", "Interviews", "Web Series"],
  },
  {
    number: "04",
    slug: "screenwriting-and-content-development",
    title: "Screenwriting & Development",
    shortDescription:
      "Scripts, screenplays, story concepts, treatments, dialogue, captions and narrative development.",
    deliverableFormats: ["Screenplays", "Treatments", "Dialogue & Captions"],
  },
];

export const supportingCapabilities: SupportingCapability[] = [
  { index: "01", name: "Cinematography" },
  { index: "02", name: "Video Editing" },
  { index: "03", name: "Colour Grading" },
  { index: "04", name: "Motion Graphics" },
  { index: "05", name: "Photography" },
  { index: "06", name: "Graphic Design" },
  { index: "07", name: "Sound Design" },
  { index: "08", name: "Music & Voice Work" },
  { index: "09", name: "Creative Research" },
  { index: "10", name: "Production Management" },
];

export const projectTypesForBooking = [
  "Short-Form Video & Reels",
  "Short Film Production",
  "Documentary & Storytelling",
  "Screenwriting & Content Development",
  "Commercial / Branded Film",
  "Supporting Craft / Post-Production",
];
