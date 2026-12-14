import type {Metadata} from "next";
import AnvilShell from "../AnvilShell";
import ListeningPage from "../ListeningPage";
import AlbumSwitch from "../AlbumSwitch";
import { getArtistAlbums } from "../catalog";

const base = "https://foveyfclihpsnwhfchib.supabase.co/storage/v1/object/public/anvil-media/non-opera-italica-der-erste-schluck";

const tracks = [
  { n: 1, title: "DER ERSTE SCHLUCK", src: `${base}/der-erste-schluck.mp3`, dur: "4:58", note: "Eine tragische Kaffee-Klage." },
];

export const metadata: Metadata = {
  title: "DER ERSTE SCHLUCK | NON OPERA ITALICA // ANVIL",
  description: "Eine tragische Kaffee-Klage. Dramatische Szene in einem Aufzug. CARNIFICINA. NULLWORKS // ANVIL.",
  alternates: { canonical: "/anvil/non-opera-italica-der-erste-schluck" },
  openGraph: {
    title: "DER ERSTE SCHLUCK",
    description: "Ich wollte doch nur einen verdammten Kaffee.",
    url: "https://nullworks.systems/anvil/non-opera-italica-der-erste-schluck",
    siteName: "NULLWORKS // ANVIL",
    type: "music.album",
    images: [{ url: `${base}/poster.png`, width: 800, height: 1200, alt: "DER ERSTE SCHLUCK poster" }]
  },
  twitter: { card: "summary_large_image", title: "DER ERSTE SCHLUCK", description: "Eine tragische Kaffee-Klage under NON OPERA ITALICA.", images: [`${base}/poster.png`] }
};

export default function Page() {
  return (
    <AnvilShell accent="#8b0000">
      <AlbumSwitch albums={getArtistAlbums("non-opera-italica")} current="non-opera-italica-der-erste-schluck" />
      <ListeningPage
        title="DER ERSTE SCHLUCK"
        eyebrow="CARNIFICINA // EINE TRAGISCHE KAFFEE-KLAGE"
        description="Eine tragische Kaffee-Klage. Dramatische Szene in einem Aufzug. Der erste Schluck eines eben bereiteten zweiten Kaffees ruft die entsetzliche Erinnerung an die erste Tasse wach, welche fünfundvierzig Minuten lang in der Mikrowelle verlassen ward. Eine Klage über Vergessen, Schuld, Ersatz und die unbarmherzige Kälte des Verlassenen. Für tiefe Kontralto, Orgel, Tuba und tiefes Orchester."
        accent="#8b0000"
        background="linear-gradient(180deg,#0a0707,#080505 52%,#030303)"
        coverSrc={`${base}/poster.png`}
        coverKind="poster"
        tracks={tracks}
        footer="ICH WOLLTE DOCH NUR EINEN VERDAMMTEN KAFFEE. // NULLWORKS // ANVIL // CARNIFICINA"
      />
    </AnvilShell>
  );
}
