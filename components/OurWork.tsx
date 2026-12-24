'use client';

import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';

export default function OurWork() {
  const { work: w } = useLanguage().t;
  const pairs = [
    { before: 'kitchen-before', after: 'kitchen-after', title: w.kitchen },
    { before: 'living-before', after: 'living-after', title: w.living },
    { before: '6c684ac7-1333-4668-88f2-fef817785c8c', after: 'ChaletMarina7-4', title: w.chalet },
    { before: 'bedroom-before', after: 'bedroom-after', title: w.bedroom },
  ];

  return (
    <section id="work">
      <div className="in">
        <h2>{w.title}</h2>
        <div className="pairs" tabIndex={0} role="group" aria-label={w.title}>
          {pairs.map((pair) => (
            <figure key={pair.after}>
              <div className="duo">
                <div><Image src={`/images/work/${pair.before}.webp`} alt={`${pair.title}: ${w.before}`} fill sizes="(min-width: 760px) 240px, 34vw" /><span>{w.before}</span></div>
                <div><Image src={`/images/work/${pair.after}.webp`} alt={`${pair.title}: ${w.after}`} fill sizes="(min-width: 760px) 360px, 45vw" /><span className="done">{w.after}</span></div>
              </div>
              <figcaption>{pair.title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
