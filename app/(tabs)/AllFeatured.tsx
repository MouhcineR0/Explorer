import { FontAwesome6, Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Pressable, StatusBar, Text, View } from 'react-native';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';
import { featuredExperiences } from '@/src/data/featuredExperiences';
import { languageToCode, useTranslation } from '@/src/i18n';
import { experiencesApi, toFeaturedExperience } from '@/src/services/api';
import { useAppDispatch, useAppSelector } from '@/src/store';
import { toggleWishlistAsync } from '@/src/store/slices/wishlistSlice';
import { logAndUseFallback, simpleErrorMessage } from '@/src/utils/errorHandling';

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'POPULAR':
      return <MaterialIcons name="star-border" size={20} color="#ff7a00" />;
    case 'ECO-LIVING':
      return <FontAwesome6 name="leaf" size={18} color="green" />;
    case 'TRENDING':
      return <FontAwesome6 name="arrow-trend-up" size={18} color="red" />;
    case 'NATURE':
      return <FontAwesome6 name="leaf" size={18} color="green" />;
    case 'CULTURAL':
      return <FontAwesome6 name="mosque" size={18} color="#8b5cf6" />;
    case 'ADVENTURE':
      return <FontAwesome6 name="campground" size={18} color="#f59e0b" />;
    case 'WELLNESS':
      return <FontAwesome6 name="spa" size={18} color="#06b6d4" />;
    default:
      return <MaterialIcons name="star-border" size={20} color="#ff7a00" />;
  }
};

const AllFeatured = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const wishlistItems = useAppSelector((state) => state.wishlist.items);
  const language = useAppSelector((state) => state.preferences.language);
  const { t } = useTranslation(language);
  const [items, setItems] = useState(featuredExperiences);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    let mounted = true;

    experiencesApi
      .list({ limit: 20, lang: languageToCode(language) })
      .then((payload) => {
        if (mounted) {
          setNotice('');
          setItems(payload.map((item, index) => toFeaturedExperience(item, index)));
        }
      })
      .catch((error) => {
        if (mounted) {
          setNotice(simpleErrorMessage('Showing saved experiences. Some details may be unavailable.'));
          setItems(logAndUseFallback(error, { area: 'AllFeatured', action: 'list' }, featuredExperiences));
        }
      })
      .finally(() => {
        if (mounted) {
          setLoading(false);
        }
      });

    return () => {
      mounted = false;
    };
  }, [language]);

  const isWishlisted = (id: string) => wishlistItems.some((item: (typeof wishlistItems)[number]) => item.id === id);

  const handleItemPress = (item: typeof featuredExperiences[number]) => {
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
        color: item.color,
      },
    });
  };

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" />
      <View className="flex-1 bg-white">
        <Animated.View entering={FadeInDown.duration(600)} className="pt-12 pb-4 px-6 bg-white border-b border-gray-200">
          <View className="flex-row items-center justify-between">
            <Pressable onPress={() => router.canGoBack() ? router.back() : router.replace('/')} className="p-2">
              <Ionicons name="arrow-back" size={24} color="#000" />
            </Pressable>
            <Text style={{ fontFamily: 'PoppinsBold' }} className="text-2xl">
              {t('featuredExperiences')}
            </Text>
            <View className="w-8" />
          </View>
        </Animated.View>

        {loading ? (
          <View className="flex-1 items-center justify-center">
            <ActivityIndicator size="small" color="#0F3D5E" />
          </View>
        ) : (
          <FlatList
            data={items}
            ListHeaderComponent={notice ? <Text style={{ color: '#9A3412', backgroundColor: '#FFF7ED', borderColor: '#FED7AA', borderWidth: 1, borderRadius: 12, margin: 8, padding: 12 }}>{notice}</Text> : null}
            numColumns={2}
            contentContainerStyle={{ padding: 16, paddingBottom: 24 }}
            showsVerticalScrollIndicator={false}
            renderItem={({ item, index }) => (
              <Animated.View entering={FadeInRight.duration(600).delay(100 * index)} style={{ width: '50%', padding: 8 }}>
                <Pressable
                  onPress={() => handleItemPress(item)}
                  style={{
                    backgroundColor: '#fff',
                    borderRadius: 16,
                    overflow: 'hidden',
                    elevation: 4,
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.1,
                    shadowRadius: 4,
                  }}
                >
                  <Pressable
                    onPress={() => dispatch(toggleWishlistAsync(item))}
                    className="absolute top-2 right-2 z-20 bg-white/90 rounded-full p-2"
                  >
                    <MaterialIcons
                      name={isWishlisted(item.id) ? 'favorite' : 'favorite-border'}
                      size={18}
                      color={isWishlisted(item.id) ? '#EF4444' : '#374151'}
                    />
                  </Pressable>

                  <Image source={{ uri: item.image }} style={{ width: '100%', height: 140 }} />

                  <View style={{ padding: 10 }} className="flex flex-col gap-1">
                    <View className="flex flex-row items-center gap-1">
                      {getCategoryIcon(item.category)}
                      <Text style={{ fontSize: 10, color: item.color, fontWeight: '600' }}>
                        {item.category}
                      </Text>
                    </View>

                    <Text style={{ fontSize: 14, fontWeight: 'bold' }} numberOfLines={1}>
                      {item.title}
                    </Text>

                    <Text className="text-gray-600 text-xs" numberOfLines={2}>
                      {item.description}
                    </Text>

                    <View className="mt-1 flex flex-row items-center justify-between">
                      <Text style={{ color: '#ff7a00', fontWeight: '600', fontSize: 12 }}>
                        {t('fromNight', { price: item.price }).replace('From ', '')}
                      </Text>
                      <MaterialIcons name="arrow-forward" size={14} color="orange" />
                    </View>
                  </View>
                </Pressable>
              </Animated.View>
            )}
            keyExtractor={(item) => item.id}
          />
        )}
      </View>
    </>
  );
};

export default AllFeatured;
