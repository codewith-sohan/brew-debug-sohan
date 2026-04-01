import { motion } from 'motion/react';

export default function BrandExperience() {
  return (
    <section className="bg-cream py-24 text-text-dark overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Row 1: Instagram Growth Loop */}
        <div className="flex flex-col md:flex-row items-center gap-16 mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2"
          >
            <h2 className="font-display italic text-4xl md:text-5xl mb-8">The Viral Loop</h2>
            <div className="space-y-6">
              {[
                { step: '01', title: 'Scan QR', desc: 'Find our code at the stall or on your cup.' },
                { step: '02', title: 'Follow', desc: 'Hit follow on @vivid4usohan to unlock ₹10 off.' },
                { step: '03', title: 'Tag', desc: 'Share your drink on stories and tag us.' },
                { step: '04', title: 'Viral Loop', desc: 'Your friends see it, they want it, the cycle repeats.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="font-mono text-gold font-bold mt-1">{item.step}</div>
                  <div>
                    <h4 className="font-body font-bold text-lg">{item.title}</h4>
                    <p className="font-body text-text-mid text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2 flex justify-center"
          >
            {/* Stylised Phone Mockup */}
            <div className="w-[280px] h-[580px] bg-white rounded-[40px] shadow-2xl border-[8px] border-ink relative overflow-hidden flex flex-col">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-ink rounded-b-2xl z-10"></div>
              
              {/* IG Header */}
              <div className="pt-10 pb-4 px-4 border-b border-parchment flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 p-[2px]">
                  <div className="w-full h-full bg-white rounded-full border-2 border-white flex items-center justify-center font-display italic font-bold text-xl">B&D</div>
                </div>
                <div>
                  <div className="font-bold text-sm">vivid4usohan</div>
                  <div className="text-xs text-text-muted">Brew & Debug</div>
                </div>
              </div>
              
              {/* IG Stats */}
              <div className="flex justify-around py-4 border-b border-parchment text-center">
                <div><div className="font-bold">12</div><div className="text-[10px] text-text-muted">posts</div></div>
                <div><div className="font-bold">1.2K</div><div className="text-[10px] text-text-muted">followers</div></div>
                <div><div className="font-bold">45</div><div className="text-[10px] text-text-muted">following</div></div>
              </div>
              
              {/* QR Placeholder */}
              <div className="flex-grow flex flex-col items-center justify-center p-6 bg-warm">
                <div className="w-40 h-40 bg-white p-2 rounded-lg shadow-sm mb-4">
                  {/* Generic QR Code SVG */}
                  <svg viewBox="0 0 100 100" className="w-full h-full fill-ink">
                    <rect x="10" y="10" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="5"/>
                    <rect x="15" y="15" width="20" height="20"/>
                    <rect x="60" y="10" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="5"/>
                    <rect x="65" y="15" width="20" height="20"/>
                    <rect x="10" y="60" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="5"/>
                    <rect x="15" y="65" width="20" height="20"/>
                    <rect x="60" y="60" width="10" height="10"/>
                    <rect x="80" y="60" width="10" height="10"/>
                    <rect x="60" y="80" width="10" height="10"/>
                    <rect x="80" y="80" width="10" height="10"/>
                    <rect x="45" y="45" width="10" height="10"/>
                  </svg>
                </div>
                <div className="font-mono text-xs text-center text-text-mid">Scan to Follow</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Row 2: Premium Packaging */}
        <div className="flex flex-col md:flex-row-reverse items-center gap-16 mb-32">
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2"
          >
            <h2 className="font-display italic text-4xl md:text-5xl mb-8">Unboxing the Experience</h2>
            <div className="grid grid-cols-2 gap-4">
              {[
                { title: 'Premium Lidded Cup', desc: 'Spill-proof, heat-retaining, sleek.' },
                { title: 'Branded Sticker', desc: 'Our signature gold & navy seal.' },
                { title: 'Dark+Gold Scheme', desc: 'Luxury aesthetics in your hand.' },
                { title: 'Handwritten Note', desc: 'A personal touch with every order.' },
              ].map((item, i) => (
                <div key={i} className="bg-white p-6 border border-parchment hover:-translate-y-1 transition-transform shadow-sm">
                  <h4 className="font-body font-bold text-sm mb-2">{item.title}</h4>
                  <p className="font-body text-text-mid text-xs">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2 flex justify-center"
          >
            {/* CSS Cup Illustration */}
            <div className="relative w-64 h-80">
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-64 bg-navy rounded-b-3xl" style={{ clipPath: 'polygon(10% 0, 90% 0, 100% 100%, 0% 100%)' }}>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-gold rounded-full flex items-center justify-center shadow-lg">
                  <span className="font-display italic font-bold text-ink text-2xl">B&D</span>
                </div>
              </div>
              <div className="absolute top-12 left-1/2 -translate-x-1/2 w-52 h-8 bg-ink rounded-full border-2 border-mid"></div>
              <div className="absolute top-10 left-1/2 -translate-x-1/2 w-48 h-4 bg-ink rounded-t-lg"></div>
              
              {/* Steam */}
              <svg className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-12 text-mid opacity-50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M6 8c0-3 4-3 4-6M12 10c0-3 4-3 4-6M18 12c0-3 4-3 4-6" />
              </svg>
            </div>
          </motion.div>
        </div>

        {/* Row 3: Note Cards */}
        <div className="w-full">
          <h2 className="font-display italic text-4xl md:text-5xl mb-12 text-center">A Personal Touch</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
            {[
              { text: "Your smile is contagious — keep sharing it ☺", rot: "-2deg" },
              { text: "Coffee ordered. Good vibes packed. Go conquer ✨", rot: "0deg" },
              { text: "This cup = Fuel. You = Unstoppable ⚡", rot: "2deg" },
            ].map((card, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="bg-[#F4EFE6] p-8 shadow-md relative"
                style={{ 
                  transform: `rotate(${card.rot})`,
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.05'/%3E%3C/svg%3E")`
                }}
              >
                <div className="absolute top-0 left-0 w-full h-2 bg-gold"></div>
                <p className="font-display italic text-xl text-ink leading-relaxed mt-4">"{card.text}"</p>
                <p className="font-display font-bold text-sm text-text-mid mt-6 text-right">— Brew & Debug</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
