import { FontAwesome6, Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, Image, Pressable, StatusBar, Text, View } from 'react-native';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';

const AllFeatured = () => {
  const router = useRouter();

  const FeaturedData = [
    {
      id: 1,
      title: "Desert Glamping",
      category: "POPULAR",
      description: "Sleep under a canopy of stars in the luxury dunes of Agafay.",
      price: 120,
      location: "Agafay Desert, Morocco",
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
      liked: false,
      icon: <MaterialIcons name="star-border" size={20} color={"#ff7a00"} />,
      color: "#ff7a00"
    },
    {
      id: 2,
      title: "Mountain Cabin",
      category: "ECO-LIVING",
      description: "Cozy wooden cabin surrounded by pine forests and mountain air.",
      price: 90,
      location: "Ifrane, Morocco",
      image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
      liked: true,
      icon: <FontAwesome6 name="leaf" size={18} color={"green"} />,
      color: "green"
    },
    {
      id: 3,
      title: "Beach Hut",
      category: "TRENDING",
      description: "Minimalist beach hut with a stunning ocean sunrise view.",
      price: 75,
      location: "Essaouira, Morocco",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      liked: false,
      icon: <FontAwesome6 name="arrow-trend-up" size={18} color={"red"} />,
      color: "red"
    },
    {
      id: 4,
      title: "Forest Dome",
      category: "NATURE",
      description: "Transparent dome inside a peaceful green forest retreat.",
      price: 140,
      location: "Chefchaouen, Morocco",
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
      liked: false,
      icon: <FontAwesome6 name="leaf" size={18} color={"green"} />,
      color: "green"
    },
    {
      id: 5,
      title: "Coastal Villa",
      category: "LUXURY",
      description: "Stunning villa with panoramic views of the Atlantic Ocean.",
      price: 200,
      location: "Agadir, Morocco",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
      liked: false,
      icon: <MaterialIcons name="star-border" size={18} color={"#ff7a00"} />,
      color: "#ff7a00"
    },
    {
      id: 6,
      title: "Riad Experience",
      category: "CULTURAL",
      description: "Traditional Moroccan riad in the heart of the medina.",
      price: 110,
      location: "Fes, Morocco",
      image: "https://images.unsplash.com/photo-1549294413-26f195200c16",
      liked: true,
      icon: <FontAwesome6 name="mosque" size={18} color={"#8b5cf6"} />,
      color: "#8b5cf6"
    },
    {
      id: 7,
      title: "Nomad Camp",
      category: "ADVENTURE",
      description: "Authentic Berber tent camp deep in the Sahara.",
      price: 95,
      location: "Merzouga, Morocco",
      image: "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a",
      liked: false,
      icon: <FontAwesome6 name="campground" size={18} color={"#f59e0b"} />,
      color: "#f59e0b"
    },
    {
      id: 8,
      title: "Atlas Retreat",
      category: "WELLNESS",
      description: "Peaceful mountain retreat with spa and yoga facilities.",
      price: 160,
      location: "Atlas Mountains, Morocco",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4",
      liked: false,
      icon: <FontAwesome6 name="spa" size={18} color={"#06b6d4"} />,
      color: "#06b6d4"
    }
  ];

  const handleItemPress = (item: any) => {
    router.push({
      pathname: '/(tabs)/FeaturedDetails',
      params: {
        id: item.id,
        title: item.title,
        category: item.category,
        description: item.description,
        price: item.price,
        location: item.location,
        image: item.image,
        color: item.color
      }
    });
  };

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" />
      <View className="flex-1 bg-white">
        {/* Header */}
        <Animated.View 
          entering={FadeInDown.duration(600)}
          className="pt-12 pb-4 px-6 bg-white border-b border-gray-200"
        >
          <View className="flex-row items-center justify-between">
            <Pressable onPress={() => router.back()} className="p-2">
              <Ionicons name="arrow-back" size={24} color="#000" />
            </Pressable>
            <Text style={{ fontFamily: 'PoppinsBold' }} className="text-2xl">
              Featured Experiences
            </Text>
            <View className="w-8" />
          </View>
        </Animated.View>

        {/* Featured List */}
        <FlatList
          data={FeaturedData}
          numColumns={2}
          contentContainerStyle={{ padding: 16, paddingBottom: 24 }}
          showsVerticalScrollIndicator={false}
          renderItem={({ item, index }) => (
            <Animated.View
              entering={FadeInRight.duration(600).delay(100 * index)}
              style={{ width: '50%', padding: 8 }}
            >
              <Pressable
                onPress={() => handleItemPress(item)}
                style={{
                  backgroundColor: "#fff",
                  borderRadius: 16,
                  overflow: "hidden",
                  elevation: 4,
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 4,
                }}
              >
                <Image
                  source={{ uri: item.image }}
                  style={{ width: "100%", height: 140 }}
                />

                <View style={{ padding: 10 }} className="flex flex-col gap-1">
                  <View className="flex flex-row items-center gap-1">
                    {item.icon}
                    <Text style={{ fontSize: 10, color: item.color, fontWeight: "600" }}>
                      {item.category}
                    </Text>
                  </View>

                  <Text 
                    style={{ fontSize: 14, fontWeight: "bold" }}
                    numberOfLines={1}
                  >
                    {item.title}
                  </Text>

                  <Text 
                    className="text-gray-600 text-xs"
                    numberOfLines={2}
                  >
                    {item.description}
                  </Text>

                  <View className="mt-1 flex flex-row items-center justify-between">
                    <Text style={{ color: "#ff7a00", fontWeight: "600", fontSize: 12 }}>
                      ${item.price}/night
                    </Text>
                    <MaterialIcons name="arrow-forward" size={14} color="orange" />
                  </View>
                </View>
              </Pressable>
            </Animated.View>
          )}
          keyExtractor={(item) => item.id.toString()}
        />
      </View>
    </>
  );
};

export default AllFeatured;
