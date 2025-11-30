import { useEffect, useState, useRef } from 'react';
import { InterstitialAd, AdEventType } from 'react-native-google-mobile-ads';
import { Platform } from 'react-native';

// Interstitial Video Test IDs - These show VIDEO ads specifically
const adUnitId = __DEV__ 
  ? Platform.select({
      android: 'ca-app-pub-3940256099942544/8691691433', // Android Interstitial Video
      ios: 'ca-app-pub-3940256099942544/5135589807',     // iOS Interstitial Video
    }) || 'ca-app-pub-3940256099942544/8691691433'
  : 'ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY'; // Replace with your real Ad Unit ID

const interstitial = InterstitialAd.createForAdRequest(adUnitId, {
  requestNonPersonalizedAdsOnly: true,
});

export const useInterstitialVideoAd = () => {
  const [loaded, setLoaded] = useState(false);
  const callbackRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const unsubscribeLoaded = interstitial.addAdEventListener(
      AdEventType.LOADED,
      () => {
        console.log('✅ Interstitial Video Ad loaded successfully');
        setLoaded(true);
      }
    );

    const unsubscribeClosed = interstitial.addAdEventListener(
      AdEventType.CLOSED,
      () => {
        console.log('🔒 Interstitial Video Ad closed');
        setLoaded(false);
        
        // Execute callback if exists
        if (callbackRef.current) {
          callbackRef.current();
          callbackRef.current = null;
        }
        
        // Load next ad
        interstitial.load();
      }
    );

    const unsubscribeError = interstitial.addAdEventListener(
      AdEventType.ERROR,
      (error) => {
        console.log('❌ Interstitial Video Ad error:', error);
        setLoaded(false);
        
        // Execute callback even on error (proceed without ad)
        if (callbackRef.current) {
          callbackRef.current();
          callbackRef.current = null;
        }
      }
    );

    // Start loading the first ad
    interstitial.load();

    // Cleanup on unmount
    return () => {
      unsubscribeLoaded();
      unsubscribeClosed();
      unsubscribeError();
    };
  }, []);

  const showAd = (onAdClosed?: () => void) => {
    if (loaded) {
      // Store callback to be executed when ad closes
      callbackRef.current = onAdClosed || null;
      interstitial.show();
    } else {
      console.log('⏳ Interstitial Video Ad not ready yet, proceeding without ad');
      // If ad not loaded, execute callback immediately
      if (onAdClosed) {
        onAdClosed();
      }
    }
  };

  return { loaded, showAd };
};