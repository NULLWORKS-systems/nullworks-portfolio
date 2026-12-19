import type {Metadata} from "next";
import AnvilShell from "../AnvilShell";
import ListeningPage from "../ListeningPage";
import AlbumSwitch from "../AlbumSwitch";
import { getArtistAlbums } from "../catalog";

const base = "https://foveyfclihpsnwhfchib.supabase.co/storage/v1/object/public/anvil-media/weihnachten-ist-nicht-vorbei";

const tracks = [
  { n: 1, title: "DEZEMBER OHNE ENDE", src: `${base}/dezember-ohne-ende.mp3`, dur: "5:12" },
  { n: 2, title: "DER TOTE WEIHNACHTSBAUM", src: `${base}/der-tote-weihnachtsbaum.mp3`, dur: "5:09" },
  { n: 3, title: "DIE LICHTER DES VERDERBENS", src: `${base}/die-lichter-des-verderbens.mp3`, dur: "4:50" },
  { n: 4, title: "DAS LETZTE GESCHENK", src: `${base}/das-letzte-geschenk.mp3`, dur: "4:52" },
  { n: 5, title: "SIE KOMMEN ALLE", src: `${base}/sie-kommen-alle.mp3`, dur: "5:08" },
  { n: 6, title: "DER VERBRANNTE BRATEN", src: `${base}/der-verbrannte-braten.mp3`, dur: "4:45" },
  { n: 7, title: "WANN GEHT IHR HEIM?", src: `${base}/wann-geht-ihr-heim.mp3`, dur: "5:30" },
  { n: 8, title: "STILLE NACHT, ENDLICH", src: `${base}/stille-nacht-endlich.mp3`, dur: "5:49" },
  { n: 9, title: "BIS NÄCHSTES JAHR", src: `${base}/bis-naechstes-jahr.mp3`, dur: "5:24" },
];

export const metadata: Metadata = {
  title: "WEIHNACHTEN IST NICHT VORBEI | NON OPERA ITALICA // ANVIL",
  description: "Ein deutsches Weihnachts-Doom-Opernwerk in neun Bewegungen. Gesungen von CARNIFICINA. Weihnachtsmusik für Menschen, die Weihnachtsmusik hassen. NULLWORKS // ANVIL.",
  alternates: { canonical: "/anvil/weihnachten-ist-nicht-vorbei" },
  openGraph: {
    title: "WEIHNACHTEN IST NICHT VORBEI",
    description: "Neun Bewegungen. Bis nächstes Jahr.",
    url: "https://nullworks.systems/anvil/weihnachten-ist-nicht-vorbei",
    siteName: "NULLWORKS // ANVIL",
    type: "music.album",
    images: [{ url: `${base}/poster.png`, width: 800, height: 1200, alt: "WEIHNACHTEN IST NICHT VORBEI poster" }]
  },
  twitter: { card: "summary_large_image", title: "WEIHNACHTEN IST NICHT VORBEI", description: "Ein deutsches Weihnachts-Doom-Opernwerk in neun Bewegungen.", images: [`${base}/poster.png`] }
};

export default function Page() {
  return (
    <AnvilShell accent="#8b0000">
      <AlbumSwitch albums={getArtistAlbums("non-opera-italica")} current="weihnachten-ist-nicht-vorbei" />
      <ListeningPage
        title="WEIHNACHTEN IST NICHT VORBEI"
        eyebrow="CARNIFICINA // EIN DEUTSCHES WEIHNACHTS-DOOM-OPERNWERK IN NEUN BEWEGUNGEN"
        description="Weihnachtsmusik für Menschen, die Weihnachtsmusik hassen. Ein deutsches Weihnachts-Doom-Opernwerk in neun Bewegungen für CARNIFICINA. Dezember ohne Ende. Der tote Baum. Die Lichter des Verderbens. Das letzte Geschenk. Sie kommen alle. Der verbrannte Braten. Wann geht ihr heim? Stille Nacht, endlich. Bis nächstes Jahr."
        accent="#8b0000"
        background="linear-gradient(180deg,#0a0707,#080505 52%,#030303)"
        coverSrc={`${base}/poster.png`}
        coverKind="poster"
        tracks={tracks}
        footer="BIS NÄCHSTES JAHR. // NULLWORKS // ANVIL // CARNIFICINA"
        playAllLabel="DAS LEIDEN BEGINNT"
        loopAlbum={true}
      />
    </AnvilShell>
  );
}
