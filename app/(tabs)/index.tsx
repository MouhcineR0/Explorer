import { FontAwesome6 } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, ImageBackground, Pressable, ScrollView, StatusBar, Text, View } from "react-native";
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
import { useTranslation } from '../i18n';
import { useAppSelector } from '../store';

// import './global.css';

export default function Index() {
  const router = useRouter();
  const [slides, setSlides] = useState<HomeSlide[]>(fallbackSlides);
  const [services, setServices] = useState<HomeService[]>(fallbackServices);
  const [guideHighlight, setGuideHighlight] = useState<HomeGuideHighlight>(fallbackGuideHighlight);
  const [featured, setFeatured] = useState(featuredExperiences);
  const [loading, setLoading] = useState(true);
  const [animationSeed, setAnimationSeed] = useState(0);
  const language = useAppSelector((state) => state.preferences.language);
  const { code, t, isRtl } = useTranslation(language);

  useFocusEffect(
    useCallback(() => {
      setAnimationSeed((current) => current + 1);
    }, []),
  );

  useEffect(() => {
    let mounted = true;

    const loadHome = async () => {
      const payload = await fetchHomePayload(code);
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
  }, [code]);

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
        <View key={`slider-${animationSeed}`} className="justify-center items-center z-[1] mt-5">
          <Slider slides={slides} />
        </View>

        <View key={`search-${animationSeed}`} className="px-6 mt-2">
          <Pressable
            onPress={() => router.push('/(tabs)/Search' as any)}
            className="flex-row items-center justify-between bg-sand-50 rounded-2xl px-4 py-3 border border-sand-200"
          >
            <View className="flex-row items-center gap-3" style={{ direction: isRtl ? 'rtl' : 'ltr' }}>
              <View>
                <Text className="text-gray-400 text-xs">{t('searchExperiences')}</Text>
                <Text style={{ fontFamily: 'PoppinsMed', color: '#111827' }}>{t('whereToGo')}</Text>
              </View>
            </View>
            <Pressable
              onPress={() => router.push({ pathname: '/(tabs)/Search' as any, params: { openFilter: '1' } })}
              className="bg-brand-900 p-2 rounded-xl"
            >
              <FontAwesome6 name="sliders" size={16} color="white" />
            </Pressable>
          </Pressable>
        </View>
        

          <View key={`services-${animationSeed}`}>
            <Services services={services} />
          </View>

          <View key={`guide-${animationSeed}`}>
            <GuidCard guide={guideHighlight} />
          </View>
          
          <View key={`featured-${animationSeed}`}>
            {loading ? (
              <View className="items-center py-8">
                <ActivityIndicator size="small" color="#0F3D5E" />
              </View>
            ) : (
              <Featured data={featured} />
            )}
          </View>
      </ScrollView>
      </ImageBackground>
    </>
  );
}
