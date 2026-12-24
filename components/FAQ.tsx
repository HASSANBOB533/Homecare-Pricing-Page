'use client';

import { useLanguage } from '@/context/LanguageContext';

export default function FAQ() {
  const { faq } = useLanguage().t;

  return (
    <section id="questions">
      <div className="in narrow">
        <h2 style={{ marginBottom: 24 }}>{faq.title}</h2>
        {[faq.q1, faq.q2, faq.q3, faq.q4, faq.q5].map((q) => (
          <details className="q" key={q.question}>
            <summary><h3>{q.question}</h3></summary>
            <div><p>{q.answer}</p></div>
          </details>
        ))}
      </div>
    </section>
  );
}
