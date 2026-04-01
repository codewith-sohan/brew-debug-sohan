import { useAppContext } from '../store';

export default function Toast() {
  const { toasts } = useAppContext();

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-2 pointer-events-none">
      {toasts.map((toast) => (
        <div 
          key={toast.id}
          className="bg-navy border border-gold text-cream px-6 py-3 shadow-2xl animate-in slide-in-from-bottom-5 fade-in duration-300 font-body text-sm whitespace-nowrap"
        >
          {toast.message}
        </div>
      ))}
    </div>
  );
}
