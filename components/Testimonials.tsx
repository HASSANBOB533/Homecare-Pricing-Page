'use client';

import { useLanguage } from '@/context/LanguageContext';

export default function Testimonials() {
  const { t, language } = useLanguage();
  const w = t.testimonials;

  return (
    <section className="words">
      <div className="in">
        <h2>{w.title}</h2>
        <div className="said">
          {[w.testimonial1, w.testimonial2, w.testimonial3, w.testimonial4].map((said) => (
            <blockquote key={said.name}>
              <div className="stars" role="img" aria-label={language === 'ar' ? '5 من 5 نجوم' : '5 out of 5 stars'}>★★★★★</div>
              <p>{said.text}</p>
              <footer><b>{said.name}</b><span>{said.role}</span></footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
