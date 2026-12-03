import { Brand } from "../components/Brand";

export const TechStrip=()=>(<section className="sec" style={{paddingTop:0,paddingBottom:"3.5rem"}}><div className="text-center mu text-xs tracking-widest uppercase mb-5">Built with a modern production stack</div><div className="flex flex-wrap gap-3 justify-center">{["React","Node.js","TypeScript","Tailwind CSS","PostgreSQL"].map(s=>(<span key={s} className="tag flex items-center gap-2" style={{padding:".45rem .9rem",fontSize:".8rem"}}><Brand n={s} s={18}/>{s}</span>))}</div></section>);
