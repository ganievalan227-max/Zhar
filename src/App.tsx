import { CartProvider } from './cart';
import { CartDrawer, Nav, ToastStack, TopTicker } from './components/Chrome';
import { Hero, MarqueeDivider } from './components/Hero';
import { ComboSection, FaqSection, Footer, ReviewsSection, SpotsSection, WhySection } from './components/InfoSections';
import { BuilderSection, MenuSection } from './components/MenuSection';

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-paper text-ink font-body">
        <TopTicker />
        <Nav />
        <main>
          <Hero />
          <MarqueeDivider text="Жар · Смэш · Огонь" className="bg-ink text-butter" flameClass="text-fire" dur="22s" />
          <MenuSection />
          <BuilderSection />
          <WhySection />
          <MarqueeDivider text="Хруст · Мясо · Соус" className="bg-butter text-ink" flameClass="text-fire" dur="26s" />
          <ReviewsSection />
          <ComboSection />
          <FaqSection />
          <SpotsSection />
        </main>
        <Footer />
        <CartDrawer />
        <ToastStack />
        <div className="noise" aria-hidden="true" />
      </div>
    </CartProvider>
  );
}
