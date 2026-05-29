import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { EventsSection } from '@/components/EventsSection';
import { BestiarySection } from '@/components/BestiarySection';
import { MerchSubmitSection } from '@/components/MerchSubmitSection';
import { Footer } from '@/components/Footer';
import { GrainOverlay } from '@/components/GrainOverlay';
import { SmoothScroll } from '@/components/SmoothScroll';
import { AmbientCursor } from '@/components/AmbientCursor';
import { getSiteContent } from '@/lib/siteContent';

export const dynamic = 'force-dynamic';

export default async function Page(){
  const content = await getSiteContent();

  return <main>
    <SmoothScroll />
    <Header site={content.site} nav={content.nav} />
    <Hero hero={content.hero} />
    <EventsSection events={content.events} />
    <BestiarySection bestiary={content.bestiary} />
    <MerchSubmitSection merch={content.merch} submit={content.submit} />
    <Footer footer={content.footer} />
    <AmbientCursor />
    <GrainOverlay />
  </main>
}
