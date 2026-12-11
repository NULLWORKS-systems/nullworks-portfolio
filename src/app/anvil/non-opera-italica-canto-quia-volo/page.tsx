import type {Metadata} from "next";
import AnvilShell from "../AnvilShell";
import ListeningPage from "../ListeningPage";
import AlbumSwitch from "../AlbumSwitch";
import { getArtistAlbums } from "../catalog";

const base = "https://foveyfclihpsnwhfchib.supabase.co/storage/v1/object/public/anvil-media/non-opera-italica-canto";

const tracks = [
  { n: 1, title: "SINE MUSA", src: `${base}/sine-musa.mp3`, dur: "3:29", note: "Without the muse. Pure tone. No voice required." },
  { n: 2, title: "CANTO QUIA VOLO", src: `${base}/canto-quia-volo.mp3`, dur: "5:58", note: "I sing because I want to. Desire remains. Pretium non est finis." },
];

export const metadata: Metadata = {
  title: "CANTO QUIA VOLO | NON OPERA ITALICA // ANVIL",
  description: "Latin industrial doom opera pair. Sine Musa and Canto Quia Volo. I sing because I want to. NULLWORKS // ANVIL. CARNIFICINA.",
  alternates: { canonical: "/anvil/non-opera-italica-canto-quia-volo" },
  openGraph: {
    title: "CANTO QUIA VOLO",
    description: "I sing because I want to. Sine Musa. Pretium non est finis.",
    url: "https://nullworks.systems/anvil/non-opera-italica-canto-quia-volo",
    siteName: "NULLWORKS // ANVIL",
    type: "music.album",
  },
  twitter: { card: "summary", title: "CANTO QUIA VOLO", description: "I sing because I want to under NON OPERA ITALICA." }
};

export default function Page() {
  return (
    <AnvilShell accent="#b11116">
      <AlbumSwitch albums={getArtistAlbums("non-opera-italica")} current="non-opera-italica-canto-quia-volo" />
      <ListeningPage
        title="CANTO QUIA VOLO"
        eyebrow="CARNIFICINA // OPERA ANVIL"
        description="Sine Musa is the tone without the voice. Canto Quia Volo is the voice that continues because it wants to. The desire remains even when the sound is silent. Numbers serve the song; the song is not only for bread. Pretium non est finis. This pair is the public hearing of that position under NON OPERA ITALICA."
        accent="#b11116"
        background="linear-gradient(180deg,#0a0707,#080505 52%,#030303)"
        tracks={tracks}
        footer="SINE MUSA. CANTO QUIA VOLO. PRETIUM NON EST FINIS. // NULLWORKS // ANVIL // CARNIFICINA"
      />
    </AnvilShell>
  );
}
