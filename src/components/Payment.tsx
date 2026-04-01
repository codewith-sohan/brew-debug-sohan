import { motion } from 'motion/react';

export default function Payment() {
  return (
    <section id="payment" className="bg-cream py-24 text-text-dark">
      <div className="container mx-auto px-6 md:px-12">
        <h2 className="font-mono text-gold text-sm tracking-[3px] text-center mb-16 uppercase">Zero Cash. 100% Digital.</h2>
        
        <div className="flex flex-col md:flex-row gap-8 max-w-5xl mx-auto mb-24">
          
          {/* Card 1: Scan & Pay */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full md:w-1/2 bg-white border border-parchment p-8 flex flex-col items-center text-center shadow-sm hover:-translate-y-1 transition-transform duration-300"
          >
            <h3 className="font-mono text-gold text-lg mb-8 uppercase">Pay via UPI</h3>
            
            <div className="font-display text-3xl text-ink mb-4 mt-8">Sohan Kundu</div>
            <div className="bg-ink text-gold px-6 py-4 rounded-lg font-mono text-lg tracking-wider mb-12 shadow-inner">
              8017801739@ptyes
            </div>
            
            <div className="flex gap-4 text-xs font-mono text-text-muted uppercase">
              <span>Paytm</span>
              <span>·</span>
              <span>PhonePe</span>
              <span>·</span>
              <span>GPay</span>
              <span>·</span>
              <span>BHIM</span>
            </div>
          </motion.div>

          {/* Card 2: How It Works */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full md:w-1/2 bg-white border border-parchment p-8 shadow-sm hover:-translate-y-1 transition-transform duration-300"
          >
            <h3 className="font-mono text-gold text-lg mb-8 uppercase text-center">How It Works</h3>
            
            <div className="space-y-6">
              {[
                'Add drinks to your cart',
                'Apply IG discount if you follow us',
                'Click Pay Now to see QR code',
                'Scan and pay from any UPI app',
                'Show confirmation at stall — zero wait'
              ].map((step, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full border border-gold text-gold flex items-center justify-center font-mono text-sm flex-shrink-0">
                    {i + 1}
                  </div>
                  <p className="font-body text-text-dark">{step}</p>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>

      {/* Full width banner */}
      <div className="w-full bg-ink py-12 text-center">
        <h2 className="font-display italic text-3xl md:text-5xl text-white inline-block relative">
          Life is too short for bad coffee
          <div className="absolute -bottom-2 left-0 w-full h-[1px] bg-gold/50"></div>
        </h2>
      </div>
    </section>
  );
}
