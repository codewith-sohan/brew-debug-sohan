import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-ink flex items-center pt-24 pb-12 overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[70%] h-[70%] bg-gold/5 rounded-full blur-[120px]" />
        <div className="absolute top-0 right-0 w-[1px] h-[140%] bg-gradient-to-b from-gold/0 via-gold/20 to-gold/0 transform rotate-45 origin-top-right" />
      </div>

      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center relative z-10">
        {/* Left Content */}
        <div className="w-full md:w-[55%] flex flex-col items-start pt-10 md:pt-0">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-mono text-[10px] text-gold tracking-[4px] uppercase mb-6"
          >
            EST. 2026 · ARTISAN COFFEE EXPERIENCE
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-display italic font-light text-6xl md:text-[96px] leading-[0.9] tracking-tight mb-6"
          >
            <span className="text-white block">Brew</span>
            <span className="text-gold block">& Debug</span>
          </motion.h1>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="font-display italic text-2xl md:text-[28px] text-cream mb-6"
          >
            Premium Specialty Coffee — Democratised.
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="font-body text-[15px] text-text-muted max-w-md mb-10 leading-relaxed"
          >
            Cafe-quality matcha, hazelnut, vanilla & butterscotch. Ordered digitally. Paid contactlessly. No queue.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <a 
              href="#menu" 
              className="bg-gold text-ink font-body uppercase font-bold text-sm px-8 py-4 rounded-none hover:bg-gold-light transition-colors"
            >
              Order Now
            </a>
            <a 
              href="#spin" 
              className="border border-gold text-gold font-body uppercase font-bold text-sm px-8 py-4 rounded-none hover:bg-gold/10 transition-colors"
            >
              Spin & Win
            </a>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="flex flex-wrap gap-3"
          >
            {['₹39 Onwards', 'UPI Payments', 'Zero Queue', '₹10 OFF with IG Follow'].map((badge, i) => (
              <span key={i} className="px-3 py-1 rounded-full border border-mid text-text-muted text-xs font-mono">
                {badge}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Right Content - CSS Coffee Cup */}
        <div className="w-full md:w-[45%] mt-20 md:mt-0 flex justify-center items-center relative h-[400px]">
          {/* Pulsing Rings */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[280px] h-[280px] rounded-full border border-gold/15 absolute animate-pulse-ring" style={{ animationDelay: '0s' }} />
            <div className="w-[280px] h-[280px] rounded-full border border-gold/15 absolute animate-pulse-ring" style={{ animationDelay: '1s' }} />
            <div className="w-[280px] h-[280px] rounded-full border border-gold/15 absolute animate-pulse-ring" style={{ animationDelay: '2s' }} />
          </div>

          {/* Floating Pills */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-[10%] left-[10%] px-3 py-1 bg-navy border border-mid text-cream text-xs rounded-full animate-float" style={{ animationDelay: '0s' }}>Matcha</div>
            <div className="absolute top-[20%] right-[10%] px-3 py-1 bg-navy border border-mid text-cream text-xs rounded-full animate-float" style={{ animationDelay: '1.5s' }}>Hazelnut</div>
            <div className="absolute bottom-[20%] left-[5%] px-3 py-1 bg-navy border border-mid text-cream text-xs rounded-full animate-float" style={{ animationDelay: '3s' }}>Vanilla</div>
            <div className="absolute bottom-[30%] right-[5%] px-3 py-1 bg-navy border border-mid text-cream text-xs rounded-full animate-float" style={{ animationDelay: '4.5s' }}>Butterscotch</div>
          </div>

          {/* CSS Cup */}
          <div className="relative w-[240px] h-[300px] animate-float z-10">
            {/* Steam */}
            <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-20 h-20 flex justify-between">
              <svg className="w-4 h-full animate-steam" style={{ animationDelay: '0s' }} viewBox="0 0 10 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 40C5 40 9 30 5 20C1 10 5 0 5 0" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <svg className="w-4 h-full animate-steam" style={{ animationDelay: '1.2s' }} viewBox="0 0 10 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 40C5 40 1 30 5 20C9 10 5 0 5 0" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <svg className="w-4 h-full animate-steam" style={{ animationDelay: '2.4s' }} viewBox="0 0 10 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 40C5 40 9 30 5 20C1 10 5 0 5 0" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>

            {/* Cup Body */}
            <div className="absolute bottom-6 left-[20px] w-[200px] h-[220px] bg-gradient-to-r from-[#1a1a1a] via-[#2a2a2a] to-[#1a1a1a] rounded-b-[40px]" style={{ clipPath: 'polygon(5% 0, 95% 0, 100% 100%, 0% 100%)' }}>
              {/* Sleeve */}
              <div className="absolute bottom-[60px] left-0 w-full h-[80px] bg-navy flex items-center justify-center border-y border-mid">
                <span className="font-mono text-gold font-bold tracking-[3px] text-sm">BREW & DEBUG</span>
              </div>
            </div>

            {/* Cup Top (Liquid) */}
            <div className="absolute top-[14px] left-[20px] w-[200px] h-[40px] bg-gradient-to-br from-[#1A5C38] to-[#0d331e] rounded-[50%] border-[6px] border-[#2a2a2a] shadow-inner flex items-center justify-center overflow-hidden">
              <div className="w-[150%] h-[150%] bg-gradient-to-tr from-transparent via-white/10 to-transparent animate-spin" style={{ animationDuration: '10s' }} />
            </div>

            {/* Saucer */}
            <div className="absolute bottom-0 left-0 w-[240px] h-[30px] bg-gradient-to-b from-[#2a2a2a] to-[#1a1a1a] rounded-[50%] border-b-2 border-gold/30 shadow-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
