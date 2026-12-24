'use client';

import { useLanguage } from '@/context/LanguageContext';

export default function HowItWorks() {
  const { howItWorks: h } = useLanguage().t;

  return (
    <section className="visit">
      <div className="in">
        <h2>{h.title}</h2>
        <ol className="steps wide six">
          {[h.step1, h.step2, h.step3, h.step4, h.step5, h.step6].map((step) => (
            <li key={step.title}><h3>{step.title}</h3><p>{step.description}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
