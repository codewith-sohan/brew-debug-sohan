import { X } from 'lucide-react';
import { useAppContext } from '../store';

export default function PaymentModal() {
  const { 
    cart, 
    isPaymentModalOpen, 
    setIsPaymentModalOpen, 
    clearCart, 
    addToast,
    isIgFollowed,
    appliedCode
  } = useAppContext();

  if (!isPaymentModalOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  let discount = 0;
  if (appliedCode) {
    if (appliedCode === 'SPIN10' || appliedCode === 'FLIP10') discount = 10;
    if (appliedCode === 'SPIN15') discount = 15;
    if (appliedCode === 'SPIN5') discount = 5;
  } else if (isIgFollowed) {
    discount = 10;
  }
  const total = Math.max(0, subtotal - discount);

  const handleDone = () => {
    clearCart();
    setIsPaymentModalOpen(false);
    addToast('Payment Confirmed! Preparing your order.');
  };

  return (
    <div className="fixed inset-0 bg-ink/90 backdrop-blur-md z-[60] flex items-center justify-center p-4">
      <div className="bg-navy border border-mid w-full max-w-md relative flex flex-col items-center p-8 text-center animate-in fade-in zoom-in duration-300">
        
        <button 
          onClick={() => setIsPaymentModalOpen(false)}
          className="absolute top-4 right-4 text-text-muted hover:text-cream"
        >
          <X size={20} />
        </button>

        <div className="font-mono text-gold text-xs tracking-[2px] uppercase mb-4">Complete Your Order</div>
        <h2 className="font-display italic text-3xl text-white mb-6">Scan & Pay</h2>
        
        <div className="font-mono text-4xl text-gold mb-8">₹{total}</div>

        <p className="font-body text-sm text-text-muted mb-4">Pay to the UPI ID below</p>
        
        <div className="bg-ink border border-gold/30 px-6 py-4 rounded-lg font-mono text-xl text-gold mb-4 tracking-wider">
          8017801739@ptyes
        </div>
        <div className="font-display text-2xl text-cream mb-8">Sohan Kundu</div>

        <div className="flex gap-3 text-[10px] font-mono text-text-muted uppercase mb-8">
          <span>Paytm</span>
          <span>·</span>
          <span>PhonePe</span>
          <span>·</span>
          <span>GPay</span>
          <span>·</span>
          <span>BHIM</span>
        </div>

        <button 
          onClick={handleDone}
          className="w-full bg-[#1A5C38] hover:bg-[#25A05A] text-white font-body font-bold uppercase py-4 rounded-none transition-colors"
        >
          Payment Done ✓
        </button>

      </div>
    </div>
  );
}
