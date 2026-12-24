'use client';

import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { bookUrl } from '@/lib/pricing';
import LanguageToggle from './LanguageToggle';
import Logo from './Logo';

export default function Header() {
  const { t, language } = useLanguage();
  const [open, setOpen] = useState(false);

  const links = [
    { label: t.whyChooseUs.title, href: '#about' },
    { label: t.what.title, href: '#what' },
    { label: t.nav.pricing, href: '#pricing' },
    { label: t.services.title, href: '#services' },
    { label: t.faq.title, href: '#questions' },
  ];

  return (
    <header className="top">
      <div className="in">
        <a className="brand" href={`https://www.bobhomecare.com/${language === 'en' ? 'en/' : ''}`}><Logo /></a>
        <nav id="nav" className={`nav${open ? ' open' : ''}`} onClick={() => setOpen(false)}>
          {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
        </nav>
        <LanguageToggle />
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
