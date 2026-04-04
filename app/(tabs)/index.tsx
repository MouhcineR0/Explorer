import { FontAwesome6 } from '@expo/vector-icons';
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, ImageBackground, Pressable, ScrollView, StatusBar, Text, View } from "react-native";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import Featured from "../components/Home/Featured";
import GuidCard from "../components/Home/GuidCard";
import Services from "../components/Home/Services";
import Slider from "../components/Home/Slider";
import { featuredExperiences } from '../data/featuredExperiences';
import {
    fallbackGuideHighlight,
    fallbackServices,
    fallbackSlides,
    HomeGuideHighlight,
    HomeService,
    HomeSlide,
} from '../data/homeContent';
import { fetchHomePayload } from '../services/homeApi';

// import './global.css';

export default function Index() {
  const router = useRouter();
  const [slides, setSlides] = useState<HomeSlide[]>(fallbackSlides);
  const [services, setServices] = useState<HomeService[]>(fallbackServices);
  const [guideHighlight, setGuideHighlight] = useState<HomeGuideHighlight>(fallbackGuideHighlight);
  const [featured, setFeatured] = useState(featuredExperiences);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const loadHome = async () => {
      const payload = await fetchHomePayload();
      if (!mounted) {
        return;
      }

      setSlides(payload.slides);
      setServices(payload.services);
      setGuideHighlight(payload.guideHighlight);
      setFeatured(payload.featured);
      setLoading(false);
    };

    loadHome();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <>
      {/* top bar android problem */}
      <StatusBar barStyle="dark-content" backgroundColor="transparent" />

      <ImageBackground
        source={require("../../assets/images/zelij.png")}
        style={{ flex: 1 }}
        resizeMode="cover"
        imageStyle={{ opacity: 0.08 }}
      >
      <ScrollView
        style={{ flex: 1 , backgroundColor: "transparent"}}
        contentContainerStyle={{ paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
        className="" // bottom navbar hides features
      >
        {/* hero slider */}
        <Animated.View 
          entering={FadeInDown.duration(800).delay(200)}
          className="justify-center items-center z-[1] mt-5"
        >
          {/* Slider component */}
          <Slider slides={slides} />
        </Animated.View>

        <Animated.View entering={FadeInUp.duration(700).delay(260)} className="px-6 mt-2">
          <Pressable
            onPress={() => router.push('/(tabs)/Search' as any)}
            className="flex-row items-center justify-between bg-sand-50 rounded-2xl px-4 py-3 border border-sand-200"
          >
            <View className="flex-row items-center gap-3">
              <View>
                <Text className="text-gray-400 text-xs">Search experiences</Text>
                <Text style={{ fontFamily: 'PoppinsMed', color: '#111827' }}>Where do you want to go?</Text>
              </View>
            </View>
            <Pressable
              onPress={() => router.push({ pathname: '/(tabs)/Search' as any, params: { openFilter: '1' } })}
              className="bg-brand-900 p-2 rounded-xl"
            >
              <FontAwesome6 name="sliders" size={16} color="white" />
            </Pressable>
          </Pressable>
        </Animated.View>
        

          {/* services section */}
          <Animated.View entering={FadeInUp.duration(800).delay(400)}>
            <Services services={services} />
          </Animated.View>

          {/* Featured Experience */}
          <Animated.View entering={FadeInUp.duration(800).delay(600)}>
            <GuidCard guide={guideHighlight} />
          </Animated.View>
          
          <Animated.View entering={FadeInUp.duration(800).delay(800)}>
            {loading ? (
              <View className="items-center py-8">
                <ActivityIndicator size="small" color="#0F3D5E" />
              </View>
            ) : (
              <Featured data={featured} />
            )}
          </Animated.View>
      </ScrollView>
      </ImageBackground>
    </>
  );
}
