import type { Metadata } from "next";
import BlueprintShell from "../components/BlueprintShell";
import s from "../components/blueprint.module.css";
export const metadata: Metadata = { title: "Evidence | NULLWORKS", description: "What was built, how it was tested, what was demonstrated, and what remains unverified." };
const items=[["CIRIS","Public assurance proof point for governed human-AI interaction boundaries.","/ciris-proof"],["Field receipts","Reproducible tests, failure boundaries, and explicit unknowns.","/proof"],["Operational systems","Working software and field systems across maintenance, assurance, and recovery.","/products"]];
export default function Evidence(){return <BlueprintShell title="01 / EVIDENCE"><h1>Evidence before claims.</h1><p>Problem. What was built. How it was tested. What was demonstrated. What remains unverified.</p><div className={s.cards}>{items.map(([t,d,h])=><a className={s.card} key={t} href={h}><h3>{t}</h3><p>{d}</p></a>)}</div></BlueprintShell>;}
