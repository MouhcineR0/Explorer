import { FontAwesome6, MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react'
import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native'
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';
import { useAppDispatch, useAppSelector } from '../store';
import { removeFromWishlist, toggleWishlist } from '../store/slices/wishlistSlice';

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'POPULAR':
      return <MaterialIcons name="star-border" size={18} color="#ff7a00" />;
    case 'ECO-LIVING':
      return <FontAwesome6 name="leaf" size={16} color="green" />;
    case 'TRENDING':
      return <FontAwesome6 name="arrow-trend-up" size={16} color="red" />;
    case 'NATURE':
      return <FontAwesome6 name="leaf" size={16} color="green" />;
    case 'CULTURAL':
      return <FontAwesome6 name="mosque" size={16} color="#8b5cf6" />;
    case 'ADVENTURE':
      return <FontAwesome6 name="campground" size={16} color="#f59e0b" />;
    case 'WELLNESS':
      return <FontAwesome6 name="spa" size={16} color="#06b6d4" />;
    default:
      return <MaterialIcons name="star-border" size={18} color="#ff7a00" />;
  }
};

const Love = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const wishlistItems = useAppSelector((state) => state.wishlist.items);

  return (
    <View style={styles.container}>
      <Animated.View entering={FadeInDown.duration(500)} style={styles.header}>
        <Text style={styles.title}>My Wishlist</Text>
        <Text style={styles.subtitle}>Your saved experiences in one place.</Text>
      </Animated.View>

      {wishlistItems.length === 0 ? (
        <Animated.View entering={FadeInDown.duration(500).delay(120)} style={styles.emptyCard}>
          <Text style={styles.emptyEmoji}>❤️</Text>
          <Text style={styles.emptyTitle}>No saved experiences yet</Text>
          <Text style={styles.emptyText}>Tap the heart on a featured card to save it here.</Text>
          <Pressable style={styles.ctaButton} onPress={() => router.push('/(tabs)/AllFeatured')}>
            <Text style={styles.ctaText}>Browse Featured</Text>
          </Pressable>
        </Animated.View>
      ) : (
        <FlatList
          data={wishlistItems}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 96, paddingHorizontal: 16, paddingTop: 6 }}
          renderItem={({ item, index }) => (
            <Animated.View
              entering={FadeInRight.duration(450).delay(80 * (index + 1))}
              style={styles.card}
            >
              <Pressable
                onPress={() =>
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
                  })
                }
              >
                <Image source={{ uri: item.image }} style={styles.image} />
                <View style={styles.cardBody}>
                  <View style={styles.categoryRow}>
                    {getCategoryIcon(item.category)}
                    <Text style={[styles.categoryText, { color: item.color }]}>{item.category}</Text>
                  </View>
                  <Text style={styles.itemTitle}>{item.title}</Text>
                  <Text style={styles.itemDescription} numberOfLines={2}>{item.description}</Text>
                  <Text style={styles.price}>From ${item.price}/night</Text>
                </View>
              </Pressable>

              <View style={styles.actionsRow}>
                <Pressable style={styles.heartBtn} onPress={() => dispatch(toggleWishlist(item))}>
                  <MaterialIcons name="favorite" size={18} color="#EF4444" />
                  <Text style={styles.actionText}>Saved</Text>
                </Pressable>
                <Pressable style={styles.trashBtn} onPress={() => dispatch(removeFromWishlist(item.id))}>
                  <MaterialIcons name="delete-outline" size={18} color="#DC2626" />
                  <Text style={[styles.actionText, { color: '#DC2626' }]}>Remove</Text>
                </Pressable>
              </View>
            </Animated.View>
          )}
        />
      )}
    </View>
  )
}

export default Love

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  title: {
    fontFamily: 'PoppinsBold',
    fontSize: 24,
    color: '#111827',
  },
  subtitle: {
    marginTop: 4,
    color: '#6B7280',
    fontFamily: 'Inter',
    fontSize: 14,
  },
  emptyCard: {
    marginHorizontal: 20,
    marginTop: 16,
    backgroundColor: '#fff',
    borderRadius: 18,
    paddingHorizontal: 20,
    paddingVertical: 30,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
  },
  emptyEmoji: {
    fontSize: 36,
  },
  emptyTitle: {
    marginTop: 12,
    color: '#111827',
    fontSize: 18,
    fontFamily: 'PoppinsBold',
  },
  emptyText: {
    marginTop: 6,
    color: '#6B7280',
    fontSize: 14,
    textAlign: 'center',
    fontFamily: 'Inter',
  },
  ctaButton: {
    marginTop: 16,
    backgroundColor: '#0F3D5E',
    borderRadius: 999,
    paddingVertical: 11,
    paddingHorizontal: 18,
  },
  ctaText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'PoppinsMed',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  image: {
    width: '100%',
    height: 170,
  },
  cardBody: {
    padding: 12,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  categoryText: {
    fontSize: 12,
    fontFamily: 'PoppinsMed',
  },
  itemTitle: {
    marginTop: 6,
    fontSize: 17,
    color: '#111827',
    fontFamily: 'PoppinsBold',
  },
  itemDescription: {
    marginTop: 3,
    color: '#6B7280',
    fontSize: 13,
    fontFamily: 'Inter',
  },
  price: {
    marginTop: 8,
    color: '#F97316',
    fontSize: 14,
    fontFamily: 'PoppinsMed',
  },
  actionsRow: {
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  heartBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  trashBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionText: {
    color: '#374151',
    fontSize: 13,
    fontFamily: 'PoppinsMed',
  },
})