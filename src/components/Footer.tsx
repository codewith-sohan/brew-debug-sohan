export default function Footer() {
  return (
    <footer className="bg-navy border-t border-gold pt-16 pb-8">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          
          {/* Left */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold to-gold-light flex items-center justify-center text-ink font-bold font-display italic">
                B&D
              </div>
              <span className="font-display italic text-2xl text-cream">
                Brew & Debug
              </span>
            </div>
            <p className="font-body text-text-muted text-sm mb-4">
              Crafted with passion, served with soul
            </p>
            <p className="font-mono text-xs text-gold/80">
              Baniya Buddhi 2026 — The StartUp Club by MCKVIE
            </p>
          </div>

          {/* Center */}
          <div className="flex flex-col gap-4 font-mono text-sm uppercase tracking-wider text-cream/80">
            <a href="#menu" className="hover:text-gold transition-colors w-fit">Menu</a>
            <a href="#spin" className="hover:text-gold transition-colors w-fit">Spin & Win</a>
            <a href="#instagram" className="hover:text-gold transition-colors w-fit">Instagram</a>
            <a href="#payment" className="hover:text-gold transition-colors w-fit">Pay</a>
          </div>

          {/* Right */}
          <div className="flex flex-col gap-4">
            <a 
              href="https://www.instagram.com/vivid4usohan" 
              target="_blank" 
              rel="noopener noreferrer"
              className="font-body text-cream hover:text-gold transition-colors flex items-center gap-2"
            >
              @vivid4usohan
            </a>
            <div className="font-mono text-sm text-text-muted">
              UPI: 8017801739@ptyes
            </div>
            <p className="font-body text-xs text-text-muted mt-4 max-w-xs">
              Brew & Debug turns 600 Instagram comments into a ₹3,000+ revenue stall.
            </p>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-mid pt-8 text-center">
          <p className="font-mono text-xs text-text-muted">
            &copy; {new Date().getFullYear()} Brew & Debug. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
