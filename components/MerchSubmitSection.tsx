import Image from 'next/image';
import type { SiteContent } from '@/lib/siteContent';
import { SectionReveal } from './SectionReveal';

export function MerchSubmitSection({ merch, submit }:{ merch: SiteContent['merch']; submit: SiteContent['submit'] }){
  return <section className="split scene">
    <SectionReveal className="merch-panel" >
      <div id="мерч" className="anchor-target" />
      <h2>{merch.title}</h2>
      <div className="merch-grid">
        {merch.items.map((item, index)=><figure key={`${item.src}-${index}`} className="merch-thumb">
          <Image src={item.src} alt={item.alt} fill unoptimized sizes="(max-width: 900px) 29vw, 13vw" className="cover"/>
          <figcaption>0{index + 1}</figcaption>
        </figure>)}
      </div>
      <p>{merch.text}</p>
      <a className="line-link" href={merch.ctaHref}>{merch.ctaLabel} <span>↗</span></a>
    </SectionReveal>
    <SectionReveal className="submit-panel" >
      <div id="предложи" className="anchor-target" />
      <div id="форум" className="anchor-target anchor-target--forum" />
      <div className="train-blur">
        <Image src={submit.image} alt="" fill unoptimized sizes="50vw" className="cover"/>
      </div>
      <h2>{submit.title}</h2>
      <p>{submit.text}</p>
      <a className="line-link" href={submit.ctaHref}>{submit.ctaLabel} <span>↗</span></a>
      <div className="smile" aria-hidden="true">◡̈</div>
    </SectionReveal>
  </section>
}
