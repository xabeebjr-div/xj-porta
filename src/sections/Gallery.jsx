import { Mock } from "../components/Mockups";
import { SectionHead } from "../components/SectionHead";

export const Gallery=()=>(<section className="sec"><SectionHead k="Visual Showcase" t="Interfaces Built to Impress" d="A look at the dashboards and platforms behind my projects."/><div className="grid md:grid-cols-3 gap-6">{[["SaaS Dashboard",1,"md:col-span-2"],["Real Estate Platform",0,""],["Admin Portal",2,""],["E-Commerce Suite",3,"md:col-span-2"]].map(([t,k,s])=>(<div key={t} className={"glass p-3 "+s}><div className="im"><Mock k={k}/></div><div className="flex items-center justify-between px-1 pt-3"><span className="text-sm font-semibold">{t}</span><span className="mu text-xs">Preview</span></div></div>))}</div></section>);
