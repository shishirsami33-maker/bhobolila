export interface CollaborationPartner {
  id: string;
  order: number;
  name: string;
  logoSrc: string;
  websiteUrl?: string | null;
}

export const pastCollaborations: CollaborationPartner[] = [
  { id: "bkash", order: 1, name: "bKash", logoSrc: "/collaborations/bkash.jpg" },
  { id: "brac", order: 2, name: "BRAC", logoSrc: "/collaborations/brac.png" },
  { id: "walton", order: 3, name: "Walton", logoSrc: "/collaborations/walton.jpg" },
  { id: "xiaomi", order: 4, name: "Xiaomi", logoSrc: "/collaborations/xiaomi.png" },
  {
    id: "cha-and-chill",
    order: 5,
    name: "Cha & Chill",
    logoSrc: "/collaborations/cha-and-chill.jpg",
  },
  {
    id: "fit-elegance",
    order: 6,
    name: "Fit Elegance",
    logoSrc: "/collaborations/fit-elegance.jpg",
  },
  {
    id: "goody-bro",
    order: 7,
    name: "Goody Bro",
    logoSrc: "/collaborations/goody-bro.jpg",
  },
  {
    id: "posh-lounge",
    order: 8,
    name: "Posh Lounge",
    logoSrc: "/collaborations/posh-lounge.jpg",
  },
  { id: "prefine", order: 9, name: "Prefine", logoSrc: "/collaborations/prefine.jpg" },
  {
    id: "vibe-wear-bd",
    order: 10,
    name: "Vibe Wear BD",
    logoSrc: "/collaborations/vibe-wear-bd.jpg",
  },
  { id: "waazir", order: 11, name: "Waazir", logoSrc: "/collaborations/waazir.jpg" },
  { id: "zebra", order: 12, name: "Zebra", logoSrc: "/collaborations/zebra.jpg" },
];
