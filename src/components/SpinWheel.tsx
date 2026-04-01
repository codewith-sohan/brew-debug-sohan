import { useRef, useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useAppContext } from '../store';

const segments = [
  { text: '₹10 OFF', color: '#C9974A', code: 'SPIN10' },
  { text: 'Try Again', color: '#1C2240', code: null },
  { text: '₹15 OFF', color: '#1A5C38', code: 'SPIN15' },
  { text: 'Free Sticker', color: '#4A1A5A', code: 'STICKER' },
  { text: '₹5 OFF', color: '#5C3A1A', code: 'SPIN5' },
  { text: 'Free Upgrade', color: '#0B3A5C', code: 'UPGRADE' },
  { text: '₹10 OFF', color: '#C9974A', code: 'SPIN10' },
  { text: 'Mystery Prize', color: '#3A1C1C', code: 'MYSTERY' },
];

export default function SpinWheel() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [hasSpun, setHasSpun] = useState(false);
  const [rotation, setRotation] = useState(0);
  const { cart, addToast, setSpinResult, setIsSpinModalOpen, setAppliedCode, setIsIgFollowed } = useAppContext();

  const drawWheel = (currentRotation: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 10;
    const arc = (2 * Math.PI) / segments.length;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw segments
    segments.forEach((segment, i) => {
      const angle = currentRotation + i * arc;
      ctx.beginPath();
      ctx.fillStyle = segment.color;
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, angle, angle + arc);
      ctx.lineTo(centerX, centerY);
      ctx.fill();

      // Draw text
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(angle + arc / 2);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '12px "DM Mono"';
      ctx.fillText(segment.text, radius - 20, 4);
      ctx.restore();
    });

    // Draw outer ring
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#C9974A';
    ctx.stroke();

    // Draw center hub
    ctx.beginPath();
    ctx.arc(centerX, centerY, 30, 0, 2 * Math.PI);
    ctx.fillStyle = '#0A0A14';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#C9974A';
    ctx.stroke();

    // Center text
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#C9974A';
    ctx.font = 'bold 16px "Cormorant Garamond"';
    ctx.fillText('B&D', centerX, centerY);
  };

  useEffect(() => {
    drawWheel(rotation);
  }, [rotation]);

  const spin = () => {
    if (cart.length === 0) {
      addToast('Add an item to cart first!');
      return;
    }
    if (hasSpun || isSpinning) return;

    setIsSpinning(true);
    
    // Calculate random landing spot
    const spinRotations = 5; // minimum 5 full rotations
    const randomSegment = Math.floor(Math.random() * segments.length);
    const arc = (2 * Math.PI) / segments.length;
    // Target rotation: current + 5 full spins + offset to land on randomSegment
    // Note: pointer is at top (which is -PI/2 in canvas coords, but we draw starting from 0)
    // We need to calculate the exact angle to land the desired segment at the top.
    
    const targetRotation = rotation + (spinRotations * 2 * Math.PI) + (segments.length - randomSegment) * arc - (arc/2) - (Math.PI/2);

    let start: number | null = null;
    const duration = 4000;

    const animate = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = timestamp - start;
      
      // easeOutQuart
      const easeProgress = 1 - Math.pow(1 - progress / duration, 4);
      
      const currentRotation = rotation + (targetRotation - rotation) * easeProgress;
      setRotation(currentRotation);

      if (progress < duration) {
        requestAnimationFrame(animate);
      } else {
        setIsSpinning(false);
        setHasSpun(true);
        setRotation(targetRotation % (2 * Math.PI));
        
        const result = segments[randomSegment];
        if (result.code) {
          setSpinResult(result.text);
          setAppliedCode(result.code);
          setIsIgFollowed(false);
          setIsSpinModalOpen(true);
          createConfetti();
        } else {
          addToast('Better luck next time!');
        }
      }
    };

    requestAnimationFrame(animate);
  };

  const createConfetti = () => {
    for (let i = 0; i < 60; i++) {
      const confetti = document.createElement('div');
      confetti.style.position = 'fixed';
      confetti.style.width = '8px';
      confetti.style.height = '12px';
      confetti.style.backgroundColor = Math.random() > 0.5 ? '#C9974A' : '#FAF7F0';
      confetti.style.left = `${Math.random() * 100}vw`;
      confetti.style.top = '-20px';
      confetti.style.zIndex = '9999';
      confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
      document.body.appendChild(confetti);

      const animation = confetti.animate([
        { transform: `translate3d(0,0,0) rotate(0deg)`, opacity: 1 },
        { transform: `translate3d(${Math.random()*200 - 100}px, ${window.innerHeight}px, 0) rotate(${Math.random()*720}deg)`, opacity: 0 }
      ], {
        duration: 1500 + Math.random() * 1000,
        easing: 'cubic-bezier(.37,0,.63,1)'
      });

      animation.onfinish = () => confetti.remove();
    }
  };

  return (
    <section id="spin" className="bg-ink py-24 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center gap-16">
          
          {/* Left - Info */}
          <div className="w-full md:w-1/2">
            <div className="font-mono text-gold text-sm tracking-[3px] mb-4">REWARDS</div>
            <h2 className="font-display italic text-5xl text-white mb-6">Spin to Win</h2>
            <p className="font-body text-text-muted mb-10 text-lg">
              One free spin with every order. Win discounts, free drinks, mystery prizes.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {[
                'Add at least one item to your cart first',
                'One spin per customer per day',
                'Prize code auto-fills at checkout',
                'Winners announced on our Instagram Story'
              ].map((rule, i) => (
                <div key={i} className="bg-navy p-4 border border-mid rounded-sm flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-gold mt-2 flex-shrink-0"></div>
                  <p className="font-body text-sm text-cream">{rule}</p>
                </div>
              ))}
            </div>
            
            <button 
              onClick={spin}
              disabled={hasSpun || isSpinning}
              className={`w-full sm:w-auto bg-gold text-ink font-mono font-bold uppercase px-8 py-4 rounded-none transition-all ${
                hasSpun || isSpinning ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gold-light'
              }`}
            >
              {isSpinning ? 'SPINNING...' : hasSpun ? 'SPUN TODAY' : 'SPIN THE WHEEL'}
            </button>
          </div>

          {/* Right - Wheel */}
          <div className="w-full md:w-1/2 flex justify-center relative">
            <div className="relative">
              {/* Pointer */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-t-[25px] border-t-gold z-10 drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]"></div>
              
              {/* Wheel Canvas Container */}
              <div className={`rounded-full shadow-[0_0_40px_rgba(201,151,74,0.15)] transition-shadow duration-300 ${isSpinning ? 'shadow-[0_0_60px_rgba(201,151,74,0.4)]' : ''}`}>
                <canvas 
                  ref={canvasRef} 
                  width={340} 
                  height={340}
                  className="max-w-full h-auto"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
