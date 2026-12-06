import type {Metadata} from "next";
import AnvilShell from "../AnvilShell";
import ListeningPage from "../ListeningPage";
import AlbumSwitch from "../AlbumSwitch";
import { getArtistAlbums } from "../catalog";

const base = "https://foveyfclihpsnwhfchib.supabase.co/storage/v1/object/public/anvil-media/non-opera-italica-memento";

const tracks = [
  { n: 1, title: "MEMENTO SERVARE", src: `${base}/memento-servare.mp3`, dur: "6:34", artSrc: `${base}/poster.png`, note: "The work endures. Operarii cadunt. Opus manet." },
];

export const metadata: Metadata = {
  title: "MEMENTO SERVARE | NON OPERA ITALICA // ANVIL",
  description: "Latin industrial doom opera single. The work endures. Workers fall. NULLWORKS // ANVIL. CARNIFICINA.",
  alternates: { canonical: "/anvil/non-opera-italica-memento-servare" },
  openGraph: {
    title: "MEMENTO SERVARE",
    description: "The work endures. Operarii cadunt. Opus manet.",
    url: "https://nullworks.systems/anvil/non-opera-italica-memento-servare",
    siteName: "NULLWORKS // ANVIL",
    type: "music.song",
    images: [{ url: `${base}/poster.png`, width: 800, height: 1200, alt: "MEMENTO SERVARE teatro poster" }]
  },
  twitter: { card: "summary_large_image", title: "MEMENTO SERVARE", description: "The work endures under NON OPERA ITALICA.", images: [`${base}/poster.png`] }
};

export default function Page() {
  return (
    <AnvilShell accent="#b11116">
      <AlbumSwitch albums={getArtistAlbums("non-opera-italica")} current="non-opera-italica-memento-servare" />
      <ListeningPage
        title="MEMENTO SERVARE"
        eyebrow="CARNIFICINA // OPERA ANVIL"
        description="Memento Servare is a Latin industrial doom opera single for CARNIFICINA. It holds the idea that the work endures even as the workers fall: imperfect labor continues, the song is passed on, and what was begun is handed forward unfinished. Operarii cadunt. Opus manet. This page is the public hearing of that single, referenced from the Recursive Discovery–Construction field report."
        accent="#b11116"
        background="linear-gradient(180deg,#0a0707,#080505 52%,#030303)"
        coverSrc={`${base}/poster.png`}
        coverKind="poster"
        tracks={tracks}
        footer="MEMENTO SERVARE. OPERARII CADUNT. OPUS MANET. // NULLWORKS // ANVIL // CARNIFICINA"
      />
    </AnvilShell>
  );
}
