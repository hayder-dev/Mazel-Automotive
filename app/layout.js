import { Barlow_Condensed, Inter, Jost } from 'next/font/google';
import './globals.css';
import SiteShell from '@/components/SiteShell';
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

export const viewport = { themeColor: '#ffffff' };

const zonderJs = `.loader{display:none!important}[data-reveal],.hero-in,.regel>span{opacity:1!important;translate:none!important;transform:none!important}`;

export default function RootLayout({ children }) {

  return (
    <html lang="nl" className={`${kop.variable} ${tekst.variable} ${logo.variable}`} suppressHydrationWarning>
      <head>
        <noscript>
          <style dangerouslySetInnerHTML={{ __html: zonderJs }} />
        </noscript>
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
