import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useAppDispatch, useAppSelector } from '@/src/store';
import { fetchWishlist, toggleWishlistAsync } from '@/src/store/slices/wishlistSlice';
import { USER_ERROR_MESSAGES } from '@/src/utils/errorHandling';

const Love = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const wishlistItems = useAppSelector((state) => state.wishlist.items);
  const refreshFailed = useAppSelector(state => state.wishlist.errorMessage === USER_ERROR_MESSAGES.wishlistLoad);

  return (
    <View style={styles.container}>
      <Animated.View entering={FadeInDown.duration(450)} style={styles.header}>
        <Text style={styles.title}>Wishlist</Text>
        <View style={styles.countPill}>
          <Text style={styles.countText}>{wishlistItems.length} saved</Text>
        </View>
      </Animated.View>

      {refreshFailed && (
        <View style={{ margin: 16, gap: 8 }}>
          <Text accessibilityLiveRegion="polite">{wishlistItems.length ? USER_ERROR_MESSAGES.wishlistLoad : 'Your wishlist could not be loaded.'}</Text>
          <Pressable accessibilityRole="button" style={styles.ctaButton} onPress={() => dispatch(fetchWishlist())}>
            <Text style={styles.ctaText}>Try again</Text>
          </Pressable>
        </View>
      )}
      {wishlistItems.length === 0 && refreshFailed ? null : wishlistItems.length === 0 ? (
        <Animated.View entering={FadeInDown.duration(500).delay(80)} style={styles.emptyCard}>
          <View style={styles.emptyIconWrap}>
            <MaterialIcons name="bookmark-border" size={46} color="#0F3D5E" />
          </View>
          <Text style={styles.emptyTitle}>Your Wishlist is Empty</Text>
          <Text style={styles.emptyText}>Save experiences you love and they will appear here.</Text>
          <Pressable style={styles.ctaButton} onPress={() => router.push('/(tabs)/AllFeatured')}>
            <Text style={styles.ctaText}>Explore</Text>
          </Pressable>
        </Animated.View>
      ) : (
        <FlatList
          data={wishlistItems}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 96, paddingHorizontal: 16, paddingTop: 4 }}
          renderItem={({ item, index }) => (
            <Animated.View
              entering={FadeInDown.duration(380).delay(60 * (index + 1))}
              style={styles.listCard}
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
                style={styles.rowContent}
              >
                <Image source={{ uri: item.image }} style={styles.thumb} />

                <View style={styles.infoColumn}>
                  <Text style={styles.itemTitle} numberOfLines={1}>{item.title}</Text>
                  <Text style={styles.reviewLine}>Category: {item.category}</Text>

                  <View style={styles.locationRow}>
                    <Ionicons name="location-outline" size={13} color="#6B7280" />
                    <Text style={styles.locationText} numberOfLines={1}>{item.location}</Text>
                  </View>

                  <Text style={styles.price}>${item.price}</Text>
                </View>
              </Pressable>

              <View style={styles.actionsColumn}>
                <Pressable
                  style={styles.removeBtn}
                  onPress={() => dispatch(toggleWishlistAsync(item))}
                >
                  <MaterialIcons name="close" size={18} color="#475569" />
                </Pressable>

                <Pressable
                  style={styles.addBtn}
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
                  <Text style={styles.addBtnText}>View</Text>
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
    backgroundColor: '#F8F5F0',
  },
  header: {
    marginTop: 6,
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontFamily: 'PoppinsBold',
    fontSize: 23,
    color: '#111827',
  },
  countPill: {
    backgroundColor: '#EAF2F6',
    borderWidth: 1,
    borderColor: '#D1E1EB',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  countText: {
    color: '#0F3D5E',
    fontFamily: 'PoppinsMed',
    fontSize: 12,
  },
  emptyCard: {
    marginHorizontal: 18,
    marginTop: 18,
    backgroundColor: '#FCFBF8',
    borderRadius: 22,
    paddingHorizontal: 22,
    paddingVertical: 34,
    borderWidth: 1,
    borderColor: '#E8E1D5',
    alignItems: 'center',
  },
  emptyIconWrap: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: '#EAF2F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    marginTop: 12,
    color: '#111827',
    fontSize: 20,
    fontFamily: 'PoppinsBold',
  },
  emptyText: {
    marginTop: 8,
    color: '#6B7280',
    fontSize: 14,
    textAlign: 'center',
    fontFamily: 'Inter',
    maxWidth: 260,
  },
  ctaButton: {
    marginTop: 18,
    backgroundColor: '#0F3D5E',
    borderRadius: 999,
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  ctaText: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'PoppinsMed',
  },
  listCard: {
    backgroundColor: '#FCFBF8',
    borderRadius: 18,
    marginBottom: 12,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8E1D5',
  },
  rowContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  thumb: {
    width: 86,
    height: 86,
    borderRadius: 14,
  },
  infoColumn: {
    flex: 1,
    justifyContent: 'center',
    paddingRight: 8,
  },
  reviewLine: {
    marginTop: 2,
    color: '#6B7280',
    fontSize: 12,
    fontFamily: 'Inter',
  },
  itemTitle: {
    fontSize: 15,
    color: '#111827',
    fontFamily: 'PoppinsBold',
  },
  locationRow: {
    marginTop: 5,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locationText: {
    maxWidth: '92%',
    color: '#6B7280',
    fontSize: 12,
    fontFamily: 'Inter',
  },
  price: {
    marginTop: 8,
    color: '#F97316',
    fontSize: 16,
    fontFamily: 'PoppinsMed',
  },
  actionsColumn: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 86,
    marginLeft: 8,
  },
  removeBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#EEF2F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtn: {
    backgroundColor: '#0F3D5E',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  addBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontFamily: 'PoppinsMed',
  },
})
