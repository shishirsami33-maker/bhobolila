export interface FounderProfile {
  id: string;
  name: string;
  designation: string;
  photoSrc: string;
  whatsappDisplay?: string;
  whatsappHref?: string;
  email?: string;
  websiteDisplay?: string;
  websiteHref?: string;
  linkedin: string;
  facebook: string;
  instagram: string;
}

export const founders: FounderProfile[] = [
  {
    id: "shishir-sami",
    name: "Md Shahriar Shishir Sami",
    designation: "Founder & CEO",
    photoSrc: "/founders/shishir-sami.jpg",
    whatsappDisplay: "+880 1816-729550",
    whatsappHref: "https://wa.me/8801816729550",
    email: "shishirsami33@gmail.com",
    websiteDisplay: "www.shishirsami.com",
    websiteHref: "https://www.shishirsami.com",
    linkedin: "https://www.linkedin.com/in/shishirsami",
    facebook: "https://www.facebook.com/shahriarshishirsami",
    instagram: "https://www.instagram.com/_shi_shir_33",
  },
  {
    id: "pial-mahmud",
    name: "Pial Mahmud",
    designation: "Co-Founder & Chief Creative Director",
    photoSrc: "/founders/pial-mahmud.jpg",
    linkedin: "https://www.linkedin.com/in/pial-mahmud-399207350/",
    facebook: "https://www.facebook.com/pialmahmud143/",
    instagram: "https://www.instagram.com/piaaaal_3/",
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
