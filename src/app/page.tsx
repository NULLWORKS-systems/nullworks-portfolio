import type { Metadata } from "next";
import BlueprintHome from "./components/BlueprintHome";
export const metadata: Metadata = { title: "Independent Systems Engineering", description: "NULLWORKS designs intelligent systems, operational assurance and applied research." };
export default function HomePage(){ return <BlueprintHome/>; }