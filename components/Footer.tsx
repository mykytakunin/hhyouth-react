import type { SiteContent } from '@/lib/siteContent';

export function Footer({ footer }:{ footer: SiteContent['footer'] }){
  return <footer className="footer">
    <div className="footer-brand">
      <span>{footer.brand}</span>
      <small>{footer.note.split('\n').map((line, index)=><span key={`${line}-${index}`}>{line}</span>)}</small>
    </div>
    <nav aria-label="Социальные сети">
      {footer.socials.map(item => <a href={item.href} key={`${item.label}-${item.href}`}>{item.label}</a>)}
    </nav>
    <div className="footer-meta">
      <span>{footer.legal}</span>
      <span>{footer.locale}</span>
    </div>
  </footer>
}
