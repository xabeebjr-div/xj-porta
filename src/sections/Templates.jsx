import { useState } from "react";
import { Brand } from "../components/Brand";
import { Icon } from "../components/Icons";
import { Mock } from "../components/Mockups";
import { SectionHead } from "../components/SectionHead";
import { CFG } from "../config";
import { TEMPLATES } from "../data";

const Card=({x})=>(<article className="glass p-4 flex flex-col h-full"><div className="im"><Mock k={x.k}/></div><div className="p-3 pt-5 flex flex-col flex-1"><h3 className="text-xl font-semibold">{x.t}</h3><p className="mu text-sm mt-2">{x.d}</p><div className="flex flex-wrap gap-2 mt-4">{x.b.map(b=>(<span key={b} className="badge">{b}</span>))}</div><div className="flex flex-wrap gap-2 mt-4 flex-1 content-start">{x.s.map(s=>(<span key={s} className="tag flex items-center gap-1.5"><Brand n={s} s={14}/>{s}</span>))}</div><div className="grid grid-cols-2 gap-3 mt-6 pt-5" style={{borderTop:"1px solid var(--bd)"}}><a className="btn btn-p justify-center" href={CFG.github} target="_blank" rel="noopener"><Icon n="gh" s={16}/> View Code</a><a className="btn justify-center" href="#contact">Contact Me</a></div></div></article>);
export const Templates=({limit})=>{const[f,sf]=useState("All");const all=["All","React","Node.js","Supabase","PostgreSQL"];const list=TEMPLATES.filter(t=>f==="All"||t.s.includes(f)).slice(0,limit||99);return (<section className="sec"><SectionHead k="Portfolio" t="Projects I’ve Built" d="Full-stack systems that show how I design, structure and build real applications." a={limit&&(<a className="btn" href="#templates">View all projects <Icon n="arrow" s={16}/></a>)}/>{!limit&&(<div className="flex gap-2 flex-wrap mb-8">{all.map(a=>(<button key={a} onClick={()=>sf(a)} className="btn" style={f===a?{borderColor:"var(--ac)",color:"var(--ac)"}:{}}>{a}</button>))}</div>)}<div className="grid md:grid-cols-2 gap-6">{list.map(x=>(<Card key={x.t} x={x}/>))}</div></section>)};
