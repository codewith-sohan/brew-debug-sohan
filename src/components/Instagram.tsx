import { motion } from 'motion/react';

export default function Instagram() {
  return (
    <section id="instagram" className="bg-gradient-to-br from-[#2A0A3A] to-[#1A0820] py-24 text-white overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center gap-16">
          
          {/* Left */}
          <div className="w-full md:w-1/2">
            <h2 className="font-display italic text-5xl mb-10">Follow & Save</h2>
            
            <div className="space-y-6 mb-12">
              {[
                'Follow @vivid4usohan → ₹10 OFF every order',
                'Tag us in your story → surprise freebie at stall',
                'Daily lucky draw announced on Instagram Story',
                'First to know about new drinks and seasonal specials'
              ].map((perk, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-2 h-2 rounded-full bg-gold flex-shrink-0"></div>
                  <p className="font-body text-lg text-cream/90">{perk}</p>
                </motion.div>
              ))}
            </div>
            
            <a 
              href="https://www.instagram.com/vivid4usohan" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block bg-gradient-to-r from-[#f09433] via-[#e6683c] to-[#bc1888] text-white font-body font-bold uppercase px-8 py-4 rounded-full hover:shadow-[0_0_20px_rgba(188,24,136,0.5)] transition-shadow"
            >
              Follow on Instagram
            </a>
          </div>

          {/* Right */}
          <div className="w-full md:w-1/2 flex justify-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white p-8 rounded-3xl shadow-2xl text-center max-w-sm w-full"
            >
              {/* Generic QR Code for IG */}
              <div className="w-full aspect-square bg-gray-100 rounded-xl mb-6 p-4 flex items-center justify-center">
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
              
              <div className="font-mono font-bold text-xl text-ink mb-2">@VIVID4USOHAN</div>
              <div className="font-body text-sm text-text-mid">Scan to follow · Unlock ₹10 OFF</div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
