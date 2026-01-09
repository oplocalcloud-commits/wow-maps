
import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { AppState, ViewType, Category, MapEntry } from './types';
import Splash from './components/Splash';
import Home from './components/Home';
import MapList from './components/MapList';
import MapDetail from './components/MapDetail';
import Explore from './components/Explore';
import Favorite from './components/Favorite';
import Admin from './components/Admin';
import BottomNav from './components/BottomNav';
import { fetchCategories, fetchAllMaps } from './services/firebaseService';
import { initAds } from './services/adService';

export default function App() {
  const [state, setState] = useState<AppState>({
    currentView: 'splash',
    selectedCategoryId: null,
    selectedMapId: null,
    unlockedCodes: new Set<string>(),
    favoriteMapIds: new Set<string>(),
  });

  const [activeTab, setActiveTab] = useState('home');
  const [categories, setCategories] = useState<Category[]>([]);
  const [allMaps, setAllMaps] = useState<MapEntry[]>([]);

  useEffect(() => {
    const initApp = async () => {
      initAds();
      try {
        const [fetchedCats, fetchedMaps] = await Promise.all([
          fetchCategories(),
          fetchAllMaps()
        ]);
        setCategories(fetchedCats || []);
        setAllMaps(fetchedMaps || []);
      } catch (err) {
        console.error("Critical System Error:", err);
      }
      setTimeout(() => {
        setState(prev => ({ ...prev, currentView: 'home' }));
      }, 2500);
    };
    initApp();
  }, []);

  const navigateTo = (view: ViewType, categoryId: string | null = null, mapId: string | null = null) => {
    setState(prev => ({
      ...prev,
      currentView: view,
      selectedCategoryId: categoryId || prev.selectedCategoryId,
      selectedMapId: mapId || prev.selectedMapId
    }));
    // Sync BottomNav tab if it's a main tab view
    if (['home', 'search', 'favorite'].includes(view)) {
      setActiveTab(view);
    }
  };

  const handleToggleFavorite = (id: string) => {
    setState(prev => {
      const newFavs = new Set(prev.favoriteMapIds);
      if (newFavs.has(id)) newFavs.delete(id);
      else newFavs.add(id);
      return { ...prev, favoriteMapIds: newFavs };
    });
  };

  const renderView = () => {
    switch (state.currentView) {
      case 'splash': return <Splash key="splash" />;
      case 'home': return <Home key="home" categories={categories} onSelectCategory={(id) => navigateTo('list', id)} onAdminAccess={() => navigateTo('admin')} />;
      case 'search': return <Explore key="search" onSelectMap={(id) => navigateTo('detail', null, id)} />;
      case 'list': return <MapList key="list" categoryId={state.selectedCategoryId!} categories={categories} onBack={() => navigateTo('home')} onSelectMap={(id) => navigateTo('detail', null, id)} />;
      case 'detail':
        const currentMap = allMaps.find(m => m.id === state.selectedMapId);
        return <MapDetail key="detail" mapData={currentMap} isUnlocked={state.unlockedCodes.has(state.selectedMapId!)} isFavorited={state.favoriteMapIds.has(state.selectedMapId!)} onBack={() => navigateTo('home')} onUnlock={() => setState(prev => ({ ...prev, unlockedCodes: new Set(prev.unlockedCodes).add(state.selectedMapId!) }))} onToggleFavorite={() => handleToggleFavorite(state.selectedMapId!)} />;
      case 'favorite': return <Favorite key="favorite" favoriteIds={state.favoriteMapIds} onSelectMap={(id) => navigateTo('detail', null, id)} />;
      case 'admin': return <Admin key="admin" onBack={() => navigateTo('home')} />;
      default: return <Home categories={categories} onSelectCategory={(id) => navigateTo('list', id)} onAdminAccess={() => navigateTo('admin')} />;
    }
  };

  const showNav = !['splash', 'detail', 'admin'].includes(state.currentView);

  return (
    <div className="relative w-full h-[100dvh] bg-[#E6F0FF] overflow-hidden flex flex-col">
      <main className="flex-1 relative w-full h-full overflow-hidden">
        <AnimatePresence mode="wait">
          {renderView()}
        </AnimatePresence>
      </main>
      
      {showNav && (
        <div className="fixed bottom-6 left-6 right-6 z-[100] pointer-events-none">
          <div className="pointer-events-auto">
            <BottomNav activeTab={activeTab} onTabChange={(tab) => navigateTo(tab as ViewType)} />
          </div>
        </div>
      )}
    </div>
  );
}
