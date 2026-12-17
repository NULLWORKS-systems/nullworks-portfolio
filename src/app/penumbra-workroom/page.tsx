import type { Metadata } from "next";
import WorkroomClient from "./WorkroomClient";

export const metadata: Metadata = {
  title: "PENUMBRA Workroom | NULLWORKS",
  description: "Legacy workroom; live execution temporarily unavailable.",
  robots: { index: false, follow: false },
};

export default function PenumbraWorkroomPage() {
  return <><section role="status" style={{padding: "16px", border: "1px solid #826c42"}}><strong>Legacy live execution is temporarily disabled.</strong><p>Local workroom history remains available. For approved member access, use the <a href="/penumbra-workroom/shared">authenticated shared workroom</a>.</p></section><WorkroomClient /></>;
}
