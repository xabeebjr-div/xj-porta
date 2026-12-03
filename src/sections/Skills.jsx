import { Brand } from "../components/Brand";
import { IBox } from "../components/Icons";
import { SectionHead } from "../components/SectionHead";
import { SKILLS } from "../data";

export const Skills=()=>(<section className="sec"><SectionHead k="Core Engineering" t="Technical Skills" d="Full-stack capability from pixel to production infrastructure."/><div className="grid md:grid-cols-3 gap-6">{SKILLS.map(([i,t,l])=>(<div key={t} className="glass p-6"><div className="flex items-center gap-4"><IBox n={i}/><div><h3 className="font-semibold leading-tight">{t}</h3><p className="mu text-xs mt-1">{l.length} technologies</p></div></div><div className="grid grid-cols-1 gap-2 mt-6">{l.map(s=>(<div key={s} className="flex items-center gap-3 px-3 py-2.5 rounded-xl" style={{background:"rgba(255,255,255,.04)",border:"1px solid var(--bd)"}}><Brand n={s}/><span className="text-sm">{s}</span></div>))}</div></div>))}</div></section>);
