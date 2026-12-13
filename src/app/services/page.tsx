import type { Metadata } from "next";
import { ServicesClient } from "@/components/services/ServicesClient";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Bhobolila Shango production divisions: Short-Form Video & Reels, Short Film Production, Documentary & Storytelling, Screenwriting, and supporting filmmaking craft.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return <ServicesClient />;
}
