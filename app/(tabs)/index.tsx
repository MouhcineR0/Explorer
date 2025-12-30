import { Feather, Ionicons, MaterialIcons } from "@expo/vector-icons";
import { usePathname } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { FlatList, ImageBackground, Modal, Pressable, ScrollView, StatusBar, Text, TextInput, useWindowDimensions, View } from "react-native";
import Featured from "../components/Home/Featured";
import GuidCard from "../components/Home/GuidCard";
import Services from "../components/Home/Services";
import Slider from "../components/Home/Slider";

// import './global.css';

export default function Index() {

  const pathname = usePathname();

  // isActive in react native
  const ColorLink = (LinkProp : string) : any => {
    return LinkProp == pathname ? "#0F3D5E" : "#e5e7eb";
  }
  
  const { width } = useWindowDimensions();
  const cardWidth = width * 0.9;
  const [activeIndex, setActiveIndex] = useState(500); // Start in middle for infinite scroll
  const flatListRef = useRef<FlatList>(null);
  const [loginVisible, setLoginVisible] = useState(false);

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
        className="mb-12" // bottom navbar hides features
      >
        <View className="mt-3 px-4">
        <View className="flex-row items-center justify-between rounded-3xl bg-white/95 px-5 py-4 shadow-lg">
          {/* logo + title */}
          <View className="flex-row items-center">
            <View className="w-11 h-11 rounded-full bg-orange-100 items-center justify-center mr-3 shadow-md">
              <MaterialIcons name="flight-takeoff" size={22} color="#D97706" />
            </View>
          </View>

          {/* language + user icons */}
          <View className="flex-row gap-3">
            {/* language icon (still navigates to Login screen if needed) */}
              <Pressable>
                <View className="w-11 h-11 rounded-full bg-white border border-slate-200 shadow-sm items-center justify-center">
                  <MaterialIcons name="language" size={20} color={"#64748B"} />
                </View>
              </Pressable>

            {/* profile icon opens login modal */}
            <Pressable onPress={() => setLoginVisible(true)}>
              <View className="w-11 h-11 rounded-full bg-white border border-slate-200 shadow-sm items-center justify-center relative">
                <Feather name="user" size={20} color={"#64748B"} />
                <View className="w-3.5 h-3.5 rounded-full bg-orange-400 border-2 border-white absolute -top-0.5 -right-0.5" />
              </View>
            </Pressable>
          </View>
          </View>
        </View>

        {/* hero slider */}
        <View className="justify-center items-center z-[1] mt-5">
          {/* Slider component */}
          <Slider />
          
          {/* destination input or redirection */}
          <View className="flex-row items-center py-3 px-5 bg-white w-[90%] relative bottom-4 rounded-3xl justify-between">
            <MaterialIcons name="search" size={30} color={"#F97316"} className="w-[15%]"/>
            <View className="w-[70%]">
              <Text className="text-gray-400">Destination</Text>
              <Text className="font-bold text-gray-400" style={{fontFamily : "PoppinsBold"}}>Where to next?</Text>
            </View>
            {/* icon filter */}
            <View className="bg-[#0F3D5E] p-2 rounded-xl">
              <Ionicons name="filter" size={27} color={"white"} className=""/>
            </View>
          </View>
        </View>
        

          {/* services section */}
          <Services />

          {/* Featured Experience */}
          <GuidCard />
          <Featured />
      </ScrollView>
      </ImageBackground>

      {/* Login modal */}
      <Modal
        visible={loginVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setLoginVisible(false)}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.4)",
            justifyContent: "flex-end",
          }}
        >
          <View
            style={{
              backgroundColor: "white",
              paddingHorizontal: 24,
              paddingTop: 16,
              paddingBottom: 32,
              borderTopLeftRadius: 28,
              borderTopRightRadius: 28,
            }}
          >
            {/* drag handle */}
            <View className="items-center mb-4">
              <View className="w-12 h-1.5 rounded-full bg-gray-300" />
            </View>

            <View className="flex-row justify-between items-center mb-4">
              <Text
                style={{ fontFamily: "PoppinsBold", fontSize: 20, color: "#111827" }}
              >
                Log in
              </Text>
              <Pressable onPress={() => setLoginVisible(false)}>
                <Text style={{ fontSize: 16, color: "#6B7280" }}>Close</Text>
              </Pressable>
            </View>

            <View className="mt-2">
              <Text style={{ fontFamily: "PoppinsMed", fontSize: 14, color: "#4B5563" }}>
                Email
              </Text>
              <TextInput
                placeholder="you@example.com"
                keyboardType="email-address"
                autoCapitalize="none"
                style={{
                  marginTop: 6,
                  borderRadius: 14,
                  borderWidth: 1,
                  borderColor: "#E5E7EB",
                  paddingHorizontal: 14,
                  paddingVertical: 10,
                  fontSize: 14,
                }}
              />
            </View>

            <View className="mt-4">
              <Text style={{ fontFamily: "PoppinsMed", fontSize: 14, color: "#4B5563" }}>
                Password
              </Text>
              <TextInput
                placeholder="••••••••"
                secureTextEntry
                style={{
                  marginTop: 6,
                  borderRadius: 14,
                  borderWidth: 1,
                  borderColor: "#E5E7EB",
                  paddingHorizontal: 14,
                  paddingVertical: 10,
                  fontSize: 14,
                }}
              />
            </View>

            <Pressable onPress={() => {}} className="mt-6">
              <View className="bg-[#0F3D5E] rounded-full items-center py-3">
                <Text
                  style={{
                    fontFamily: "PoppinsMed",
                    color: "white",
                    fontSize: 15,
                  }}
                >
                  Continue
                </Text>
              </View>
            </Pressable>
          </View>
        </View>
      </Modal>
    </>
  );
}
