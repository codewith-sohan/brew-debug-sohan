import { AppProvider } from './store';
import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Menu from './components/Menu';
import SpinWheel from './components/SpinWheel';
import BottleFlip from './components/BottleFlip';
import BrandExperience from './components/BrandExperience';
import Instagram from './components/Instagram';
import Payment from './components/Payment';
import Footer from './components/Footer';
import CartSidebar from './components/CartSidebar';
import PaymentModal from './components/PaymentModal';
import PrizeModal from './components/PrizeModal';
import Toast from './components/Toast';
import MusicGenerator from './components/MusicGenerator';

export default function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-ink text-cream font-body selection:bg-gold selection:text-ink">
        <div className="grain-overlay"></div>
        <Cursor />
        <Navbar />
        
        <main>
          <Hero />
          <Stats />
          <Menu />
          <SpinWheel />
          <BottleFlip />
          <BrandExperience />
          <Instagram />
          <Payment />
        </main>

        <Footer />
        
        <CartSidebar />
        <PaymentModal />
        <PrizeModal />
        <Toast />
        <MusicGenerator />
      </div>
    </AppProvider>
  );
}
