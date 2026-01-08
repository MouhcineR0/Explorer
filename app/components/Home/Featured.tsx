import { FontAwesome6, MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInRight } from 'react-native-reanimated';

const Featured = () => {
  const router = useRouter();

  const FeaturedData = [
    {
        "id": 1,
        "title": "Desert Glamping",
        "category": "POPULAR",
        "description": "Sleep under a canopy of stars in the luxury dunes of Agafay.",
        "price": 120,
        "location": "Agafay Desert, Morocco",
        "image": "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
        "liked": false,
        "icon" : <MaterialIcons name="star-border" size={20} color={"#ff7a00"}/>,
        "color" : "#ff7a00"
    },
    {
        "id": 2,
        "title": "Mountain Cabin",
        "category": "ECO-LIVING",
        "description": "Cozy wooden cabin surrounded by pine forests and mountain air.",
        "price": 90,
        "location": "Ifrane, Morocco",
        "image": "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
        "liked": true,
        "icon" : <FontAwesome6 name="leaf" size={18} color={"green"}/>,
        "color" : "green"
    },
    {
        "id": 3,
        "title": "Beach Hut",
        "category": "TRENDING",
        "description": "Minimalist beach hut with a stunning ocean sunrise view.",
        "price": 75,
        "location": "Essaouira, Morocco",
        "image": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        "liked": false,
        "icon" : <FontAwesome6 name="arrow-trend-up" size={18} color={"red"}/>,
        "color" : "red"
    },
    {
        "id": 4,
        "title": "Forest Dome",
        "category": "NATURE",
        "description": "Transparent dome inside a peaceful green forest retreat.",
        "price": 140,
        "location": "Chefchaouen, Morocco",
        "image": "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
        "liked": false,
        "icon" : <FontAwesome6 name="leaf" size={18} color={"green"} />,
        "color" : "green"
    }
    ];

  return (
    <View className='flex items-start justify-start flex-col gap-2 mt-6'>
        <View className='flex-row justify-between items-center w-full px-6'>
            <Text className="text-lg" style={{fontFamily : "PoppinsMed"}}>Featured Experiences</Text>
            <Pressable onPress={() => router.push('/(tabs)/AllFeatured')}>
                <Text className='text-[#F97316]' style={{fontFamily : "PoppinsMed"}}>View All</Text>
            </Pressable>
        </View>
        {/* slider */}
        <FlatList
        data={FeaturedData}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        renderItem={({ item, index }) => (
            <Animated.View 
              entering={FadeInRight.duration(600).delay(100 * index)}
              style={{ paddingVertical: 16 , width : 300}}
            >
            <Pressable 
              onPress={() => router.push({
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
              })}
              className='mx-3' 
              style={{
                backgroundColor: "#fff",
                borderRadius: 22,
                overflow: "hidden",
                elevation: 6
              }}
            >
                <Image
                source={{ uri: item.image }}
                style={{ width: "100%", height: 220 }}
                />

                <View style={{ padding: 14 }} className='flex flex-col gap-2'>
                    <View className='flex flex-row items-center gap-1'>
                        {item.icon}
                        <Text style={{ fontSize: 12, color: item.color, fontWeight: "600" }}>
                            {item.category}
                        </Text>
                    </View>

                    <Text style={{ fontSize: 18, fontWeight: "bold" }}>
                        {item.title}
                    </Text>

                    <Text className=''>
                        {item.description}
                    </Text>

                    <View className='mt-2 flex flex-row items-center'>
                        <Text style={{ color: "#ff7a00", fontWeight: "600" }}>
                            From ${item.price}/night
                        </Text>
                        <MaterialIcons name="arrow-forward" size={16} color="orange" />
                    </View>
                </View>
            </Pressable>
            </Animated.View>
        )}
        />
    </View>
  )
}

export default Featured

const styles = StyleSheet.create({})