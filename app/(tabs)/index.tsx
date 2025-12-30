import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { Link, usePathname } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { FlatList, ImageBackground, Pressable, ScrollView, StatusBar, Text, useWindowDimensions, View } from "react-native";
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
      >
        <View className="mt-3 px-4">
        <View className="flex-row items-center justify-between rounded-3xl bg-white/95 px-5 py-4 shadow-lg">
          {/* logo + title */}
          <View className="flex-row items-center">
            <View className="w-11 h-11 rounded-full bg-[#F97316] items-center justify-center mr-3 shadow-md">
              <MaterialIcons name="flight-takeoff" size={22} color="white" />
            </View>
            <View>
              <Text
                style={{
                  fontFamily: "PoppinsBold",
                  fontSize: 18,
                  color: "#111827",
                }}
              >
                MaTrip
              </Text>
            </View>
          </View>

          {/* login pill button  (it will be modified in case user is loged in)*/}
          <Link href="/Login" asChild>
          <Pressable>
              <View className="flex-row items-center rounded-full bg-[#020617] px-4 py-2 shadow-md">
                <Text
                  style={{
                    fontFamily: "PoppinsMed",
                    color: "white",
                    fontSize: 14,
                    marginRight: 6,
                  }}
                >
                  Log in
                </Text>
                <MaterialIcons name="arrow-forward" size={16} color="white" />
              </View>
          </Pressable>
          </Link>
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
    </>
  );
}
