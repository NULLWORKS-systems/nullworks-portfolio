import type {Metadata} from "next";
import AnvilShell from "../AnvilShell";
import ListeningPage from "../ListeningPage";
import AlbumSwitch from "../AlbumSwitch";
import { getArtistAlbums } from "../catalog";

const base = "https://foveyfclihpsnwhfchib.supabase.co/storage/v1/object/public/anvil-media/non-opera-italica-christmas-in-big-bear-lake";

const tracks = [
  { n: 1, title: "CHRISTMAS IN BIG BEAR LAKE", src: `${base}/christmas-in-big-bear-lake.mp3`, dur: "5:54", note: "A hearthside winter air." },
];

export const metadata: Metadata = {
  title: "CHRISTMAS IN BIG BEAR LAKE | NON OPERA ITALICA // ANVIL",
  description: "A Christmas mountain song. A hearthside winter air for contralto, organ and low orchestra. CARNIFICINA. NULLWORKS // ANVIL.",
  alternates: { canonical: "/anvil/non-opera-italica-christmas-in-big-bear-lake" },
  openGraph: {
    title: "CHRISTMAS IN BIG BEAR LAKE",
    description: "The mountain feels like home.",
    url: "https://nullworks.systems/anvil/non-opera-italica-christmas-in-big-bear-lake",
    siteName: "NULLWORKS // ANVIL",
    type: "music.album",
    images: [{ url: `${base}/poster.png`, width: 800, height: 1200, alt: "CHRISTMAS IN BIG BEAR LAKE poster" }]
  },
  twitter: { card: "summary_large_image", title: "CHRISTMAS IN BIG BEAR LAKE", description: "A Christmas mountain song under NON OPERA ITALICA.", images: [`${base}/poster.png`] }
};

export default function Page() {
  return (
    <AnvilShell accent="#4a6a7a">
      <AlbumSwitch albums={getArtistAlbums("non-opera-italica")} current="non-opera-italica-christmas-in-big-bear-lake" />
      <ListeningPage
        title="CHRISTMAS IN BIG BEAR LAKE"
        eyebrow="CARNIFICINA // A CHRISTMAS MOUNTAIN SONG"
        description="A Christmas song set in Big Bear Lake — where the snow settles deep on Snow Summit and Bear Mountain, the pines stand quiet along the North Shore, and friends gather at Moon Camp and cozy cabins for fireside meals, music, and family together. A winter refuge where locals, for a little while, quietly escape the holiday madness and remember what the season is really for — good company, mountain air, and home. A hearthside winter air for contralto, organ and low orchestra."
        accent="#4a6a7a"
        background="linear-gradient(180deg,#0a0d10,#080a0c 52%,#030303)"
        coverSrc={`${base}/poster.png`}
        coverKind="poster"
        tracks={tracks}
        footer="THE MOUNTAIN FEELS LIKE HOME. // NULLWORKS // ANVIL // CARNIFICINA"
      />
    </AnvilShell>
  );
}
