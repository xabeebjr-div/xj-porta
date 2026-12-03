import { useState, useEffect } from "react";
import { PAGES } from "../data";

export const usePage=()=>{const g=()=>PAGES.find(p=>p[0]===location.hash.slice(1))?location.hash.slice(1):"home";const[p,s]=useState(g);useEffect(()=>{const f=()=>{s(g());window.scrollTo(0,0)};addEventListener("hashchange",f);return()=>removeEventListener("hashchange",f)},[]);return p};
