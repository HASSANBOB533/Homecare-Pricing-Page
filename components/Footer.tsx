'use client';

import { useLanguage } from '@/context/LanguageContext';
import { bookUrl, catalogUrl, siteUrl } from '@/lib/pricing';
import Icon from './Icon';
import Logo from './Logo';

const SOCIAL = [
  ['facebook', 'https://www.facebook.com/BestofBedzHomeCare/', 'Facebook'],
  ['instagram', 'https://www.instagram.com/bob_homecare/', 'Instagram'],
  ['youtube', 'https://www.youtube.com/@BOBHomeCare', 'YouTube'],
  ['linkedin', 'https://www.linkedin.com/company/best-of-bedz/', 'LinkedIn'],
  ['google', 'https://www.google.com/maps?cid=6494643952048438406', 'BOB Home Care on Google'],
] as const;

export default function Footer() {
  const { t, language } = useLanguage();
  const f = t.footer;
  const site = siteUrl(language);

  return (
    <footer className="foot" id="contact">
      <div className="in close">
        <div>
          <h2>{f.ready}</h2>
          <p>{f.readyText}</p>
        </div>
        <a className="btn" href={bookUrl(language)}>{t.nav.bookNow}</a>
      </div>
      <div className="in cols">
        <div>
          <Logo />
          <p className="tagline">{f.tagline}</p>
          <div className="social">
            {SOCIAL.map(([icon, href, name]) => <a key={icon} href={href} aria-label={name}><Icon name={icon} /></a>)}
          </div>
        </div>
        <div>
          <h3>{f.contact}</h3>
          <ul>
            <li><a href="tel:+201273518887" dir="ltr">+20 127 351 8887</a></li>
            <li><a href="https://wa.me/201273518887">{language === 'ar' ? 'واتساب' : 'WhatsApp'}</a></li>
            <li><a href="mailto:cs@bobhomecare.com">cs@bobhomecare.com</a></li>
            <li>{f.location}</li>
            <li>{f.hours}</li>
          </ul>
        </div>
        <div>
          <h3>{f.website}</h3>
          <ul>
            <li><a href={site}>{f.home}</a></li>
            <li><a href={`${site}reviews.html`}>{t.nav.reviews}</a></li>
            <li><a href={`${site}how-we-clean.html`}>{t.nav.clean}</a></li>
            <li><a href={`${site}shop.html`}>{t.nav.shop}</a></li>
            <li><a href={`${site}faq.html`}>{t.nav.questions}</a></li>
            <li><a href={catalogUrl(language)}>{t.services.downloadCatalog}</a></li>
          </ul>
        </div>
        <div>
          <h3>{t.serviceAreas.title}</h3>
          <p>{t.serviceAreas.cairo}</p>
          <p><a href={`${site}sahel-cleaning.html`}>{t.serviceAreas.northCoast}</a></p>
          <p>{f.payment}</p>
        </div>
      </div>
      <div className="in legal">
        <span>{f.copyright}</span>
        <a href={`${site}privacy-policy.html`}>{f.privacy}</a>
      </div>
    </footer>
  );
}
