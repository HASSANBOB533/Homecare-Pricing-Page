'use client';

import { useLanguage } from '@/context/LanguageContext';
import { trackWhatsAppClick } from '@/lib/analytics';
import Icon from './Icon';

const NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '201273518887';

export default function WhatsAppButton() {
  const { language } = useLanguage();
  const text = language === 'ar' ? 'مرحباً، أريد حجز تنظيف.' : 'Hello, I would like to book a cleaning.';

  return (
    <a
      className="float"
      href={`https://wa.me/${NUMBER}?text=${encodeURIComponent(text)}`}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick('floating_button')}
      aria-label={language === 'ar' ? 'تواصل معنا على واتساب' : 'Message us on WhatsApp'}
    >
      <Icon name="wa" />
    </a>
  );
}
