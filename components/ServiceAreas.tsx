'use client';

import { useLanguage } from '@/context/LanguageContext';

export default function ServiceAreas() {
  const { serviceAreas: areas } = useLanguage().t;

  return (
    <section className="tint">
      <div className="in">
        <h2>{areas.title}</h2>
        <p style={{ marginTop: 14 }}>{areas.samePrices}</p>
        <div className="two" style={{ marginTop: 36 }}>
          <div><h3>{areas.cairo}</h3></div>
          <div>
            <h3>{areas.northCoast}<span className="new">{areas.northCoastBadge}</span></h3>
            <p style={{ marginTop: 10 }}>{areas.northCoastList}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
