import { useEffect } from 'react';
import mobileAds from 'react-native-google-mobile-ads';
import Splash from "./splash";

export default function Index() {
  useEffect(() => {
    // Initialize AdMob when app starts
    mobileAds()
      .initialize()
      .then(adapterStatuses => {
        console.log('AdMob initialized successfully');
        console.log('Adapter statuses:', adapterStatuses);
      })
      .catch(error => {
        console.error('AdMob initialization error:', error);
      });
  }, []);

  return <Splash />;
}