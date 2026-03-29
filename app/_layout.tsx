import {
    FontAwesome,
    FontAwesome6,
    MaterialCommunityIcons,
    MaterialIcons,
    Octicons,
} from "@expo/vector-icons";
import { useFonts } from 'expo-font';
import { Slot, SplashScreen } from "expo-router";
import { useEffect, useState } from 'react';
import Animated, { FadeIn } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Provider } from "react-redux";
import Navbar from './(tabs)/Navbar';
import Header from './components/Header';
import LoadingScreen from './components/LoadingScreen';

import './global.css';
import { store } from "./store";


SplashScreen.preventAutoHideAsync();


export default function RootLayout() {
  const [isAppReady, setIsAppReady] = useState(false);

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

  if (!fontsLoaded || !isAppReady) {
    return <LoadingScreen />;
  }

  return (
    <Provider store={store}>
      <Animated.View style={{ flex: 1 }} entering={FadeIn.duration(600)}>
        <SafeAreaView style={{ flex: 1, paddingBottom: 45 }} className="bg-white">
          <Header />
          <Navbar />
          <Slot />
        </SafeAreaView>
      </Animated.View>
    </Provider>
  );
}
