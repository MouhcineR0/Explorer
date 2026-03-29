import { FontAwesome6, Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Image, Pressable, ScrollView, StatusBar, Text, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

const FeaturedDetails = () => {
  const router = useRouter();
  const { id, title, category, description, price, location, image, color } = useLocalSearchParams();

  const getIcon = (categoryStr: string) => {
    switch (categoryStr) {
      case 'POPULAR':
        return <MaterialIcons name="star-border" size={24} color={"#ff7a00"} />;
      case 'ECO-LIVING':
        return <FontAwesome6 name="leaf" size={22} color={"green"} />;
      case 'TRENDING':
        return <FontAwesome6 name="arrow-trend-up" size={22} color={"red"} />;
      case 'NATURE':
        return <FontAwesome6 name="leaf" size={22} color={"green"} />;
      default:
        return <MaterialIcons name="star-border" size={24} color={"#ff7a00"} />;
    }
  };

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      <ScrollView className="flex-1 bg-white">
        {/* Hero Image */}
        <Animated.View entering={FadeInUp.duration(600)}>
          <Image
            source={{ uri: image as string }}
            style={{ width: '100%', height: 400 }}
            resizeMode="cover"
          />
          {/* Back Button */}
          <Pressable
            onPress={() => router.back()}
            className="absolute top-12 left-4 bg-white/90 rounded-full p-3"
          >
            <Ionicons name="arrow-back" size={24} color="#000" />
          </Pressable>
          
          {/* Category Badge */}
          <View className="absolute top-12 right-4 bg-white/90 rounded-full px-4 py-2 flex-row items-center gap-1">
            {getIcon(category as string)}
            <Text style={{ fontSize: 12, color: color as string, fontWeight: '600' }}>
              {category}
            </Text>
          </View>
        </Animated.View>

        {/* Content */}
        <Animated.View entering={FadeInDown.duration(600).delay(200)} className="p-6">
          {/* Title */}
          <Text style={{ fontFamily: 'PoppinsBold' }} className="text-3xl mb-2">
            {title}
          </Text>

          {/* Location */}
          <View className="flex-row items-center gap-2 mb-6">
            <Ionicons name="location" size={20} color="#F97316" />
            <Text style={{ fontFamily: 'PoppinsMed' }} className="text-gray-600 text-base">
              {location}
            </Text>
          </View>

          {/* Description */}
          <View className="mb-6">
            <Text style={{ fontFamily: 'PoppinsMed' }} className="text-xl mb-3">
              About This Experience
            </Text>
            <Text style={{ fontFamily: 'Poppins' }} className="text-gray-700 text-base leading-6">
              {description}
            </Text>
            <Text style={{ fontFamily: 'Poppins' }} className="text-gray-700 text-base leading-6 mt-4">
              This unique experience offers you the chance to immerse yourself in authentic Moroccan culture.
              Whether you&apos;re seeking adventure, relaxation, or cultural enrichment, this destination has something special for everyone.
            </Text>
            <Text style={{ fontFamily: 'Poppins' }} className="text-gray-700 text-base leading-6 mt-4">
              Our carefully curated activities and accommodations ensure that your stay will be comfortable,
              memorable, and filled with unforgettable moments. Book now to secure your spot in this amazing experience!
            </Text>
          </View>

          {/* Features */}
          <View className="mb-6">
            <Text style={{ fontFamily: 'PoppinsMed' }} className="text-xl mb-3">
              What&apos;s Included
            </Text>
            <View className="gap-3">
              <View className="flex-row items-center gap-3">
                <FontAwesome6 name="check-circle" size={20} color="#22c55e" />
                <Text style={{ fontFamily: 'Poppins' }} className="text-gray-700 text-base">
                  Professional guide services
                </Text>
              </View>
              <View className="flex-row items-center gap-3">
                <FontAwesome6 name="check-circle" size={20} color="#22c55e" />
                <Text style={{ fontFamily: 'Poppins' }} className="text-gray-700 text-base">
                  All meals included
                </Text>
              </View>
              <View className="flex-row items-center gap-3">
                <FontAwesome6 name="check-circle" size={20} color="#22c55e" />
                <Text style={{ fontFamily: 'Poppins' }} className="text-gray-700 text-base">
                  Transportation to and from location
                </Text>
              </View>
              <View className="flex-row items-center gap-3">
                <FontAwesome6 name="check-circle" size={20} color="#22c55e" />
                <Text style={{ fontFamily: 'Poppins' }} className="text-gray-700 text-base">
                  24/7 customer support
                </Text>
              </View>
            </View>
          </View>

          {/* Price & Book Button */}
          <View className="bg-gray-50 rounded-2xl p-4 mb-4">
            <View className="flex-row items-center justify-between mb-4">
              <View>
                <Text style={{ fontFamily: 'Poppins' }} className="text-gray-600 text-sm">
                  Starting from
                </Text>
                <Text style={{ fontFamily: 'PoppinsBold' }} className="text-[#F97316] text-3xl">
                  ${price}
                  <Text className="text-base">/night</Text>
                </Text>
              </View>
              <View className="flex-row items-center gap-1">
                <MaterialIcons name="star" size={20} color="#F97316" />
                <Text style={{ fontFamily: 'PoppinsMed' }} className="text-lg">
                  4.8
                </Text>
                <Text className="text-gray-600">(124 reviews)</Text>
              </View>
            </View>
            
            <Pressable 
              className="bg-[#F97316] rounded-full py-4 items-center"
              onPress={() => {
                // Handle booking logic here
                console.log('Book now pressed');
              }}
            >
              <Text style={{ fontFamily: 'PoppinsMed' }} className="text-white text-lg">
                Book Now
              </Text>
            </Pressable>
          </View>
        </Animated.View>
      </ScrollView>
    </>
  );
};

export default FeaturedDetails;
