'use client';

import { useState } from 'react';
import type { NavLink, SiteContent } from '@/lib/siteContent';

export function Header({ site, nav }:{ site: SiteContent['site']; nav: NavLink[] }){
  const [open, setOpen] = useState(false);

  return <header className="site-header" data-open={open}>
    <a className="brand" href="#top">{site.brand}</a>
    <nav aria-label="Главная навигация">
      {nav.map(link=><a key={`${link.label}-${link.href}`} href={link.href}>{link.label}</a>)}
    </nav>
    <div className="header-meta">
      <span>{site.location}</span>
      <button aria-label={open ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={open} onClick={() => setOpen(value => !value)}>
        <span/>
        <span/>
      </button>
    </div>
    <div className="mobile-menu" aria-hidden={!open}>
      {nav.map(link=><a key={`${link.label}-${link.href}`} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}
    </div>
  </header>
}
