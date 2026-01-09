
import { Category, MapEntry } from './types';

/**
 * 📢 ADMOB & WEB ADS CONFIGURATION
 * 1. Go to https://admob.google.com/
 * 2. Create an App (Android/iOS)
 * 3. Create a Rewarded Ad Unit and copy the ID here.
 */
export const AD_CONFIG = {
  // --- ANDROID UNIT IDs (Real IDs go here) ---
  ANDROID_REWARDED_ID: 'ca-app-pub-8439945761974162~7225642411', // <--- REPLACE THIS
  
  // --- IOS UNIT IDs (Real IDs go here) ---
  IOS_REWARDED_ID: 'ca-app-pub-3940256099942544/1712485313', // <--- REPLACE THIS

  // --- WEB AD CONFIG (For Browser version) ---
  // If you have a direct sponsor link or AdSense for Games URL
  WEB_SPONSOR_URL: 'https://www.google.com/adsense/start/', 
  
  // --- SETTINGS ---
  IS_TEST_MODE: true, // Set to FALSE for production
  AD_REWARD_DURATION: 15, // Time user must wait if simulation is active
};

export const CATEGORIES: Category[] = [
  {
    id: 'cat1',
    title: 'BATTLE ROYALE',
    icon: 'Sword',
    image: 'https://picsum.photos/seed/br1/600/400'
  },
  {
    id: 'cat2',
    title: 'PARKOUR & DEATHRUN',
    icon: 'Activity',
    image: 'https://picsum.photos/seed/parkour/600/400'
  }
];
