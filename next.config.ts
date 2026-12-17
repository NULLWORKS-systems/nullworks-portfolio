import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/nullworks", destination: "/", permanent: true },
      { source: "/tac-ops", destination: "/ori-tac-ops", permanent: true },
      { source: "/jp", destination: "/japan", permanent: true },
      { source: "/oi", destination: "/field-notes", permanent: true },
      { source: "/live-learning-forest", destination: "/forest", permanent: true },
      { source: "/digital-employees", destination: "/digital-workforce", permanent: true },
      { source: "/anvil-records", destination: "/anvil/releases", permanent: true },
      { source: "/nan-wisdom", destination: "/anvil/nan-wisdom", permanent: true },
      { source: "/non-opera-italica", destination: "/anvil/non-opera-italica", permanent: true },
      { source: "/9v-vex-likes-sex", destination: "/anvil/9-volt", permanent: true },
      { source: "/vex-overdose-venice", destination: "/anvil/9-volt", permanent: true },
      { source: "/smart-as-shit/paper.pdf", destination: "/smart-as-shit/paper.pdf.pdf", permanent: false },
      { source: "/smart-as-shit/poster.png", destination: "/smart-as-shit/poster.png.pdf", permanent: false },
      { source: "/smart-as-shit/poster.pdf", destination: "/smart-as-shit/poster.png.pdf", permanent: false },
      // WEB-ARCHITECTURE-003 consolidations
      { source: "/architecture", destination: "/capabilities", permanent: true },
      { source: "/proof", destination: "/evidence", permanent: true },
      { source: "/jetro", destination: "/japan", permanent: true },
      { source: "/triage", destination: "/capabilities", permanent: false },
    ];
  },
  typescript: { ignoreBuildErrors: true },
};

export default nextConfig;
