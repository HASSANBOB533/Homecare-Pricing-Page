'use client';

import { useLanguage } from '@/context/LanguageContext';

export default function WhyChooseUs() {
  const { whyChooseUs: w } = useLanguage().t;

  return (
    <section id="about">
      <div className="in">
        <h2>{w.title}</h2>
        <p className="lead">{w.text}</p>
        <ul className="why">
          {[w.experience, w.trained, w.equipment, w.checklists, w.ecoFriendly, w.guarantee].map((reason) => (
            <li key={reason.title}><h3>{reason.title}</h3><p>{reason.description}</p></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
