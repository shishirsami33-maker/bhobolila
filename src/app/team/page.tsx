import type { Metadata } from "next";
import { TeamClient } from "@/components/team/TeamClient";

export const metadata: Metadata = {
  title: "Team",
  description:
    "Meet the Founders, Core Team, and Associate Creator Network behind Bhobolila Shango — an independent creative production house in Bangladesh.",
  alternates: {
    canonical: "/team",
  },
};

export default function TeamPage() {
  return <TeamClient />;
}
