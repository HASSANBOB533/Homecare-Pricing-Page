'use client';

import { useLanguage } from '@/context/LanguageContext';

export default function WhyChooseUs() {
  const { different: d, whyChooseUs: w } = useLanguage().t;

  const rows = [
    [d.equipment, d.youProvide],
    [d.supplies, d.youBuy],
    [d.steam, d.notAvailable],
    [d.trained, d.basicLabor],
    [d.guarantee, d.noRecourse],
    [d.supervision, d.noOversight],
  ];

  return (
    <section id="about">
      <div className="in">
        <h2>{d.title}</h2>
        <div className="tw both">
          <table>
            <thead><tr><th scope="col">{d.weInclude}</th><th scope="col">{d.budgetCompetitors}</th></tr></thead>
            <tbody>{rows.map(([we, they]) => <tr key={we}><th scope="row">{we}</th><td>{they}</td></tr>)}</tbody>
          </table>
        </div>
        <h2 style={{ marginTop: 'var(--gap)' }}>{w.title}</h2>
        <ul className="why">
          {[w.experience, w.trained, w.ecoFriendly, w.guarantee, w.checklists, w.equipment].map((reason) => (
            <li key={reason.title}><h3>{reason.title}</h3><p>{reason.description}</p></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
