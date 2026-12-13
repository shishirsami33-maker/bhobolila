import type { Metadata } from "next";
import { ContactClient } from "@/components/contact/ContactClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach Bhobolila Shango for film productions, storytelling collaborations, documentaries, and creative inquiries in Bangladesh.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
