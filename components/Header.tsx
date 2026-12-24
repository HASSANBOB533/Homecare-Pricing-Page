'use client';

import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { bookUrl, siteUrl } from '@/lib/pricing';
import Icon from './Icon';
import LanguageToggle from './LanguageToggle';
import Logo from './Logo';

export default function Header() {
  const { t, language } = useLanguage();
  const [open, setOpen] = useState(false);

  const site = siteUrl(language);
  const links: { label: string; href: string; kind?: 'shop' | 'far' }[] = [
    { label: t.calculator.title, href: '#pricing' },
    { label: t.services.title, href: '#services' },
    { label: t.nav.about, href: `${site}#about` },
    { label: t.nav.reviews, href: `${site}reviews.html` },
    { label: t.nav.clean, href: `${site}how-we-clean.html` },
    { label: t.nav.shop, href: `${site}shop.html`, kind: 'shop' },
    { label: t.nav.questions, href: `${site}faq.html`, kind: 'far' },
  ];

  return (
    <header className="top">
      <div className="in">
        <a className="brand" href={site}><Logo /></a>
        <nav id="nav" className={`nav${open ? ' open' : ''}`} onClick={() => setOpen(false)}>
          {links.map((link) => <a key={link.href} href={link.href} className={link.kind}>{link.kind === 'shop' && <Icon name="bag" />}{link.label}</a>)}
        </nav>
        <LanguageToggle />
        <a className="login" href={`${site}log-in.html`}><Icon name="user" />{t.nav.loginShort === t.nav.login ? <span>{t.nav.login}</span> : <><span className="long">{t.nav.login}</span><span className="short">{t.nav.loginShort}</span></>}</a>
        <a className="btn small" href={bookUrl(language)}>{t.nav.bookNow}</a>
        <button
          type="button"
          className="burger"
          aria-expanded={open}
          aria-controls="nav"
          aria-label={language === 'ar' ? 'القائمة' : 'Menu'}
          onClick={() => setOpen(!open)}
        >
          <i></i><i></i>
        </button>
      </div>
    </header>
  );
}
