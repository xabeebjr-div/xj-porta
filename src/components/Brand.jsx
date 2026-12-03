import { IC } from "./Icons";

const gp=(d,c)=>()=>(<path d={d} fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>);
const tx=(bg,t,c,fs)=>()=>(<g><rect x="2" y="2" width="20" height="20" rx="4" fill={bg}/><text x="12" y="16" textAnchor="middle" fontSize={fs||10} fontWeight="700" fill={c} fontFamily="Inter,sans-serif">{t}</text></g>);
const reactL=()=>(<g fill="none" stroke="#61dafb" strokeWidth="1.2"><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/><circle cx="12" cy="12" r="1.8" fill="#61dafb" stroke="none"/></g>);
export const BL={
"React":reactL,"React.js":reactL,
"Next.js":()=>(<g><circle cx="12" cy="12" r="11" fill="#fff"/><path d="M8.5 7.5v9M8.5 7.5l7 9M15.5 7.5v5" stroke="#000" strokeWidth="1.6" fill="none" strokeLinecap="round"/></g>),
"TypeScript":tx("#3178c6","TS","#fff"),
"JavaScript (ES6+)":tx("#f7df1e","JS","#000"),
"Tailwind CSS":()=>(<path d="M12 6c-2.7 0-4.4 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3C13.4 10.8 14.5 12 17 12c2.7 0 4.4-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C15.6 7.2 14.5 6 12 6zM7 12c-2.7 0-4.4 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3C8.4 16.8 9.5 18 12 18c2.7 0 4.4-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C10.6 13.2 9.5 12 7 12z" fill="#38bdf8"/>),
"Node.js":()=>(<g><path d="M12 2l8.7 5v10L12 22l-8.7-5V7z" fill="#5fa04e"/><text x="12" y="15.5" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff" fontFamily="Inter,sans-serif">N</text></g>),
"Python":()=>(<g><rect x="3" y="2" width="12" height="12" rx="5" fill="#3776ab"/><rect x="9" y="10" width="12" height="12" rx="5" fill="#ffd43b"/><circle cx="7.5" cy="6" r="1.2" fill="#fff"/><circle cx="16.5" cy="18" r="1.2" fill="#3776ab"/></g>),
"PostgreSQL":()=>(<g><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6c0 1.7-3.6 3-8 3S4 7.7 4 6z" fill="#336791"/><ellipse cx="12" cy="6" rx="8" ry="3" fill="#6aa0d4"/></g>),
"Express":()=>(<g><rect x="2" y="2" width="20" height="20" rx="4" fill="#1f2937" stroke="#94a3b8" strokeWidth=".8"/><text x="12" y="16" textAnchor="middle" fontSize="10" fontStyle="italic" fontWeight="700" fill="#fff" fontFamily="Inter,sans-serif">ex</text></g>),
"Supabase":()=>(<path d={IC.bolt} fill="#3ecf8e"/>),
"Docker":()=>(<g><path d="M2 12.5h18.5c1 0 1.8-.6 2-1.5-1-.3-1.8-.8-2.2-1.6-.6.6-1.3.8-2 .6-.3-1.4-1.3-2.2-2.2-2.7-.3 1.2.1 2.2.9 3H2z" fill="#2496ed"/><path d="M2 12.5c.3 4 3.4 7 9 7 5.700 0 8.700-3.200 9.300-7z" fill="#2496ed"/><g fill="#fff"><rect x="5" y="9.500" width="2.400" height="2.200"/><rect x="8" y="9.500" width="2.400" height="2.200"/><rect x="11" y="9.500" width="2.400" height="2.200"/><rect x="8" y="7" width="2.400" height="2.200"/><rect x="11" y="7" width="2.400" height="2.200"/></g></g>),
"Git/GitHub":gp(IC.gh,"#e5e7eb"),
"Linux Administration":()=>(<g><ellipse cx="12" cy="13" rx="6" ry="8" fill="#1f2937" stroke="#e5e7eb" strokeWidth=".8"/><ellipse cx="12" cy="14.500" rx="3.600" ry="5.500" fill="#f8fafc"/><circle cx="10.200" cy="8" r="1" fill="#fff"/><circle cx="13.800" cy="8" r="1" fill="#fff"/><path d="M10.500 10l1.500 1.200 1.500-1.200z" fill="#fbbf24"/><ellipse cx="8.500" cy="21" rx="3" ry="1.300" fill="#f59e0b"/><ellipse cx="15.500" cy="21" rx="3" ry="1.300" fill="#f59e0b"/></g>),
"REST APIs":tx("#6366f1","API","#fff",8),
"JSON Architecture":tx("#f59e0b","{ }","#000",11),
"Cloud Workflows":gp("M7 18a4 4 0 01-.5-8 5.500 5.500 0 0110.700-1.200A4.500 4.500 0 0117 18H7z","#38bdf8"),
"Cloud Tunneling":gp("M7 18a4 4 0 01-.5-8 5.500 5.500 0 0110.700-1.200A4.500 4.500 0 0117 18H7zM9 14h6M13 12l2 2-2 2","#38bdf8"),
"Modern UI Frameworks":gp(IC.layers,"#a78bfa"),
"Responsive Design":gp("M4 5h12v10H4zM18 9h3v8h-3zM8 19h4","#34d399"),
"State Management":gp("M4 7h16M4 12h16M4 17h10","#f472b6"),
"AI-assisted Rapid Prototyping":()=>(<path d="M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800L12 3zM19 16l.8 2.200L22 19l-2.200.8L19 22l-.8-2.200L16 19l2.200-.8z" fill="#fbbf24"/>)};
export const Brand=({n,s=22})=>{const f=BL[n];return (<svg width={s} height={s} viewBox="0 0 24 24" style={{flex:"none"}}>{f?f():(<text x="12" y="16" textAnchor="middle" fontSize="11" fill="#38bdf8" fontWeight="700">{n[0]}</text>)}</svg>)};
