import { useState } from 'react';
import { useAppContext } from '../store';

export default function BottleFlip() {
  const [isFlipping, setIsFlipping] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [message, setMessage] = useState('');
  const { addToast, setAppliedCode, setIsIgFollowed } = useAppContext();

  const maxAttempts = 3;

  const flip = () => {
    if (isFlipping || attempts >= maxAttempts) return;
    
    setIsFlipping(true);
    setMessage('');
    
    // Random spins between 2 and 5 full rotations, plus a random landing angle
    const spins = Math.floor(Math.random() * 3) + 2;
    const landingAngle = Math.floor(Math.random() * 360);
    const totalRotation = rotation + (spins * 360) + landingAngle;
    
    setRotation(totalRotation);

    setTimeout(() => {
      setIsFlipping(false);
      setAttempts(prev => prev + 1);
      
      // Check if landed upright (within 20 degrees of 0/360)
      const finalAngle = totalRotation % 360;
      const isUpright = finalAngle < 20 || finalAngle > 340;
      
      if (isUpright) {
        setMessage('Landed! ₹10 OFF');
        setAppliedCode('FLIP10');
        setIsIgFollowed(false);
        addToast('Bottle Flip Won! Code FLIP10 applied.');
      } else {
        setMessage(attempts + 1 >= maxAttempts ? 'Out of attempts!' : 'Try again!');
      }
    }, 1500); // Matches CSS transition duration
  };

  return (
    <div className="bg-navy border-t border-mid py-12 flex flex-col items-center justify-center">
      <div className="text-center mb-8">
        <h3 className="font-display italic text-2xl text-gold mb-2">Mini Game: Bottle Flip</h3>
        <p className="font-body text-sm text-text-muted">Tap the bottle to flip. Land it upright for ₹10 OFF. ({maxAttempts - attempts} attempts left)</p>
      </div>

      <div className="relative h-64 w-full flex items-end justify-center pb-8">
        {/* Table surface */}
        <div className="absolute bottom-0 w-64 h-2 bg-mid rounded-full"></div>
        
        {/* Bottle */}
        <div 
          onClick={flip}
          className={`relative w-12 h-32 cursor-pointer transition-transform duration-[1500ms] ease-[cubic-bezier(0.25,1,0.5,1)] origin-bottom ${attempts >= maxAttempts && !isFlipping ? 'opacity-50 cursor-not-allowed' : ''}`}
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          {/* Cap */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-3 bg-gold rounded-t-sm"></div>
          {/* Neck */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-6 bg-white/20 backdrop-blur-sm border-x border-t border-white/30"></div>
          {/* Body */}
          <div className="absolute top-6 left-0 w-full h-26 bg-white/10 backdrop-blur-md border border-white/30 rounded-b-md overflow-hidden">
            {/* Water */}
            <div className="absolute bottom-0 w-full h-1/3 bg-blue-400/30"></div>
            {/* Label */}
            <div className="absolute top-1/3 w-full h-6 bg-ink flex items-center justify-center">
              <span className="text-[6px] text-gold font-mono">B&D</span>
            </div>
          </div>
        </div>
      </div>

      <div className="h-8 mt-4">
        {message && (
          <span className={`font-mono font-bold ${message.includes('Landed') ? 'text-green' : 'text-gold'}`}>
            {message}
          </span>
        )}
      </div>
    </div>
  );
}
