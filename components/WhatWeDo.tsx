'use client';

import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';

export default function WhatWeDo() {
  const { what: w, services: s } = useLanguage().t;
  const cards = [
    { tab: 0, photo: 'gallery-9', title: s.serviceApartments.title, text: w.apartments },
    { tab: 2, photo: 'gallery-26', title: s.deepCleaning.title, text: w.deep },
    { tab: 3, photo: 'gallery-22', title: s.moveInOut.title, text: w.move },
  ];

  return (
    <section id="what" className="tint">
      <div className="in">
        <h2>{w.title}</h2>
        <div className="offer">
          {cards.map((card) => (
            <a href={`#tab-${card.tab}`} key={card.photo}>
              <Image src={`/images/work/${card.photo}.webp`} alt="" width={1000} height={667} sizes="(min-width: 760px) 440px, 40vw" />
              <div><h3>{card.title}</h3><p>{card.text}</p></div>
            </a>
          ))}
        </div>
        <p className="also">{w.also}</p>
      </div>
    </section>
  );
}
