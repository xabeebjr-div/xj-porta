import { useState, useEffect } from "react";

export const Metric=({v,l,n})=>{const[x,sx]=useState(0);useEffect(()=>{let i=0;const t=setInterval(()=>{i+=n/30;if(i>=n){i=n;clearInterval(t)}sx(Math.round(i))},30);return()=>clearInterval(t)},[]);return (<div className="stat"><div className="text-3xl font-bold grad" style={{fontFamily:"Space Grotesk,sans-serif"}}>{x}{v}</div><div className="mu text-xs mt-1">{l}</div></div>)};
