"use client";
import {useEffect,useState,type ReactNode} from "react";
import s from "./blueprint.module.css";
type Theme="system"|"light"|"dark";
const links=[["Capabilities","/capabilities"],["Products","/products"],["Evidence","/evidence"],["Research","/research"],["Company","/company"],["Contact","/contact"]];
export default function BlueprintShell({children,title}:{children:ReactNode;title?:string}){
const [theme,setTheme]=useState<Theme>("system");
useEffect(()=>{try{const t=localStorage.getItem("nw-blueprint-theme");if(t==="light"||t==="dark"||t==="system")setTheme(t);}catch{}},[]);
function change(t:Theme){setTheme(t);try{localStorage.setItem("nw-blueprint-theme",t);}catch{}}
return <main className={s.page} data-theme={theme} data-blueprint="true"><div className={s.shell}>
<header className={s.header}><a className={s.brand} href="/">NULLWORKS.</a><nav aria-label="Commercial navigation">{links.map(([n,h])=><a key={h} href={h}>{n}</a>)}</nav><label className={s.theme}>Appearance <select value={theme} onChange={e=>change(e.target.value as Theme)}><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></select></label></header>
{title?<p className={s.mono}>{title}</p>:null}
{children}
<footer className={s.footer}><span>NULLWORKS / REV 01</span><a href="/contact">Contact</a><a href="/privacy">Privacy</a></footer>
</div></main>;
}
