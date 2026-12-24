'use client';

import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { bookUrl } from '@/lib/pricing';

export default function Hero() {
  const { t, language } = useLanguage();

  return (
    <section className="hero">
      <div className="in">
        <div className="say">
          <h1>{t.hero.headline}</h1>
          <p>{t.hero.subheadline}</p>
          <div className="acts">
            <a className="btn" href="#pricing">{t.hero.getFreeQuote}</a>
            <a className="btn ghost" href={bookUrl(language)}>{t.hero.bookNow}</a>
          </div>
          <ul className="facts">{t.hero.facts.map((fact) => <li key={fact}>{fact}</li>)}</ul>
        </div>
        <div className="folded">
          <div className="sheet">
            <Image
              src="/images/hero-bedroom.jpg"
              alt={language === 'ar' ? 'اثنان من فريق بوب هوم كير يرتبان السرير' : 'Two of our team making a bed'}
              width={1920}
              height={1080}
              sizes="(min-width: 900px) 640px, 100vw"
              priority
            />
          </div>
          <svg className="flap" viewBox="0 0 100 100" aria-hidden="true">
            <path fill="#F5DD38" d="M0 0c5 4 10 6 17 6h50c15 0 27 12 27 27v50c0 7 2 12 6 17z" />
          </svg>
        </div>
      </div>
    </section>
  );
}
