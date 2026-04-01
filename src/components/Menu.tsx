import { motion } from 'motion/react';
import { useAppContext } from '../store';

const menuData = [
  {
    series: 'SIGNATURE SERIES',
    items: [
      { id: 'm1', name: 'The Jade Paradox', subtitle: 'Matcha × Oreo Cold Coffee', desc: 'A surprising blend of earthy matcha and sweet Oreo crunch.', type: 'Cold', price: 65, color: '#1A5C38' },
      { id: 'm2', name: 'Midnight Velvet', subtitle: 'Classic Cold Coffee', desc: 'Rich, smooth, and perfectly balanced classic cold brew.', type: 'Cold', price: 49, color: '#4A2A18' },
    ]
  },
  {
    series: 'AMERICANO SERIES',
    items: [
      { id: 'm3', name: 'The Shadow Shot', subtitle: 'Classic Americano', desc: 'Bold espresso over water. Pure and uncompromising.', type: 'Hot / Iced', price: 39, color: '#1A1A28' },
      { id: 'm4', name: 'Phantom Black', subtitle: 'Special Americano, smoked salt rim', desc: 'A savory twist on the classic with a smoked salt rim.', type: 'Hot / Iced', price: 49, color: '#2A2A3A' },
    ]
  },
  {
    series: 'ARTISAN SYRUP SERIES',
    items: [
      { id: 'm5', name: 'Hazel Haze', subtitle: 'Hazelnut', desc: 'Nutty, sweet, and comforting.', type: 'Hot / Iced', price: 49, color: '#8B5A2B' },
      { id: 'm6', name: 'The Ivory Dream', subtitle: 'Vanilla', desc: 'Smooth and aromatic vanilla bean.', type: 'Hot / Iced', price: 49, color: '#F5DEB3' },
      { id: 'm7', name: 'Golden Hour', subtitle: 'Butterscotch', desc: 'Rich, buttery caramel notes.', type: 'Hot / Iced', price: 49, color: '#DAA520' },
    ]
  }
];

export default function Menu() {
  const { addToCart } = useAppContext();

  return (
    <section id="menu" className="bg-cream py-24 text-text-dark">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="font-mono text-gold text-sm tracking-[3px] mb-4">OUR MENU</div>
          <h2 className="font-display italic text-4xl md:text-5xl mb-6">Every drink has a name, a story, and a vibe.</h2>
          <p className="font-body text-text-mid text-sm max-w-2xl mx-auto">
            Avg COGS ₹15–22 · Gross margin 65–75% · Follow IG = ₹10 OFF
          </p>
        </div>

        {/* Menu Categories */}
        <div className="space-y-16">
          {menuData.map((category, catIdx) => (
            <div key={catIdx}>
              {/* Category Label */}
              <div className="flex items-center gap-4 mb-8">
                <div className="h-[1px] w-8 bg-gold"></div>
                <h3 className="font-mono text-sm uppercase tracking-[2px] text-ink">{category.series}</h3>
                <div className="h-[1px] flex-grow bg-gold/30"></div>
              </div>

              {/* Items Grid */}
              <div className={`grid gap-6 ${category.series === 'ARTISAN SYRUP SERIES' ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
                {category.items.map((item, itemIdx) => (
                  <motion.div 
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: itemIdx * 0.1 }}
                    className="group relative bg-white border border-parchment p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    {/* Left Accent Line */}
                    <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gold scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top"></div>
                    
                    <div className="flex gap-4 mb-6">
                      <div 
                        className="w-12 h-12 rounded-full flex-shrink-0 shadow-inner"
                        style={{ backgroundColor: item.color }}
                      ></div>
                      <div>
                        <h4 className="font-display font-semibold text-xl mb-1">{item.name}</h4>
                        <div className="font-display italic text-gold text-sm mb-2">{item.subtitle}</div>
                        <p className="font-body text-text-mid text-[13px] line-clamp-2">{item.desc}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-parchment/50">
                      <div className="flex gap-2">
                        <span className="px-2 py-1 bg-warm text-text-mid text-[10px] font-mono uppercase rounded-sm">{item.type}</span>
                        <span className="px-2 py-1 bg-purple-100 text-purple-800 text-[10px] font-mono uppercase rounded-sm">IG -₹10</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-green text-xl">₹{item.price}</span>
                        <button 
                          onClick={() => addToCart({ id: item.id, name: item.name, price: item.price })}
                          className="bg-ink text-gold font-body text-xs uppercase px-4 py-2 rounded hover:bg-navy transition-colors"
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer Bar */}
        <div className="mt-20 py-4 border-y border-parchment text-center font-body text-sm text-text-mid">
          All drinks served in premium lidded branded cups · Hot & Iced same price · Follow IG = ₹10 OFF
        </div>
      </div>
    </section>
  );
}
