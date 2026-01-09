
import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Sword, Activity, Zap, Target, Ghost, Crown } from 'lucide-react';
import { Category } from '../types';

interface HomeProps {
  categories: Category[];
  onSelectCategory: (id: string) => void;
  onAdminAccess: () => void;
}

const ICONS: Record<string, any> = {
  Sword, Activity, Zap, Target, Ghost
};

const Home: React.FC<HomeProps> = ({ categories, onSelectCategory, onAdminAccess }) => {
  const [adminClicks, setAdminClicks] = useState(0);
  const clickTimerRef = useRef<any>(null);

  const handleAdminClick = (e: React.MouseEvent | React.TouchEvent) => {
    // Prevent default to ensure the counter works perfectly on touch devices
    if (e.cancelable) e.preventDefault();
    e.stopPropagation();
    
    const newCount = adminClicks + 1;
    setAdminClicks(newCount);

    if (clickTimerRef.current) clearTimeout(clickTimerRef.current);
    
    clickTimerRef.current = setTimeout(() => {
      setAdminClicks(0);
    }, 2000);

    if (newCount >= 5) {
      setAdminClicks(0);
      if (clickTimerRef.current) clearTimeout(clickTimerRef.current);
      onAdminAccess();
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 h-full w-full overflow-y-auto no-scrollbar p-8 bg-[#E6F0FF] pb-40"
    >
      <header className="flex justify-between items-start mt-4 mb-10 shrink-0">
        <div>
          <h1 className="text-3xl font-bold gaming-font text-[#1E3A8A] tracking-tight">
            WOW <span className="text-[#60A5FA]">MAPS</span>
          </h1>
          <p className="text-[10px] font-black text-[#60A5FA] tracking-[0.4em] uppercase">Tactical Network</p>
        </div>
        
        <div className="relative">
          <motion.button 
            onPointerDown={handleAdminClick}
            whileTap={{ scale: 0.85 }}
            className="w-16 h-16 soft-button rounded-2xl flex flex-col items-center justify-center text-[#60A5FA] z-[60] active:bg-blue-50 transition-colors"
            aria-label="Admin Access"
          >
            <Crown 
              size={28} 
              fill="currentColor" 
              fillOpacity={adminClicks > 0 ? 0.7 : 0.2} 
              className={adminClicks > 0 ? "animate-pulse" : ""}
            />
            {adminClicks > 0 && (
              <span className="absolute bottom-1 text-[9px] font-black text-[#1E3A8A] bg-white/50 px-1 rounded">{adminClicks}/5</span>
            )}
          </motion.button>
        </div>
      </header>

      <div className="mb-6 px-1">
        <h2 className="text-[11px] font-black text-[#60A5FA] tracking-[0.3em] uppercase flex items-center gap-3">
          <Target size={14} /> Map Categories
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-12">
        {categories && categories.length > 0 ? categories.map((cat, idx) => {
          const IconComp = ICONS[cat.icon] || Sword;
          return (
            <motion.button
              key={cat.id}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: idx * 0.1 }}
              onClick={() => onSelectCategory(cat.id)}
              className="soft-button rounded-[2.5rem] p-8 flex flex-col items-center justify-center gap-4 text-center aspect-square active:scale-95"
            >
              <div className="w-16 h-16 soft-in rounded-[1.5rem] flex items-center justify-center text-[#60A5FA]">
                <IconComp size={32} />
              </div>
              <div>
                <span className="block text-sm font-bold text-[#1E3A8A] gaming-font uppercase tracking-wider leading-tight">
                  {cat.title}
                </span>
                <span className="text-[8px] font-black text-[#60A5FA] uppercase tracking-widest mt-1 block">Initialize</span>
              </div>
            </motion.button>
          );
        }) : (
          <div className="col-span-2 py-10 text-center opacity-40 italic text-xs text-[#60A5FA]">
            Scanning for categories...
          </div>
        )}
      </div>

      <div className="soft-out rounded-[3rem] p-8 flex flex-col items-center gap-6 text-center border-t-2 border-white/20 mb-10">
        <h3 className="text-lg font-bold text-[#1E3A8A] gaming-font uppercase tracking-tight">Expand the Network</h3>
        <p className="text-[10px] text-[#60A5FA] font-medium leading-relaxed uppercase tracking-wide">
          Help other operators by sharing the coordinate database link.
        </p>
        <button className="w-full py-4 soft-button rounded-2xl flex items-center justify-center gap-3 text-[#1E3A8A] font-black text-[10px] uppercase tracking-widest active:scale-95">
          <MessageCircle size={18} className="text-[#25D366]" />
          WhatsApp Uplink
        </button>
      </div>
    </motion.div>
  );
};

export default Home;
