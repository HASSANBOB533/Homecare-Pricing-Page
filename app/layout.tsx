import type { Metadata } from 'next';
import './globals.css';
import './site.css';
import './price.css';
import Script from 'next/script';

export const metadata: Metadata = {
  metadataBase: new URL('https://pricing.bobhomecare.com'),
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/images/mark.svg', type: 'image/svg+xml' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  authors: [{ name: 'BOB Home Care' }],
  creator: 'BOB Home Care',
  publisher: 'BOB Home Care',
  robots: { index: true, follow: true },
};

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || '';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#009A56" />
        <meta name="msapplication-TileColor" content="#009A56" />
        
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Alexandria:wght@300..800&family=Manrope:wght@400..800&display=swap" />

        {/* Google Analytics */}
        {GA_ID && (
          <>
            <Script
              strategy="afterInteractive"
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            />
            <Script
              id="google-analytics"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${GA_ID}');
                `,
              }}
            />
          </>
        )}
        
        {/* JSON-LD Schema */}
        <Script
          id="json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'Best of Bedz Home Care',
              alternateName: 'BOB Home Care',
              description: 'Home and apartment cleaning in New Cairo and on the North Coast, Egypt',
              url: 'https://pricing.bobhomecare.com',
              telephone: '+201273518887',
              email: 'cs@bobhomecare.com',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Business Plus Complex',
                addressLocality: 'New Cairo',
                addressRegion: 'Cairo',
                addressCountry: 'EG',
              },
              openingHoursSpecification: {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: [
                  'Monday',
                  'Tuesday',
                  'Wednesday',
                  'Thursday',
                  'Friday',
                  'Saturday',
                  'Sunday',
                ],
                opens: '09:00',
                closes: '18:00',
              },
              priceRange: '$$',
              sameAs: [
                'https://www.facebook.com/BestofBedzHomeCare/',
                'https://www.instagram.com/bob_homecare/',
                'https://www.youtube.com/@BOBHomeCare',
                'https://www.linkedin.com/company/best-of-bedz/',
              ],
              areaServed: ['New Cairo', 'North Coast'],
            }),
          }}
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
