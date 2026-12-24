'use client';

import { useLanguage } from '@/context/LanguageContext';

export default function SpecialOffers() {
  const { offers } = useLanguage().t;

  return (
    <section className="after">
      <div className="in">
        <h2>{offers.title}</h2>
        <ul className="offers">
          {[offers.propertyManager, offers.referral, offers.emergency, offers.late].map((offer) => (
            <li key={offer.title}><h3>{offer.title}</h3><p>{offer.description}</p></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
