export type TeamGroup = "founders" | "core";

export interface TeamMember {
  id: string;
  group: TeamGroup;
  designation: string;
  name: string;
  photoSrc: string | null;
  bio: string;
  expertise: string[];
  socials?: {
    instagram?: string | null;
    linkedin?: string | null;
    youtube?: string | null;
    website?: string | null;
  };
  isPlaceholder: boolean;
}

export const teamMembers: TeamMember[] = [
  {
    id: "founder-ceo",
    group: "founders",
    designation: "Managing Director (CEO)",
    name: "Name Pending",
    photoSrc: null,
    bio: "Profile placeholder — add name, photo, and bio in src/data/team.ts.",
    expertise: ["Leadership", "Production"],
    socials: {},
    isPlaceholder: true,
  },
  {
    id: "founder-creative-director",
    group: "founders",
    designation: "Creative Director",
    name: "Name Pending",
    photoSrc: null,
    bio: "Profile placeholder — add name, photo, and bio in src/data/team.ts.",
    expertise: ["Direction", "Storytelling"],
    socials: {},
    isPlaceholder: true,
  },
  {
    id: "core-film-production",
    group: "core",
    designation: "Director of Film & Production",
    name: "Name Pending",
    photoSrc: null,
    bio: "Profile placeholder — add name, photo, and bio in src/data/team.ts.",
    expertise: ["Film Direction", "Set Craft"],
    socials: {},
    isPlaceholder: true,
  },
  {
    id: "core-content-writing",
    group: "core",
    designation: "Head of Content & Writing",
    name: "Name Pending",
    photoSrc: null,
    bio: "Profile placeholder — add name, photo, and bio in src/data/team.ts.",
    expertise: ["Screenwriting", "Narrative"],
    socials: {},
    isPlaceholder: true,
  },
  {
    id: "core-production-management",
    group: "core",
    designation: "Head of Production Management",
    name: "Name Pending",
    photoSrc: null,
    bio: "Profile placeholder — add name, photo, and bio in src/data/team.ts.",
    expertise: ["Scheduling", "Logistics"],
    socials: {},
    isPlaceholder: true,
  },
  {
    id: "core-post-production",
    group: "core",
    designation: "Head of Post-production",
    name: "Name Pending",
    photoSrc: null,
    bio: "Profile placeholder — add name, photo, and bio in src/data/team.ts.",
    expertise: ["Editing", "Colour & Sound"],
    socials: {},
    isPlaceholder: true,
  },
];

export const associateNetworkDisciplines = [
  "Directors",
  "Writers",
  "Cinematographers",
  "Editors",
  "Motion artists",
  "Designers",
  "Photographers",
  "Actors",
  "Voice artists",
  "Musicians",
  "Sound designers",
  "Production crew",
];
