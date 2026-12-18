import { Barlow_Condensed, Inter, Jost } from 'next/font/google';
import './globals.css';
import Loader from '@/components/Loader';
import Achtergrond from '@/components/Achtergrond';
import Cursor from '@/components/Cursor';
import ScrollProgress from '@/components/ScrollProgress';
import RevealObserver from '@/components/RevealObserver';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import CookieBanner from '@/components/CookieBanner';
import { site } from '@/data/site';

const kop = Barlow_Condensed({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--font-kop', display: 'swap' });
const tekst = Inter({ subsets: ['latin'], variable: '--font-tekst', display: 'swap' });
const logo = Jost({ subsets: ['latin'], weight: ['300', '500'], variable: '--font-logo', display: 'swap' });

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Mazel Automotives | Occasions, import en inruil in Zaandam',
    template: '%s | Mazel Automotives',
  },
  description:
    'Mazel Automotives in Zaandam: goede occasions met een eerlijk verhaal en een duidelijke prijs, import op maat, inruil en garantiepakketten. Bel of app 06 84 49 13 76.',
  openGraph: {
    type: 'website',
    locale: 'nl_NL',
    siteName: 'Mazel Automotives',
    url: '/',
  },
};

export const viewport = { themeColor: '#050505' };

const introScript = `try{if(sessionStorage.getItem('mazel-intro'))document.documentElement.dataset.gezien='1'}catch(e){}`;
const zonderJs = `.loader{display:none!important}[data-reveal],.hero-in,.regel>span{opacity:1!important;translate:none!important;transform:none!important}`;

export default function RootLayout({ children }) {
  const bedrijf = {
    '@context': 'https://schema.org',
    '@type': 'AutoDealer',
    name: site.naam,
    url: site.url,
    telephone: '+31684491376',
    email: site.email,
    legalName: site.bedrijf,
    ...(site.adres.straat && {
      address: {
        '@type': 'PostalAddress',
        streetAddress: site.adres.straat,
        postalCode: site.adres.postcodePlaats.slice(0, 7),
        addressLocality: site.adres.postcodePlaats.slice(8),
        addressCountry: 'NL',
      },
    }),
    ...(site.openingstijdenGoogle?.length && { openingHours: site.openingstijdenGoogle }),
  };

  return (
    <html lang="nl" className={`${kop.variable} ${tekst.variable} ${logo.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <noscript>
          <style dangerouslySetInnerHTML={{ __html: zonderJs }} />
        </noscript>
      </head>
      <body>
        <a href="#inhoud" className="sla-over">
          Ga direct naar de inhoud
        </a>
        <Loader />
        <Achtergrond />
        <ScrollProgress />
        <Cursor />
        <RevealObserver />
        <Header />
        <main id="inhoud">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <CookieBanner />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bedrijf) }} />
      </body>
    </html>
  );
}
