import Image from 'next/image';
import type { SiteContent } from '@/lib/siteContent';
import { SectionReveal } from './SectionReveal';

export function EventsSection({ events }:{ events: SiteContent['events'] }){
  return <section className="events scene scene--flush" id="события">
    <div className="event-stage">
      <Image src={events.image} alt={events.imageAlt} fill unoptimized sizes="100vw" className="cover"/>
      <SectionReveal className="event-title"><h2>{events.title}</h2><span>↗</span></SectionReveal>
      <div className="event-list">
        {events.items.map(e=><article key={`${e.date}-${e.title}`}>
          <time>{e.date}</time><div><h3>{e.title}</h3><p>{e.note}</p></div><span>↗</span>
        </article>)}
      </div>
      <a className="event-link" href={events.allHref}>{events.allLabel} <span>↗</span></a>
    </div>
  </section>
}
