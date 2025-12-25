import { useFonts } from 'expo-font';
import { Stack } from "expo-router";

import './global.css';

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    PoppinsBold: require('../assets/fonts/Poppins-Bold.ttf'),
    PoppinsSemi: require('../assets/fonts/Poppins-SemiBold.ttf'),
    PoppinsMed: require('../assets/fonts/Poppins-Medium.ttf'),
    Inter: require('../assets/fonts/Inter-Regular.otf'),
    InterMed: require('../assets/fonts/Inter-Medium.otf'),
  })
  if (!fontsLoaded)
    return null;

  return <Stack />;
}
