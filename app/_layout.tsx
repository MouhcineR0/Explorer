import { useFonts } from 'expo-font';
import { Slot, SplashScreen } from "expo-router";

import './global.css';

import {
  FontAwesome,
  FontAwesome6,
  MaterialCommunityIcons,
  MaterialIcons,
  Octicons,
} from "@expo/vector-icons";
import { useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Navbar from './(tabs)/Navbar';
import Header from './components/Header';
SplashScreen.preventAutoHideAsync();


export default function RootLayout() {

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
    }
  }, [fontsLoaded]);

  if (!fontsLoaded)
    return null;

  return (
      <SafeAreaView style={{ flex: 1, paddingBottom: 45 }}>
        <Header />
        <Navbar />
        {/* <Stack>
          <Stack.Screen
            options={{headerShown : false}}
            name="(tabs)"
            />
        </Stack> */}
        <Slot />
      </SafeAreaView>
  );
}
