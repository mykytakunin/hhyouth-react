'use client';

import Image from 'next/image';
import { useRef } from 'react';
import type { CSSProperties } from 'react';
import type { SiteContent } from '@/lib/siteContent';
import { SectionReveal } from './SectionReveal';

export function BestiarySection({ bestiary }:{ bestiary: SiteContent['bestiary'] }){
  const stripRef = useRef<HTMLDivElement>(null);
  const scroll = (direction: -1 | 1) => {
    stripRef.current?.scrollBy({ left: direction * 360, behavior: 'smooth' });
  };

  return <section className="bestiary scene" id="бестиарий">
    <SectionReveal className="scene-title bestiary-head">
      <div><h2>{bestiary.title}</h2><span aria-hidden="true">+</span></div>
      <p>{bestiary.intro}</p>
      <a href={bestiary.allHref}>{bestiary.allLabel} ↗</a>
      <div className="strip-controls">
        <button aria-label="Предыдущие персонажи" onClick={() => scroll(-1)}>←</button>
        <button aria-label="Следующие персонажи" onClick={() => scroll(1)}>→</button>
      </div>
    </SectionReveal>
    <div className="people-strip" ref={stripRef}>
      {bestiary.people.map((p,i)=><article className="person-card" key={`${p.name}-${i}`} style={{'--i':i} as CSSProperties}>
        <div className="person-photo">
          <Image src={p.image} alt={`Портрет: ${p.name}`} fill unoptimized sizes="(max-width: 900px) 72vw, 20vw" className="cover"/>
        </div>
        <div className="person-info"><h3>{p.name}</h3><p>{p.role}</p><small>{p.district}</small></div>
        <span className="person-plus" aria-hidden="true">+</span>
        <div className="person-fact">{p.fact}</div>
      </article>)}
    </div>
  </section>
}
