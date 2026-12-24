'use client';

import { ReactNode, useEffect, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { APARTMENTS, KITCHEN_DEEP_CLEAN, MINIMUM_SQM, PER_SQM, UPHOLSTERY, catalogUrl, minimumFor, money } from '@/lib/pricing';

function Prices({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="tw">
      <table>
        <thead><tr>{head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r}>{row.map((cell, c) => (c ? <td key={c}>{cell}</td> : <th key={c} scope="row">{cell}</th>))}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Services() {
  const { t, language } = useLanguage();
  const [active, setActive] = useState(0);
  // A link to #tab-2 opens that price list
  useEffect(() => {
    const open = () => {
      const wanted = /^#tab-([0-4])$/.exec(window.location.hash);
      if (wanted) setActive(Number(wanted[1]));
    };
    open();
    window.addEventListener('hashchange', open);
    return () => window.removeEventListener('hashchange', open);
  }, []);
  const s = t.services;
  const ar = language === 'ar';
  const egp = (n: number) => `${money(n)} ${t.common.egp}`;
  const sqm = (n: number) => (ar ? `${n} متر` : `${n} m²`);
  const size = ar ? 'المساحة' : 'Size';
  const price = ar ? 'السعر' : 'Price';
  const name = (row: (typeof APARTMENTS)[number]) => (ar ? row.labelAr : row.label);

  const tabs: { title: string; subtitle: string; head: string[]; rows: ReactNode[][]; notes: string[] }[] = [
    {
      ...s.serviceApartments,
      head: [s.serviceApartments.bedrooms, s.serviceApartments.basePrice, s.serviceApartments.laundry],
      rows: APARTMENTS.map((row) => [name(row), egp(row.price), <span key="l" dir="ltr">+{money(row.laundry)}</span>]),
      notes: [
        `${s.serviceApartments.garden}: ${s.serviceApartments.gardenPrice}.`,
        `${s.serviceApartments.hospitalityItems}: ${s.serviceApartments.priceOnRequest}.`,
      ],
    },
    {
      ...s.linenRental,
      head: [s.serviceApartments.bedrooms, s.linenRental.perChange, s.linenRental.perMonth],
      rows: APARTMENTS.map((row) => [name(row), ...[row.rental, row.rentalMonth].map((n) => (n ? egp(n) : s.linenRental.onRequest))]),
      notes: [
        `${s.linenRental.onTop} ${s.linenRental.includes} ${s.linenRental.notIncluded}`,
        `${s.linenRental.depositTitle}. ${s.linenRental.deposit}`,
      ],
    },
    {
      ...s.deepCleaning,
      head: [size, price],
      rows: [
        [ar ? `حتى ${MINIMUM_SQM} متر` : `Up to ${MINIMUM_SQM} m²`, egp(minimumFor('deepCleaning'))],
        ...[100, 150, 200].map((n) => [sqm(n), egp(n * PER_SQM.deepCleaning)]),
        [s.deepCleaning.kitchenAddon, <span key="k" dir="ltr">+{money(KITCHEN_DEEP_CLEAN)}</span>],
      ],
      notes: [`${s.deepCleaning.pricePerSqm}. ${s.deepCleaning.includesSteam}.`],
    },
    {
      ...s.moveInOut,
      head: [ar ? 'الحالة' : 'Condition', ar ? 'للمتر' : 'Per m²', ar ? 'أقل طلب' : 'Smallest order'],
      rows: [
        [s.moveInOut.normal, egp(PER_SQM.moveInOut), egp(minimumFor('moveInOut'))],
        [s.moveInOut.heavy, egp(PER_SQM.moveInOutHeavy), egp(minimumFor('moveInOutHeavy'))],
      ],
      notes: [],
    },
    {
      ...s.upholstery,
      head: [ar ? 'القطعة' : 'Piece', price],
      rows: (Object.keys(UPHOLSTERY) as (keyof typeof UPHOLSTERY)[]).map((key) => [s.upholstery[key], egp(UPHOLSTERY[key])]),
      notes: [`${s.upholstery.minimum}.`],
    },
  ];
  const tab = tabs[active];

  return (
    <section id="services">
      <div className="in">
        <h2>{s.title}</h2>
        <div className="tabs" role="tablist" aria-label={s.title}>
          {tabs.map((item, index) => (
            <button key={index} type="button" role="tab" id={`tab-${index}`} aria-controls="panel" aria-selected={active === index} onClick={() => setActive(index)}>
              {item.title}
            </button>
          ))}
        </div>
        <div className="panel" role="tabpanel" id="panel" aria-labelledby={`tab-${active}`}>
          <div>
            <h3>{tab.title}</h3>
            <p>{tab.subtitle}</p>
            {tab.notes.map((note) => <p className="note" key={note}>{note}</p>)}
          </div>
          <Prices head={tab.head} rows={tab.rows} />
        </div>
        <div className="acts">
          <a className="btn line" href={catalogUrl(language)} target="_blank" rel="noopener noreferrer">{s.downloadCatalog}</a>
        </div>
      </div>
    </section>
  );
}
