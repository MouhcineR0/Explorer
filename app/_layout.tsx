import {
    FontAwesome,
    FontAwesome6,
    MaterialCommunityIcons,
    MaterialIcons,
    Octicons,
} from "@expo/vector-icons";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFonts } from 'expo-font';
import { Slot, SplashScreen, usePathname, useRouter } from "expo-router";
import { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import Navbar from './(tabs)/Navbar';
import AppErrorBoundary from '@/src/components/AppErrorBoundary';
import Header from '@/src/components/Header';
import LoadingScreen from '@/src/components/LoadingScreen';
import { ToastHost } from '@/src/components/ToastHost';
import { fetchWishlist } from '@/src/store/slices/wishlistSlice';
import { logError } from '@/src/utils/errorHandling';

import './global.css';
import { AppDispatch, persistor, RootState, store } from "@/src/store";


SplashScreen.preventAutoHideAsync();

const ONBOARDING_KEY = 'explorer_has_seen_onboarding';

function AppShell({ isOnboardingRoute }: { isOnboardingRoute: boolean }) {
  const dispatch = useDispatch<AppDispatch>();
  const token = useSelector((state: RootState) => state.auth.token);
  const language = useSelector((state: RootState) => state.preferences.language);

  useEffect(() => {
    if (token) {
      dispatch(fetchWishlist());
    }
  }, [dispatch, token, language]);

  return (
    <SafeAreaView style={{ flex: 1, paddingBottom: isOnboardingRoute ? 0 : 45 }} className="bg-sand-100">
      {!isOnboardingRoute ? <Header /> : null}
      {!isOnboardingRoute ? <Navbar /> : null}
      <Slot />
    </SafeAreaView>
  );
}


export default function RootLayout() {
  const [isAppReady, setIsAppReady] = useState(false);
  const [isOnboardingChecked, setIsOnboardingChecked] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

   const [fontsLoaded] = useFonts({
    ...FontAwesome.font,
    ...FontAwesome6.font,
    ...MaterialIcons.font,
    ...MaterialCommunityIcons.font,
    ...Octicons.font,
    PoppinsBold: require('../assets/fonts/Poppins-Bold.ttf'),
    PoppinsSemi: require('../assets/fonts/Poppins-SemiBold.ttf'),
    PoppinsMed: require('../assets/fonts/Poppins-Medium.ttf'),
    Inter: require('../assets/fonts/Inter-Regular.otf'),
    InterMed: require('../assets/fonts/Inter-Medium.otf'),
  });

  useEffect(()=>{
    if (fontsLoaded) {
      SplashScreen.hideAsync();
      // Small delay to ensure everything is rendered
      setTimeout(() => {
        setIsAppReady(true);
      }, 500);
    }
  }, [fontsLoaded]);

  useEffect(() => {
    if (!isAppReady) {
      return;
    }

    const syncOnboardingRoute = async () => {
      try {
        const hasSeenOnboarding = await AsyncStorage.getItem(ONBOARDING_KEY);
        const isOnboardingRoute = pathname === '/onboarding';

        if (!hasSeenOnboarding && !isOnboardingRoute) {
          router.replace('/onboarding' as any);
        }

        if (hasSeenOnboarding && isOnboardingRoute) {
          router.replace('/' as any);
        }
      } catch (error) {
        logError(error, { area: 'RootLayout', action: 'syncOnboardingRoute' });
        // Fall through to avoid blocking app render when storage is unavailable.
      }
      setIsOnboardingChecked(true);
    };

    syncOnboardingRoute();
  }, [isAppReady, pathname, router]);

  if (!fontsLoaded || !isAppReady || !isOnboardingChecked) {
    return <LoadingScreen />;
  }

  const isOnboardingRoute = pathname === '/onboarding';

  return (
    <AppErrorBoundary>
      <ToastHost />
      <Provider store={store}>
        <PersistGate loading={<LoadingScreen />} persistor={persistor}>
          <AppShell isOnboardingRoute={isOnboardingRoute} />
        </PersistGate>
      </Provider>
    </AppErrorBoundary>
  );
}
