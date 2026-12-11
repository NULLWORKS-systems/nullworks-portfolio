import type {Metadata} from "next";
import AnvilShell from "../AnvilShell";
import ListeningPage from "../ListeningPage";
import AlbumSwitch from "../AlbumSwitch";
import { getArtistAlbums } from "../catalog";

const base = "https://foveyfclihpsnwhfchib.supabase.co/storage/v1/object/public/anvil-media/carnificina-musa-venalis";

const tracks = [
  { n: 1, title: "ANTE PRIMUM SONUM", src: `${base}/ante-primum-sonum.mp3`, dur: "6:14" },
  { n: 2, title: "PANIS ET CANTUS", src: `${base}/panis-et-cantus.mp3`, dur: "5:53" },
  { n: 3, title: "HEREDITAS OMNIUM", src: `${base}/hereditas-omnium.mp3`, dur: "7:09" },
  { n: 4, title: "OMNIA NUMERANTUR", src: `${base}/omnia-numerantur.mp3`, dur: "5:58" },
  { n: 5, title: "MUSA VENALIS", src: `${base}/musa-venalis.mp3`, dur: "5:38" },
  { n: 6, title: "QUIS POSSIDET CANTUM?", src: `${base}/quis-possidet-cantum.mp3`, dur: "6:33" },
  { n: 7, title: "MERCATUS MUSAM DEVORAT", src: `${base}/mercatus-musam-devorat.mp3`, dur: "4:58" },
  { n: 8, title: "SINE MUSA", src: `${base}/sine-musa.mp3`, dur: "3:29" },
  { n: 9, title: "CANTO QUIA VOLO", src: `${base}/canto-quia-volo.mp3`, dur: "5:58" },
];

export const metadata: Metadata = {
  title: "CARNIFICINA MUSA VENALIS | NON OPERA ITALICA // ANVIL",
  description: "Drama lirico in nove movimenti. Latin industrial doom opera. Non omnia venalia sunt. NULLWORKS // ANVIL. CARNIFICINA.",
  alternates: { canonical: "/anvil/carnificina-musa-venalis" },
  openGraph: {
    title: "CARNIFICINA MUSA VENALIS",
    description: "Nine movements. The muse is not for sale. Non omnia venalia sunt.",
    url: "https://nullworks.systems/anvil/carnificina-musa-venalis",
    siteName: "NULLWORKS // ANVIL",
    type: "music.album",
    images: [{ url: `${base}/poster.png`, width: 800, height: 1200, alt: "CARNIFICINA MUSA VENALIS teatro poster" }]
  },
  twitter: { card: "summary_large_image", title: "CARNIFICINA MUSA VENALIS", description: "Nine movements. Non omnia venalia sunt.", images: [`${base}/poster.png`] }
};

export default function Page() {
  return (
    <AnvilShell accent="#b11116">
      <AlbumSwitch albums={getArtistAlbums("non-opera-italica")} current="carnificina-musa-venalis" />
      <ListeningPage
        title="CARNIFICINA MUSA VENALIS"
        eyebrow="CARNIFICINA // DRAMA LIRICO IN NOVE MOVIMENTI"
        description="A Latin industrial doom opera in nine movements for CARNIFICINA. The muse is not for sale. Bread sustains the body; the song is not only for bread. Desire remains. The work is handed forward unfinished. Non omnia venalia sunt."
        accent="#b11116"
        background="linear-gradient(180deg,#0a0707,#080505 52%,#030303)"
        coverSrc={`${base}/poster.png`}
        coverKind="poster"
        tracks={tracks}
        footer="NON OMNIA VENALIA SUNT. // NULLWORKS // ANVIL // CARNIFICINA"
      />
    </AnvilShell>
  );
}
