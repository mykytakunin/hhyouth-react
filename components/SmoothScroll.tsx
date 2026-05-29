'use client';
import Lenis from '@studio-freight/lenis';
import { useEffect } from 'react';
export function SmoothScroll(){
  useEffect(()=>{
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(reduced) return;
    const lenis = new Lenis({ lerp: 0.08, wheelMultiplier: 0.85, smoothWheel: true });
    let raf = 0;
    const tick = (time:number) => { lenis.raf(time); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); };
  },[]);
  return null;
}
