import { useState } from 'react';
import { X, Minus, Plus, Instagram } from 'lucide-react';
import { useAppContext } from '../store';

export default function CartSidebar() {
  const { 
    cart, 
    isCartOpen, 
    setIsCartOpen, 
    removeFromCart, 
    updateQuantity,
    isIgFollowed,
    setIsIgFollowed,
    setIsPaymentModalOpen,
    appliedCode,
    setAppliedCode,
    addToast
  } = useAppContext();

  const [codeInput, setCodeInput] = useState('');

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

  const handleApplyCode = () => {
    const code = codeInput.toUpperCase();
    if (['SPIN10', 'SPIN15', 'SPIN5', 'FLIP10'].includes(code)) {
      setAppliedCode(code);
      if (isIgFollowed) {
        setIsIgFollowed(false);
        addToast(`Code ${code} applied! (Replaced IG discount)`);
      } else {
        addToast(`Code ${code} applied!`);
      }
      setCodeInput('');
    } else {
      addToast('Invalid code');
    }
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      addToast('Your cart is empty');
      return;
    }
    setIsCartOpen(false);
    setIsPaymentModalOpen(true);
  };

  return (
    <>
      {/* Overlay */}
      {isCartOpen && (
        <div 
          className="fixed inset-0 bg-ink/80 backdrop-blur-sm z-50 transition-opacity"
          onClick={() => setIsCartOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div 
        className={`fixed top-0 right-0 h-full w-full sm:w-[380px] bg-navy shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-mid">
          <h2 className="font-mono text-gold text-sm tracking-[2px] uppercase">Your Order</h2>
          <button 
            onClick={() => setIsCartOpen(false)}
            className="text-cream hover:text-gold transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-grow overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="text-center text-text-muted font-body mt-10">
              Your cart is empty.
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex items-center justify-between group relative pl-3">
                <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gold opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                <div className="flex-grow">
                  <div className="font-body text-cream mb-2">{item.name}</div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 bg-ink rounded px-2 py-1">
                      <button onClick={() => updateQuantity(item.id, -1)} className="text-text-muted hover:text-cream"><Minus size={14} /></button>
                      <span className="font-mono text-xs text-cream w-4 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)} className="text-text-muted hover:text-cream"><Plus size={14} /></button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-xs text-text-muted hover:text-red-400 underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>
                
                <div className="font-mono text-green text-lg">
                  ₹{item.price * item.quantity}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer / Checkout */}
        <div className="border-t border-mid p-6 bg-ink/50">
          
          {/* IG Discount Toggle */}
          <div className="flex items-center justify-between bg-purple-900/20 border border-purple-500/30 p-3 rounded mb-4">
            <div className="flex items-center gap-2 text-purple-300">
              <Instagram size={16} />
              <span className="font-body text-xs">Follow @vivid4usohan for ₹10 OFF</span>
            </div>
            <button 
              onClick={() => {
                const willBeFollowed = !isIgFollowed;
                setIsIgFollowed(willBeFollowed);
                if (willBeFollowed && appliedCode) {
                  setAppliedCode(null);
                  addToast('IG discount applied! (Replaced promo code)');
                }
              }}
              className={`w-10 h-5 rounded-full relative transition-colors ${isIgFollowed ? 'bg-gold' : 'bg-mid'}`}
            >
              <div className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform ${isIgFollowed ? 'translate-x-5' : 'translate-x-0'}`}></div>
            </button>
          </div>

          {/* Promo Code */}
          <div className="flex gap-2 mb-6">
            <input 
              type="text" 
              placeholder="Spin/Flip Code" 
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value)}
              className="flex-grow bg-ink border border-mid focus:border-gold outline-none px-3 py-2 text-sm font-mono text-cream uppercase"
            />
            <button 
              onClick={handleApplyCode}
              className="bg-mid text-cream px-4 py-2 text-xs font-mono uppercase hover:bg-accent transition-colors"
            >
              Apply
            </button>
          </div>

          {/* Totals */}
          <div className="space-y-2 mb-6">
            <div className="flex justify-between font-body text-sm text-text-muted">
              <span>Subtotal</span>
              <span className="font-mono">₹{subtotal}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between font-body text-sm text-green">
                <span>{appliedCode ? `Promo (${appliedCode})` : 'IG Discount'}</span>
                <span className="font-mono">-₹{discount}</span>
              </div>
            )}
            <div className="flex justify-between font-body text-lg text-cream pt-2 border-t border-mid">
              <span className="font-mono text-text-muted text-sm uppercase mt-1">Total</span>
              <span className="font-mono text-gold text-2xl">₹{total}</span>
            </div>
          </div>

          <button 
            onClick={handleCheckout}
            className="w-full bg-gradient-to-r from-gold to-gold-light text-ink font-body font-bold uppercase py-4 rounded-none hover:opacity-90 transition-opacity flex justify-center items-center gap-2"
          >
            Pay Now <span>→</span>
          </button>
        </div>
      </div>
    </>
  );
}
