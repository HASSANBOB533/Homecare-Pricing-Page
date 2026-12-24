'use client';

import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { APARTMENTS, KITCHEN_DEEP_CLEAN, MINIMUM_SQM, UPHOLSTERY, UPHOLSTERY_MINIMUM, calculatePrice, money } from '@/lib/pricing';
import { trackQuoteRequest } from '@/lib/analytics';
import Icon from './Icon';

const NO_EXTRAS = {
  laundry: false,
  linenRental: false,
  gardenSize: 0,
  kitchenDeep: false,
  upholsteryItems: {} as { [key: string]: number },
};
const PIECES = Object.keys(UPHOLSTERY) as (keyof typeof UPHOLSTERY)[];

export default function PricingCalculator() {
  const { t, language } = useLanguage();
  const c = t.calculator;
  const [serviceType, setServiceType] = useState('serviceApartments');
  const [size, setSize] = useState(0);
  const [bedroomSelection, setBedroomSelection] = useState('studio-1br');
  const [addOns, setAddOns] = useState(NO_EXTRAS);

  const services = [
    { value: 'serviceApartments', label: t.services.serviceApartments.title },
    { value: 'deepCleaning', label: t.services.deepCleaning.title },
    { value: 'moveInOut', label: `${t.services.moveInOut.title}: ${t.services.moveInOut.normal}` },
    { value: 'moveInOutHeavy', label: `${t.services.moveInOut.title}: ${t.services.moveInOut.heavy}` },
    { value: 'upholstery', label: t.services.upholstery.title },
  ];
  const isApartment = serviceType === 'serviceApartments';
  const isSofas = serviceType === 'upholstery';
  const byMeter = !isApartment && !isSofas;
  const withPieces = isApartment || isSofas || serviceType === 'deepCleaning';

  const apartment = APARTMENTS.find((a) => a.key === bedroomSelection) || APARTMENTS[0];
  const apartmentName = language === 'ar' ? apartment.labelAr : apartment.label;
  const estimatedPrice = calculatePrice(serviceType, isApartment ? apartment.bedroomCount : size, addOns);
  const smallest = (isSofas && estimatedPrice === UPHOLSTERY_MINIMUM) || (byMeter && size <= MINIMUM_SQM);
  const plus = (n: number) => <b><bdi dir="ltr">+{money(n)}</bdi></b>;

  const setPiece = (key: string, count: number) => {
    const items = { ...addOns.upholsteryItems };
    if (count > 0) items[key] = count;
    else delete items[key];
    setAddOns({ ...addOns, upholsteryItems: items });
  };

  const sendQuote = () => {
    trackQuoteRequest(serviceType, estimatedPrice);
    const comma = language === 'ar' ? '، ' : ', ';
    const parts = [`${c.hello} ${services.find((s) => s.value === serviceType)?.label}`];
    if (isApartment) parts.push(apartmentName);
    if (byMeter && size) parts.push(language === 'ar' ? `${size} متر` : `${size} m²`);
    if (isApartment && addOns.laundry) parts.push(addOns.linenRental && apartment.rental ? c.withLinen : c.withLaundry);
    if (isApartment && addOns.gardenSize) parts.push(`${c.gardenSize}: ${addOns.gardenSize}`);
    if (serviceType === 'deepCleaning' && addOns.kitchenDeep) parts.push(c.kitchenDeep);
    if (withPieces) PIECES.forEach((key) => addOns.upholsteryItems[key] && parts.push(`${t.services.upholstery[key]} × ${addOns.upholsteryItems[key]}`));
    const message = `${parts.join(comma)}. ${c.estimatedPrice}: ${money(estimatedPrice)} ${t.common.egp}`;
    const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '201273518887';
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const pieces = (
    <ul className="pieces">
      {PIECES.map((key) => {
        const count = addOns.upholsteryItems[key] || 0;
        const label = t.services.upholstery[key];
        return (
          <li key={key}>
            <span>{label}</span>
            <b>{money(UPHOLSTERY[key])} {t.common.egp}</b>
            <span className="count">
              <button type="button" disabled={!count} aria-label={`${language === 'ar' ? 'أقل' : 'Less'}: ${label}`} onClick={() => setPiece(key, count - 1)}>−</button>
              <span aria-live="polite">{count}</span>
              <button type="button" aria-label={`${language === 'ar' ? 'أكثر' : 'More'}: ${label}`} onClick={() => setPiece(key, count + 1)}>+</button>
            </span>
          </li>
        );
      })}
    </ul>
  );

  return (
    <section id="pricing" className="tint">
      <div className="in">
        <h2>{c.title}</h2>
        <div className="calc">
          <div>
            <div className="field">
              <label htmlFor="service">{c.selectService}</label>
              <select
                id="service"
                value={serviceType}
                onChange={(e) => {
                  setServiceType(e.target.value);
                  setSize(0);
                  setBedroomSelection('studio-1br');
                  setAddOns(NO_EXTRAS);
                }}
              >
                {services.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
            </div>

            {isApartment && (
              <div className="field">
                <label htmlFor="bedrooms">{c.propertySize}</label>
                <select id="bedrooms" value={bedroomSelection} onChange={(e) => setBedroomSelection(e.target.value)}>
                  {APARTMENTS.map((a) => <option key={a.key} value={a.key}>{language === 'ar' ? a.labelAr : a.label}</option>)}
                </select>
              </div>
            )}

            {byMeter && (
              <div className="field">
                <label htmlFor="size">{c.enterSizeInSqm}</label>
                <input id="size" type="number" inputMode="numeric" min="0" placeholder="100" value={size || ''} onChange={(e) => setSize(Math.max(0, Number(e.target.value)))} />
              </div>
            )}

            {isApartment && (
              <div className="field">
                <span className="name">{c.addOns}</span>
                <label className="check">
                  <input
                    type="checkbox"
                    checked={addOns.laundry}
                    onChange={(e) => setAddOns({ ...addOns, laundry: e.target.checked, linenRental: e.target.checked && addOns.linenRental })}
                  />
                  <span>{c.laundry}</span>{plus(apartment.laundry)}
                </label>
                {addOns.laundry && apartment.rental > 0 && (
                  <label className="check">
                    <input type="checkbox" checked={addOns.linenRental} onChange={(e) => setAddOns({ ...addOns, linenRental: e.target.checked })} />
                    <span>{c.linenRental}</span>{plus(apartment.rental)}
                  </label>
                )}
              </div>
            )}
            {isApartment && (
              <div className="field">
                <label htmlFor="garden">{c.gardenSize}</label>
                <input id="garden" type="number" inputMode="numeric" min="0" placeholder="0" value={addOns.gardenSize || ''} onChange={(e) => setAddOns({ ...addOns, gardenSize: Math.max(0, Number(e.target.value)) })} />
              </div>
            )}

            {serviceType === 'deepCleaning' && (
              <div className="field">
                <span className="name">{c.addOns}</span>
                <label className="check">
                  <input type="checkbox" checked={addOns.kitchenDeep} onChange={(e) => setAddOns({ ...addOns, kitchenDeep: e.target.checked })} />
                  <span>{c.kitchenDeep}</span>{plus(KITCHEN_DEEP_CLEAN)}
                </label>
              </div>
            )}

            {isSofas && <div className="field"><span className="name">{c.upholsteryItems}</span>{pieces}</div>}
            {withPieces && !isSofas && (
              <details className="field extra" key={serviceType}>
                <summary>{c.upholsteryItems}</summary>
                {pieces}
              </details>
            )}
          </div>

          <div className="answer">
            <p>{c.estimatedPrice}</p>
            <div className="sum" aria-live="polite">{money(estimatedPrice)} <small>{t.common.egp}</small></div>
            {smallest && <p>{c.minimumApplies}</p>}
            <button type="button" className="btn" onClick={sendQuote}><Icon name="wa" />{c.getQuote}</button>
            <p>{c.confirm}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
