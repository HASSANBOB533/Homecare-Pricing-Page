// The only place to change prices and areas. Everything on the page reads from here.
// Source: BOB Home Care price list 2.0 (Dec 2025) with the founder's changes:
// deep cleaning 40 EGP a square metre (17 Dec 2026), periodical cleaning dropped (18 Dec 2026),
// areas New Cairo and Sahel only (24 Dec 2026).

export const SERVICE_AREAS = [
  { en: 'New Cairo', ar: 'القاهرة الجديدة' },
  { en: 'Sahel (North Coast)', ar: 'الساحل الشمالي' },
];

// garden: [up to 100 square metres, more than 100 square metres]
// rental: linen rental for one change, on top of the laundry; rentalMonth: the same for a month; 0 = price on request
export const APARTMENTS = [
  { key: 'studio-1br', label: 'Studio or 1 bedroom', labelAr: 'استوديو أو غرفة نوم', bedroomCount: 1, price: 1500, laundry: 400, garden: [200, 300], rental: 150, rentalMonth: 1000 },
  { key: '2br', label: '2 bedrooms', labelAr: 'غرفتا نوم', bedroomCount: 2, price: 2000, laundry: 600, garden: [300, 450], rental: 250, rentalMonth: 2000 },
  { key: '3br', label: '3 bedrooms', labelAr: '3 غرف نوم', bedroomCount: 3, price: 2500, laundry: 800, garden: [400, 600], rental: 350, rentalMonth: 2800 },
  { key: '4br', label: '4 bedrooms', labelAr: '4 غرف نوم', bedroomCount: 4, price: 3000, laundry: 1000, garden: [500, 750], rental: 450, rentalMonth: 3600 },
  { key: '5br', label: '5 bedrooms', labelAr: '5 غرف نوم', bedroomCount: 5, price: 4000, laundry: 1200, garden: [700, 1050], rental: 0, rentalMonth: 0 },
  { key: '6br', label: '6 bedrooms', labelAr: '6 غرف نوم', bedroomCount: 6, price: 5000, laundry: 1500, garden: [800, 1200], rental: 0, rentalMonth: 0 },
];

const MINIMUM_SQM = 50;
export const PER_SQM = {
  deepCleaning: 40,
  moveInOut: 40,
  moveInOutHeavy: 50,
};
export const KITCHEN_DEEP_CLEAN = 1000;
// Refundable, once for each contract year
export const LINEN_DEPOSIT = 3000;
// Working hours, every day. Later than closing only by agreement, with this extra in percent.
export const HOURS = { opens: '09:00', closes: '18:00' };
export const LATE_EXTRA = 20;

export const UPHOLSTERY_MINIMUM = 1500;
export const UPHOLSTERY = {
  armchair: 250,
  singleSeat: 350,
  twoSeater: 400,
  threeSeater: 600,
  fourSeater: 800,
  lShape: 1000,
  sectional: 1200,
  smallMattress: 400,
  largeMattress: 600,
};

export const money = (n: number) => n.toLocaleString('en-US');
export const minimumFor = (service: keyof typeof PER_SQM) => PER_SQM[service] * MINIMUM_SQM;
export { MINIMUM_SQM };

// The catalog is built from this file by home-care-sites/catalog/build.mjs
// The website: who we are, our work, reviews, questions
export const siteUrl = (language: string) => `https://www.bobhomecare.com/${language === 'en' ? 'en/' : ''}`;
export const catalogUrl = (language: string) =>
  `https://www.bobhomecare.com/catalog/BOB-Home-Care-Service-Catalog-${language === 'ar' ? 'Arabic' : 'English'}.pdf`;

export const bookUrl = (language: string) => `https://book.bobhomecare.com/${language === 'en' ? '?lang=en' : ''}`;

export type AddOns = {
  laundry?: boolean;
  linenRental?: boolean;
  gardenSize?: number;
  kitchenDeep?: boolean;
  upholsteryItems?: { [key: string]: number };
};

const upholsteryTotal = (items: { [key: string]: number } = {}) =>
  Object.entries(items).reduce(
    (sum, [item, count]) => sum + (UPHOLSTERY[item as keyof typeof UPHOLSTERY] || 0) * count,
    0
  );

// size = bedrooms for service apartments, square metres for the others
export const calculatePrice = (service: string, size: number, addOns: AddOns): number => {
  const upholstery = upholsteryTotal(addOns.upholsteryItems);

  if (service === 'serviceApartments') {
    const apartment = APARTMENTS.find((a) => a.bedroomCount === size) || APARTMENTS[0];
    const garden = addOns.gardenSize ? apartment.garden[addOns.gardenSize > 100 ? 1 : 0] : 0;
    const linen = addOns.laundry ? apartment.laundry + (addOns.linenRental ? apartment.rental : 0) : 0;
    return apartment.price + linen + garden + upholstery;
  }
  if (service === 'upholstery') return Math.max(upholstery, UPHOLSTERY_MINIMUM);

  const key = service as keyof typeof PER_SQM;
  const base = Math.max(size * PER_SQM[key], minimumFor(key));
  return key === 'deepCleaning' ? base + (addOns.kitchenDeep ? KITCHEN_DEEP_CLEAN : 0) + upholstery : base;
};
