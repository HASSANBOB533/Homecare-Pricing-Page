'use client';

import { useLanguage } from '@/context/LanguageContext';

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();
  const other = language === 'en' ? 'ar' : 'en';

  return (
    <button type="button" className="lang" lang={other} aria-label={other === 'ar' ? 'العربية' : 'English'} onClick={() => setLanguage(other)}>
      <span>{other === 'ar' ? 'العربية' : 'English'}</span><b>{other === 'ar' ? 'ع' : 'EN'}</b>
    </button>
  );
}
