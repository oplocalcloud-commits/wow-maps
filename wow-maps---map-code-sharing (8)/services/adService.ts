
import { AD_CONFIG } from '../constants';

let AdMob: any = null;

/**
 * Initializes AdMob for Native (APK) use.
 */
export const initAds = async () => {
  try {
    const isNative = typeof window !== 'undefined' && (window as any).Capacitor?.isNativePlatform();
    
    if (isNative) {
      const { AdMob: AdMobPlugin } = await import('@capacitor-community/admob');
      AdMob = AdMobPlugin;
      await AdMob.initialize({
        requestTrackingAuthorization: true,
      });
      console.log('AdMob Native Core: Initialized');
    } else {
      console.log('Web Environment Detected: Using Web Ad Protocol');
    }
  } catch (e) {
    console.warn('AdMob Init skipped (Web mode)');
  }
};

/**
 * Logic to show the ad and return a promise that resolves when the user should be rewarded.
 */
export const showRewardedAd = async (onComplete: () => void, onFailed: () => void) => {
  const isNative = (window as any).Capacitor?.isNativePlatform();

  // 1. NATIVE APK FLOW (AdMob)
  if (isNative && AdMob) {
    try {
      const adId = (window as any).Capacitor.getPlatform() === 'ios' 
        ? AD_CONFIG.IOS_REWARDED_ID 
        : AD_CONFIG.ANDROID_REWARDED_ID;

      await AdMob.prepareRewardVideoAd({ adId });
      const reward = await AdMob.showRewardVideoAd();
      
      if (reward) {
        onComplete();
        return 'success';
      }
    } catch (e) {
      console.error('AdMob Reward Failed:', e);
    }
  } 
  
  // 2. WEB BROWSER FLOW (Simulation/Sponsored Link)
  console.log('Triggering Web Ad Simulation...');
  // You can optionally open a sponsor link in a new tab to generate revenue
  // window.open(AD_CONFIG.WEB_SPONSOR_URL, '_blank');
  
  return 'simulation'; 
};
