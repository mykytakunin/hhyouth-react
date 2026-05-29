'use client';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ease, stagger } from '@/lib/motionConfig';
import type { SiteContent } from '@/lib/siteContent';

export function Hero({ hero }:{ hero: SiteContent['hero'] }){
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, .45], [0, 96]);
  const scale = useTransform(scrollYProgress, [0, .45], [1.06, 1.16]);

  return <section className="hero" id="top">
    <div className="hero-light hero-light-left" aria-hidden="true" />
    <div className="hero-light hero-light-right" aria-hidden="true" />
    <motion.div className="hero-media" style={{y, scale}}>
      <Image src={hero.image} alt={hero.imageAlt} fill priority unoptimized sizes="(max-width: 900px) 100vw, 82vw" className="cover"/>
    </motion.div>
    <div className="hero-shade" />
    <motion.div className="hero-content" variants={stagger} initial="hidden" animate="visible">
      <div className="eyebrow">{hero.eyebrow}</div>
      <h1>{hero.title.map((line,i)=><motion.span key={`${line}-${i}`} variants={{hidden:{opacity:0,y:80,filter:'blur(20px)'},visible:{opacity:1,y:0,filter:'blur(0)',transition:{duration:1.35,delay:i*.08,ease}}}}>{line}</motion.span>)}</h1>
      <motion.p variants={{hidden:{opacity:0,y:22},visible:{opacity:1,y:0,transition:{duration:.9,delay:.55,ease}}}}>{hero.text}</motion.p>
      <motion.a href={hero.ctaHref} className="line-link" variants={{hidden:{opacity:0,y:20},visible:{opacity:1,y:0,transition:{duration:.9,delay:.75,ease}}}}>{hero.ctaLabel} <span>↗</span></motion.a>
    </motion.div>
    <div className="hero-spark" aria-hidden="true">✦</div>
    <div className="hero-script">{hero.script.split('\n').map((line, index)=><span key={`${line}-${index}`}>{line}</span>)}</div>
    <div className="hero-rail" aria-hidden="true">{hero.rail.map((line, index)=><span key={`${line}-${index}`}>{line}</span>)}</div>
    <a className="scroll-dot" href={hero.ctaHref} aria-label="Прокрутить вниз">↓</a>
  </section>
}
