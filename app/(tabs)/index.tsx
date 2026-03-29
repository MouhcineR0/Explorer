import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { FlatList, ImageBackground, Pressable, ScrollView, StatusBar, Text, useWindowDimensions, View } from "react-native";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import Featured from "../components/Home/Featured";
import GuidCard from "../components/Home/GuidCard";
import Services from "../components/Home/Services";
import Slider from "../components/Home/Slider";

// import './global.css';

export default function Index() {
  const router = useRouter();
  
  const { width } = useWindowDimensions();
  const cardWidth = width * 0.9;
  const [activeIndex, setActiveIndex] = useState(500);
  const flatListRef = useRef<FlatList>(null);


  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => {
        const nextIndex = prevIndex + 1;
        flatListRef.current?.scrollToIndex({
          index: nextIndex,
          animated: true,
        });
        return nextIndex;
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

 const slides = [
  {
    id: 1,
    title: "Marrakech",
    subtitle: "The Red City awaits you",
    badge: "TOP DESTINATION",
    image: require("../../assets/images/marrakech.png"),
  },
  {
    id: 2,
    title: "Sahara Desert",
    subtitle: "Endless dunes and sunsets",
    badge: "ADVENTURE",
    image: require("../../assets/images/sahara.jpg"),
  },
  {
    id: 3,
    title: "Chefchaouen",
    subtitle: "The Blue Pearl of Morocco",
    badge: "CITY BREAK",
    image: require("../../assets/images/chefchaoun.png"),
  },
];

  // infinite scroll by repeating slides
  const infiniteSlides = Array.from({ length: 1000 }, (_, i) => ({
    ...slides[i % slides.length],
    uniqueId: i,
  }));

  return (
    <>
      {/* top bar android problem */}
      <StatusBar barStyle="dark-content" backgroundColor="transparent" />

      <ImageBackground
        source={require("../../assets/images/zelij.png")}
        style={{ flex: 1 }}
        resizeMode="cover"
        imageStyle={{ opacity: 0.12 }}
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
          <Slider />
        </Animated.View>

        <Animated.View entering={FadeInUp.duration(700).delay(260)} className="px-6 mt-2">
          <Pressable
            onPress={() => router.push('/(tabs)/Search' as any)}
            className="flex-row items-center justify-between bg-white rounded-2xl px-4 py-3 border border-gray-200"
          >
            <View className="flex-row items-center gap-3">
              <View className="bg-[#F97316]/10 p-2 rounded-xl">
                <Text style={{ color: '#F97316', fontSize: 14 }}>🔍</Text>
              </View>
              <View>
                <Text className="text-gray-400 text-xs">Search experiences</Text>
                <Text style={{ fontFamily: 'PoppinsMed', color: '#111827' }}>Where do you want to go?</Text>
              </View>
            </View>
            <Pressable
              onPress={() => router.push({ pathname: '/(tabs)/Search' as any, params: { openFilter: '1' } })}
              className="bg-[#0F3D5E] p-2 rounded-xl"
            >
              <Text style={{ color: 'white', fontSize: 12 }}>Filter</Text>
            </Pressable>
          </Pressable>
        </Animated.View>
        

          {/* services section */}
          <Animated.View entering={FadeInUp.duration(800).delay(400)}>
            <Services />
          </Animated.View>

          {/* Featured Experience */}
          <Animated.View entering={FadeInUp.duration(800).delay(600)}>
            <GuidCard />
          </Animated.View>
          
          <Animated.View entering={FadeInUp.duration(800).delay(800)}>
            <Featured />
          </Animated.View>
      </ScrollView>
      </ImageBackground>
    </>
  );
}
