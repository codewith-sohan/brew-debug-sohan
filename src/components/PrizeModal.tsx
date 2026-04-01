import { Copy } from 'lucide-react';
import { useAppContext } from '../store';

export default function PrizeModal() {
  const { 
    isSpinModalOpen, 
    setIsSpinModalOpen, 
    spinResult, 
    appliedCode,
    addToast
  } = useAppContext();

  if (!isSpinModalOpen) return null;

  const handleCopy = () => {
    if (appliedCode) {
      navigator.clipboard.writeText(appliedCode);
      addToast('Code copied to clipboard!');
    }
  };

  const handleApply = () => {
    setIsSpinModalOpen(false);
    addToast('Code added to your cart!');
  };

  return (
    <div className="fixed inset-0 bg-ink/90 backdrop-blur-md z-[60] flex items-center justify-center p-4">
      <div className="bg-navy border border-gold/30 w-full max-w-sm relative flex flex-col items-center p-8 text-center animate-in zoom-in duration-500">
        
        <div className="text-6xl mb-6">🎉</div>
        
        <h2 className="font-display italic text-4xl text-gold mb-4">{spinResult}</h2>
        <p className="font-body text-cream mb-8">You won! Use this code at checkout.</p>
        
        <div className="flex items-center gap-2 bg-ink border border-dashed border-gold px-4 py-3 mb-8 w-full justify-center">
          <span className="font-mono text-xl text-cream tracking-widest">{appliedCode}</span>
          <button onClick={handleCopy} className="text-gold hover:text-gold-light ml-2">
            <Copy size={18} />
          </button>
        </div>

        <button 
          onClick={handleApply}
          className="w-full bg-gold text-ink font-body font-bold uppercase py-3 mb-4 hover:bg-gold-light transition-colors"
        >
          Awesome! Add Code to Cart
        </button>
        
        <button 
          onClick={() => setIsSpinModalOpen(false)}
          className="text-text-muted hover:text-cream font-body text-sm underline"
        >
          Keep Shopping
        </button>

      </div>
    </div>
  );
}
