export interface CollaborationPartner {
  id: string;
  order: number;
  name: string;
  /** Path to official partner logo inside /public/collaborations/ (SVG or PNG) */
  logoSrc: string | null;
  /** Optional partner website URL */
  websiteUrl?: string | null;
  isPlaceholder: boolean;
}

/**
 * PAST COLLABORATIONS CONFIGURATION
 * Add official brand, organisation, and client logos to /public/collaborations/
 * and update this array. No client or partner names have been invented.
 */
export const pastCollaborations: CollaborationPartner[] = [
  {
    id: "partner-01",
    order: 1,
    name: "Collaboration Slot 01",
    logoSrc: null,
    websiteUrl: null,
    isPlaceholder: true,
  },
  {
    id: "partner-02",
    order: 2,
    name: "Collaboration Slot 02",
    logoSrc: null,
    websiteUrl: null,
    isPlaceholder: true,
  },
  {
    id: "partner-03",
    order: 3,
    name: "Collaboration Slot 03",
    logoSrc: null,
    websiteUrl: null,
    isPlaceholder: true,
  },
  {
    id: "partner-04",
    order: 4,
    name: "Collaboration Slot 04",
    logoSrc: null,
    websiteUrl: null,
    isPlaceholder: true,
  },
  {
    id: "partner-05",
    order: 5,
    name: "Collaboration Slot 05",
    logoSrc: null,
    websiteUrl: null,
    isPlaceholder: true,
  },
  {
    id: "partner-06",
    order: 6,
    name: "Collaboration Slot 06",
    logoSrc: null,
    websiteUrl: null,
    isPlaceholder: true,
  },
];
