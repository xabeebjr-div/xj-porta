import { Footer } from "./components/Footer";
import { Nav } from "./components/Nav";
import { usePage } from "./hooks/usePage";
import { About } from "./sections/About";
import { CTA } from "./sections/CTA";
import { Contact } from "./sections/Contact";
import { Gallery } from "./sections/Gallery";
import { Hero } from "./sections/Hero";
import { Skills } from "./sections/Skills";
import { TechStrip } from "./sections/TechStrip";
import { Templates } from "./sections/Templates";
import { Why } from "./sections/Why";
import { Work } from "./sections/Work";

export const App=()=>{const p=usePage();return (<><Nav page={p}/><main key={p} className="fade">{p==="home"&&(<><Hero/><TechStrip/><Templates limit={2}/><Gallery/><Why/><CTA/></>)}{p==="templates"&&(<><Templates/><CTA/></>)}{p==="about"&&(<><About/><CTA/></>)}{p==="work"&&(<><Work/><Why/></>)}{p==="skills"&&(<><Skills/><CTA/></>)}{p==="contact"&&(<Contact/>)}</main><Footer/></>)};
export default App;
