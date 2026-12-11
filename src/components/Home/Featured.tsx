import { FontAwesome6, MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { FlatList, Image, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { featuredExperiences } from '../../data/featuredExperiences';
import { useTranslation } from '../../i18n';
import { useAppDispatch, useAppSelector } from '../../store';
import { toggleWishlistAsync } from '../../store/slices/wishlistSlice';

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

type FeaturedProps = {
  data?: typeof featuredExperiences;
};

const Featured = ({ data = featuredExperiences }: FeaturedProps) => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const wishlistItems = useAppSelector((state) => state.wishlist.items);
  const language = useAppSelector((state) => state.preferences.language);
  const { t, isRtl } = useTranslation(language);
  const { width } = useWindowDimensions();

  const featuredData = data.slice(0, 4);
  const cardWidth = Math.min(Math.max(width - 76, 280), 340);
  const sidePadding = 24;
  const cardGap = 12;
  const snapInterval = cardWidth + cardGap;

  const isWishlisted = (id: string) => wishlistItems.some((item: (typeof wishlistItems)[number]) => item.id === id);

  return (
    <View className="flex items-start justify-start flex-col gap-2 mt-6">
      <View className="flex-row justify-between items-center w-full px-6">
        <Text className="text-lg" style={{ fontFamily: 'PoppinsMed' }}>{t('featuredExperiences')}</Text>
        <Pressable onPress={() => router.push('/(tabs)/AllFeatured')}>
          <Text className="text-accent-500" style={{ fontFamily: 'PoppinsMed' }}>{t('viewAll')}</Text>
        </Pressable>
      </View>
      <FlatList
        data={featuredData}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={snapInterval}
        snapToAlignment="start"
        decelerationRate="fast"
        disableIntervalMomentum
        contentContainerStyle={{ paddingHorizontal: sidePadding }}
        ItemSeparatorComponent={() => <View style={{ width: cardGap }} />}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <Animated.View
            entering={FadeInRight.duration(600).delay(100 * index)}
            style={{ paddingVertical: 16, width: cardWidth }}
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
                  color: item.color,
                },
              })}
              style={{
                backgroundColor: '#FCFBF8',
                borderRadius: 22,
                overflow: 'hidden',
                elevation: 6,
                shadowColor: '#0F172A',
                shadowOffset: { width: 0, height: 6 },
                shadowOpacity: 0.08,
                shadowRadius: 12,
              }}
            >
              <Pressable
                onPress={() => dispatch(toggleWishlistAsync(item))}
                style={styles.heartButton}
              >
                <MaterialIcons
                  name={isWishlisted(item.id) ? 'favorite' : 'favorite-border'}
                  size={22}
                  color={isWishlisted(item.id) ? '#EF4444' : '#374151'}
                />
              </Pressable>

              <Image source={{ uri: item.image }} style={{ width: '100%', height: 220 }} />

              <View style={{ padding: 14, direction: isRtl ? 'rtl' : 'ltr' }} className="flex flex-col gap-2">
                <View className="flex flex-row items-center gap-1">
                  {getCategoryIcon(item.category)}
                  <Text style={{ fontSize: 12, color: item.color, fontWeight: '600' }}>
                    {item.category}
                  </Text>
                </View>

                <Text style={{ fontSize: 18, fontWeight: 'bold' }}>{item.title}</Text>

                <Text>{item.description}</Text>

                <View className="mt-2 flex flex-row items-center">
                  <Text style={{ color: '#ff7a00', fontWeight: '600' }}>
                    {t('fromNight', { price: item.price })}
                  </Text>
                  <MaterialIcons name="arrow-forward" size={16} color="orange" />
                </View>
              </View>
            </Pressable>
          </Animated.View>
        )}
      />
    </View>
  );
};

export default Featured;

const styles = StyleSheet.create({
  heartButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    zIndex: 20,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
