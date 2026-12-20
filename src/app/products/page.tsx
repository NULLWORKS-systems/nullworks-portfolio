import type { Metadata } from "next";
import BlueprintShell from "../components/BlueprintShell";
import s from "../components/blueprint.module.css";
export const metadata: Metadata = { title: "Products | NULLWORKS", description: "Systems and products classified by availability. Experimental work is labeled as such." };
const items=[["Available","Contact pathway and commercial intake","/contact"],["Pilot","Operational assurance and field systems","/evidence"],["Prototype","PMARS and related physical systems","/pmar"],["Research","Portus Lunaris and applied investigations","/portus-lunaris"],["Internal","Digital workforce and operational workrooms","/digital-workforce"]];
export default function Products(){return <BlueprintShell title="01 / PRODUCTS"><h1>Systems catalog.</h1><p>Classified by availability. Experimental projects are not presented as commercially available.</p><div className={s.cards}>{items.map(([status,t,h])=><a className={s.card} key={t} href={h}><span className={s.mono}>{status}</span><h3>{t}</h3></a>)}</div></BlueprintShell>;}
