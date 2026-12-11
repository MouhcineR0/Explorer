import { FontAwesome6 } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, ImageBackground, Pressable, ScrollView, StatusBar, Text, View } from "react-native";
import Featured from "@/src/components/Home/Featured";
import GuidCard from "@/src/components/Home/GuidCard";
import Services from "@/src/components/Home/Services";
import Slider from "@/src/components/Home/Slider";
import { featuredExperiences } from '@/src/data/featuredExperiences';
import {
    fallbackGuideHighlight,
    fallbackServices,
    fallbackSlides,
    HomeGuideHighlight,
    HomeService,
    HomeSlide,
} from '@/src/data/homeContent';
import { fetchHomePayload } from '@/src/services/homeApi';
import { useTranslation } from '@/src/i18n';
import { useAppSelector } from '@/src/store';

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

        <View className="mx-6 mt-3 mb-1 flex-row items-center border-b border-sand-200"
          style={{ direction: isRtl ? 'rtl' : 'ltr' }}>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push({ pathname: '/Search', params: { focusQuery: '1' } })}
            className="flex-1 flex-row items-center gap-3 pe-2"
            style={{ minHeight: 52 }}
          >
            <FontAwesome6 name="magnifying-glass" size={18} color="#0F3D5E" />
            <Text className="flex-1" style={{ fontFamily: 'PoppinsMed', color: '#162F36' }}>{t('searchStays')}</Text>
          </Pressable>
          <Pressable accessibilityRole="button"
            onPress={() => router.push({ pathname: '/Search', params: { openFilter: '1' } })}
            className="flex-row items-center gap-2 px-2"
            style={{ minHeight: 48 }}>
            <FontAwesome6 name="sliders" size={14} color="#0F3D5E" />
            <Text style={{ fontFamily: 'PoppinsMed', color: '#0F3D5E' }}>{t('filters')}</Text>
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
