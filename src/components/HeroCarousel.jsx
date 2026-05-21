import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Building2 } from 'lucide-react';
import { properties } from '../data/properties';

export default function HeroCarousel({ onSelect }) {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(3);

  useEffect(() => {
    const updateVisible = () => {
      if (window.innerWidth < 640) setVisible(1);
      else if (window.innerWidth < 1024) setVisible(2);
      else setVisible(3);
    };
    updateVisible();
    window.addEventListener('resize', updateVisible);
    return () => window.removeEventListener('resize', updateVisible);
  }, []);

  const max = Math.max(0, properties.length - visible);
  useEffect(() => { if (current > max) setCurrent(max); }, [visible, max, current]);
  useEffect(() => { const timer = setInterval(() => setCurrent(c => (c >= max? 0 : c + 1)), 4000); return () => clearInterval(timer); }, [max]);

  const slideWidth = 100 / visible;

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      <div className="flex h-full transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${current * slideWidth}%)` }}>
        {properties.map((p) => (
          <div key={p.id} onClick={() => onSelect(p)} className="relative h-screen flex-shrink-0 cursor-pointer group" style={{ width: `${slideWidth}%` }}>
            <img src={p.image} alt={p.title} className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-90 group-hover:opacity-70 transition" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 md:p-10 lg:p-12">
              <h2 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black mb-2 sm:mb-3 leading-tight">{p.title}</h2>
              <div className="text-blue-400 text-sm sm:text-base font-bold uppercase tracking-widest mb-2">
                {p.type === 'plot'? `PLOTS • ${p.bhk}` : `${p.bhk} BHK`}
              </div>
              <div className="flex items-center gap-2 text-white/80 text-sm sm:text-base mb-3">
                <Building2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                <span>{p.status}</span>
              </div>
              <div className="text-xl sm:text-2xl font-bold text-white">
                ₹{p.pricePerSqft}/sq ft <span className="text-white/60 text-sm font-normal">* Onwards</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <button onClick={() => setCurrent(c => c <= 0? max : c - 1)} className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 p-2.5 sm:p-4 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur z-10">
        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>
      <button onClick={() => setCurrent(c => c >= max? 0 : c + 1)} className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-2.5 sm:p-4 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur z-10">
        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>
    </div>
  );
}