'use client';

import { useLanguage } from '@/context/LanguageContext';
import { siteUrl } from '@/lib/pricing';

// Prices only. Who we are, our work, reviews and questions live on the website
export default function Hero() {
  const { t, language } = useLanguage();
  const site = siteUrl(language);
  const links = [
    [`${site}#about`, t.nav.about],
    [`${site}#work`, t.nav.work],
    [`${site}reviews.html`, t.nav.reviews],
  ];

  return (
    <section className="hero sub">
      <div className="in">
        <div className="say">
          <h1>{t.hero.headline}</h1>
          <p>{t.hero.subheadline}</p>
          <p className="new">{t.hero.newHere} {links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}</p>
        </div>
      </div>
    </section>
  );
}
