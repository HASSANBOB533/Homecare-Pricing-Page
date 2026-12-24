'use client';

import { useLanguage } from '@/context/LanguageContext';

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();
  const other = language === 'en' ? 'ar' : 'en';

  return (
    <button type="button" className="lang" lang={other} onClick={() => setLanguage(other)}>
      {other === 'ar' ? 'العربية' : 'English'}
    </button>
  );
}
