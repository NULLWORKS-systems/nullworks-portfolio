import type { Metadata } from "next";
import BlueprintShell from "../components/BlueprintShell";
export const metadata: Metadata = { title: "Contact | NULLWORKS", description: "Bring us a problem. You do not need to know the solution first." };
export default function Contact(){return <BlueprintShell title="01 / CONTACT"><h1>Bring us a problem.</h1><p>Customers do not need to know the solution before contacting us. Describe the outcome, the constraints, and what failure costs.</p><p><a className="cta" href="mailto:masoncalcolsol@gmail.com?subject=NULLWORKS%20problem">Email NULLWORKS ↗</a></p><p><a className="cta" href="https://calendly.com/nullworks">Book a consultation ↗</a></p></BlueprintShell>;}
