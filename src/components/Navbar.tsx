import { useState, useEffect } from 'react';
import { useAppContext } from '../store';
import { ShoppingCart, X, Menu as MenuIcon } from 'lucide-react';

export default function Navbar() {
  const { cart, setIsCartOpen } = useAppContext();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isBannerVisible, setIsBannerVisible] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled ? 'bg-navy/80 backdrop-blur-md shadow-lg' : 'bg-transparent'
        } h-16 flex items-center justify-between px-6 md:px-12`}
      >
        {/* Left: Logo */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold to-gold-light flex items-center justify-center text-ink font-bold font-display italic">
            B&D
          </div>
          <span className="font-display italic text-xl text-cream hidden sm:block">
            Brew & Debug
          </span>
        </div>

        {/* Center: Links (Desktop) */}
        <div className="hidden md:flex items-center gap-8 font-mono text-[11px] uppercase tracking-[2px] text-cream/80">
          <a href="#menu" className="hover:text-gold transition-colors">Menu</a>
          <a href="#spin" className="hover:text-gold transition-colors">Spin & Win</a>
          <a href="#instagram" className="hover:text-gold transition-colors">Instagram</a>
          <a href="#payment" className="hover:text-gold transition-colors">Pay</a>
        </div>

        {/* Right: Cart & Mobile Menu */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 text-cream hover:text-gold transition-colors"
          >
            <ShoppingCart size={20} />
            {cartItemCount > 0 && (
              <span className="absolute top-0 right-0 w-4 h-4 bg-gold text-ink rounded-full text-[10px] font-bold flex items-center justify-center">
                {cartItemCount}
              </span>
            )}
          </button>
          <button 
            className="md:hidden text-cream p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-navy/95 backdrop-blur-md pt-24 px-6 flex flex-col gap-6 font-mono text-lg uppercase tracking-widest text-center">
          <a href="#menu" onClick={() => setIsMobileMenuOpen(false)} className="text-cream hover:text-gold py-4 border-b border-mid">Menu</a>
          <a href="#spin" onClick={() => setIsMobileMenuOpen(false)} className="text-cream hover:text-gold py-4 border-b border-mid">Spin & Win</a>
          <a href="#instagram" onClick={() => setIsMobileMenuOpen(false)} className="text-cream hover:text-gold py-4 border-b border-mid">Instagram</a>
          <a href="#payment" onClick={() => setIsMobileMenuOpen(false)} className="text-cream hover:text-gold py-4 border-b border-mid">Pay</a>
        </div>
      )}

      {/* IG Banner */}
      {isBannerVisible && (
        <div className="fixed top-16 left-0 right-0 z-30 bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] py-2 px-4 flex items-center justify-center gap-4 shadow-md">
          <span className="text-white text-xs md:text-sm font-medium text-center">
            Follow @vivid4usohan and unlock ₹10 OFF every order
          </span>
          <a 
            href="https://www.instagram.com/vivid4usohan" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-white text-ink text-xs px-3 py-1 rounded-full font-bold hover:bg-cream transition-colors whitespace-nowrap"
          >
            Follow
          </a>
          <button 
            onClick={() => setIsBannerVisible(false)}
            className="text-white/80 hover:text-white absolute right-4"
          >
            <X size={16} />
          </button>
        </div>
      )}
    </>
  );
}
