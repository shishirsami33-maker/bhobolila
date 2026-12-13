import type { Metadata } from "next";
import { PortfolioClient } from "@/components/portfolio/PortfolioClient";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Watch short films, documentaries, commercial productions, digital films, and explore past collaborations of Bhobolila Shango.",
  alternates: {
    canonical: "/portfolio",
  },
};

export default function PortfolioPage() {
  return <PortfolioClient />;
}
