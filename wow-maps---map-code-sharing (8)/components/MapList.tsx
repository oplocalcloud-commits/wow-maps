
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, Filter, Search, Sword, Loader2 } from 'lucide-react';
import { Category, MapEntry } from '../types';
import { fetchMapsByCategory } from '../services/firebaseService';

interface MapListProps {
  categoryId: string;
  categories: Category[];
  onBack: () => void;
  onSelectMap: (id: string, map: MapEntry) => void;
}

const MapList: React.FC<MapListProps> = ({ categoryId, categories, onBack, onSelectMap }) => {
  const [maps, setMaps] = useState<MapEntry[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const category = categories.find(c => c.id === categoryId);

  useEffect(() => {
    const loadMaps = async () => {
      setIsLoading(true);
      const fetchedMaps = await fetchMapsByCategory(categoryId);
      setMaps(fetchedMaps);
      setIsLoading(false);
    };
    loadMaps();
  }, [categoryId]);

  const filteredMaps = maps.filter(map => 
    map.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    map.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="absolute inset-0 h-full w-full overflow-y-scroll no-scrollbar p-6 bg-[#E6F0FF] flex flex-col"
    >
      <div className="flex flex-col pb-32">
        <header className="flex items-center gap-5 mb-10 shrink-0 mt-4">
          <button onClick={onBack} className="w-12 h-12 soft-button rounded-2xl flex items-center justify-center text-[#60A5FA]">
            <ChevronLeft size={22} />
          </button>
          <div className="flex-1">
            <h1 className="text-2xl font-bold gaming-font text-[#1E3A8A] uppercase tracking-tight">
              {category?.title || 'Category'}
            </h1>
            <p className="text-[#60A5FA] text-[9px] uppercase font-black tracking-[0.3em] mt-0.5">
              {isLoading ? 'Scanning...' : `${filteredMaps.length} Units Found`}
            </p>
          </div>
        </header>

        <div className="flex gap-4 mb-10 shrink-0">
          <div className="flex-1 relative">
            <div className="absolute inset-0 soft-in rounded-2xl"></div>
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#60A5FA]" size={16} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search database..." 
              className="relative w-full bg-transparent rounded-2xl py-4 pl-12 pr-4 text-xs focus:outline-none text-[#1E3A8A] placeholder:text-[#60A5FA] font-medium"
            />
          </div>
          <button className="w-14 h-14 soft-button rounded-2xl flex items-center justify-center text-[#60A5FA]">
            <Filter size={20} />
          </button>
        </div>

        <div className="space-y-8">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <Loader2 className="animate-spin text-[#60A5FA]" size={36} />
              <p className="text-[10px] text-[#60A5FA] font-black uppercase tracking-widest">Accessing Cache...</p>
            </div>
          ) : filteredMaps.length > 0 ? (
            filteredMaps.map((map, index) => (
              <motion.div
                key={map.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => onSelectMap(map.id, map)}
                className="soft-button rounded-[2.5rem] overflow-hidden cursor-pointer flex p-4 gap-4"
              >
                <div className="w-24 h-24 soft-in rounded-3xl overflow-hidden shrink-0 border-4 border-[#E6F0FF]">
                  <img src={map.thumbnail} alt={map.title} className="w-full h-full object-cover grayscale-[0.2] opacity-90" />
                </div>
                <div className="flex-1 flex flex-col justify-center py-1 min-w-0">
                  <h3 className="text-sm font-bold text-[#1E3A8A] gaming-font uppercase tracking-wide truncate">
                    {map.title}
                  </h3>
                  <p className="text-[10px] text-[#60A5FA] line-clamp-2 mt-1 font-medium italic">
                    {map.description}
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-[8px] soft-in px-3 py-1 rounded-full text-[#60A5FA] font-black tracking-widest uppercase">
                      Premium
                    </span>
                    <div className="flex items-center gap-1 text-[#1E3A8A] text-[9px] font-black tracking-widest uppercase">
                      View
                      <ChevronLeft size={12} className="rotate-180" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-20 opacity-40">
              <Sword size={60} className="mx-auto mb-4 text-[#60A5FA]" />
              <p className="text-[#60A5FA] font-black uppercase tracking-widest text-xs">Category Empty</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default MapList;
