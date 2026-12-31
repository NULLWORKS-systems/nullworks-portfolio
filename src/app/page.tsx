import type { Metadata } from "next";
import BlueprintHome from "./components/BlueprintHome";
export const metadata: Metadata = {
  title: "Independent Systems Engineering",
  description: "NULLWORKS is an independent research and engineering company developing provider-agnostic AI infrastructure, operational continuity, assurance and consequential human-AI systems.",
  openGraph: {
    title: "NULLWORKS | AI Architecture for Consequential Systems",
    description: "NULLWORKS is an independent research and engineering company developing provider-agnostic AI infrastructure, operational continuity, assurance and consequential human-AI systems.",
    type: "website", url: "https://nullworks.systems", siteName: "NULLWORKS",
    images: [{ url: "https://nullworks.systems/nullworks-social-preview.png", width: 1200, height: 630, alt: "NULLWORKS — AI Architecture for Consequential Systems" }],
  },
  twitter: { card: "summary_large_image", title: "NULLWORKS | AI Architecture for Consequential Systems", description: "NULLWORKS is an independent research and engineering company developing provider-agnostic AI infrastructure, operational continuity, assurance and consequential human-AI systems.", images: ["https://nullworks.systems/nullworks-social-preview.png"] },
};
export default function HomePage(){ return <BlueprintHome/>; }
