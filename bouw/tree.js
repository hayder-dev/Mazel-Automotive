import Loader from '@/components/Loader';
import Achtergrond from '@/components/Achtergrond';
import Cursor from '@/components/Cursor';
import ScrollProgress from '@/components/ScrollProgress';
import RevealObserver from '@/components/RevealObserver';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import Home from '@/app/page';
import Voorraad from '@/app/voorraad/page';
import AutoPagina from '@/app/voorraad/[slug]/page';
import ImportPagina from '@/app/import/page';
import InruilPagina from '@/app/inruilen/page';
import ContactPagina from '@/app/contact/page';
import GarantiePagina from '@/app/garantie/page';
import PrivacyPagina from '@/app/privacy/page';
import OverOnsPagina from '@/app/over-ons/page';
import CookieBanner from '@/components/CookieBanner';
import Bedankt from '@/app/bedankt/page';
import NietGevonden from '@/app/not-found';

export async function pagina(route, slug) {
  switch (route) {
    case 'home': return <Home />;
    case 'voorraad': return <Voorraad />;
    case 'auto': return await AutoPagina({ params: Promise.resolve({ slug }) });
    case 'import': return <ImportPagina />;
    case 'inruilen': return <InruilPagina />;
    case 'contact': return <ContactPagina />;
    case 'garantie': return <GarantiePagina />;
    case 'privacy': return <PrivacyPagina />;
    case 'over-ons': return <OverOnsPagina />;
    case 'bedankt': return <Bedankt />;
    default: return <NietGevonden />;
  }
}

export function Chrome({ children }) {
  return (
    <>
      <a href="#inhoud" className="sla-over">Ga direct naar de inhoud</a>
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
    </>
  );
}
