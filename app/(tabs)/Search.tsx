import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Pressable, Animated as RNAnimated, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { ToastModal } from '@/src/components/ToastHost';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { featuredExperiences } from '@/src/data/featuredExperiences';
import { languageToCode } from '@/src/i18n';
import { experiencesApi, toFeaturedExperience } from '@/src/services/api';
import { useAppSelector } from '@/src/store';
import { logAndUseFallback, simpleErrorMessage } from '@/src/utils/errorHandling';

const Search = () => {
  const router = useRouter();
  const { openFilter, focusQuery, cityQuery } = useLocalSearchParams<{ openFilter?: string; focusQuery?: string; cityQuery?: string }>();
  const queryInput = useRef<React.ComponentRef<typeof TextInput>>(null);
  const language = useAppSelector((state) => state.preferences.language);

  const [items, setItems] = useState(featuredExperiences);
  const [query, setQuery] = useState('');
  useEffect(() => {
    if (cityQuery) {
      setQuery(cityQuery);
      setLocation('All');
      setCategory('All');
      setMinPrice('');
      setMaxPrice('');
    }
  }, [cityQuery]);
  const [category, setCategory] = useState('All');
  const [location, setLocation] = useState('All');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [filterVisible, setFilterVisible] = useState(false);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState('');
  const slideAnim = useRef(new RNAnimated.Value(500)).current;

  useEffect(() => {
    let mounted = true;

    experiencesApi
      .list({ limit: 40, lang: languageToCode(language) })
      .then((payload) => {
        if (mounted) {
          setNotice('');
          setItems(payload.map((item, index) => toFeaturedExperience(item, index)));
        }
      })
      .catch((error) => {
        if (mounted) {
          setNotice(simpleErrorMessage('Showing saved experiences. Search results may be limited.'));
          setItems(logAndUseFallback(error, { area: 'Search', action: 'list' }, featuredExperiences));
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

  const categories = useMemo(() => {
    const values = items.map((item) => item.category);
    return ['All', ...Array.from(new Set(values))];
  }, [items]);

  const locations = useMemo(() => {
    const values = items.map((item) => item.location.split(',')[0].trim());
    return ['All', ...Array.from(new Set(values))];
  }, [items]);

  useEffect(() => {
    if (openFilter === '1') {
      queryInput.current?.blur();
      setFilterVisible(true);
      router.setParams({ openFilter: undefined, focusQuery: undefined });
    } else if (focusQuery === '1') {
      setFilterVisible(false);
      const frame = requestAnimationFrame(() => {
        queryInput.current?.focus();
        router.setParams({ focusQuery: undefined });
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [focusQuery, openFilter, router]);

  useEffect(() => {
    if (filterVisible) {
      RNAnimated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: true,
        tension: 65,
        friction: 11,
      }).start();
    } else {
      RNAnimated.timing(slideAnim, {
        toValue: 500,
        duration: 220,
        useNativeDriver: true,
      }).start();
    }
  }, [filterVisible, slideAnim]);

  const filtered = useMemo(() => {
    const min = minPrice ? Number(minPrice) : null;
    const max = maxPrice ? Number(maxPrice) : null;

    return items.filter((item) => {
      const matchesQuery = query
        ? [item.title, item.description, item.location, item.category]
            .join(' ')
            .toLowerCase()
            .includes(query.toLowerCase())
        : true;

      const matchesCategory = category === 'All' ? true : item.category === category;
      const place = item.location.split(',')[0].trim();
      const matchesLocation = location === 'All' ? true : place === location;
      const matchesMin = min === null ? true : item.price >= min;
      const matchesMax = max === null ? true : item.price <= max;

      return matchesQuery && matchesCategory && matchesLocation && matchesMin && matchesMax;
    });
  }, [category, items, location, maxPrice, minPrice, query]);

  return (
    <View style={styles.container}>
      <Animated.View entering={FadeInDown.duration(450)} style={styles.headerRow}>
        <Pressable onPress={() => router.canGoBack() ? router.back() : router.replace('/')} style={styles.backButton}>
          <Ionicons name="arrow-back" size={22} color="#111827" />
        </Pressable>
        <Text style={styles.headerTitle}>Search & Filters</Text>
        <Pressable onPress={() => setFilterVisible(true)} style={styles.filterButton}>
          <Ionicons name="options" size={18} color="#0F3D5E" />
        </Pressable>
      </Animated.View>

      <View style={styles.searchBox}>
        <MaterialIcons name="search" size={22} color="#9CA3AF" />
        <TextInput
          ref={queryInput}
          placeholder="Search experiences, cities, or categories"
          placeholderTextColor="#9CA3AF"
          value={query}
          onChangeText={setQuery}
          style={styles.searchInput}
        />
      </View>

      {notice ? <Text style={styles.notice}>{notice}</Text> : null}

      <View style={styles.resultsRow}>
        <Text style={styles.resultsText}>{filtered.length} results</Text>
        <Pressable onPress={() => setFilterVisible(true)}>
          <Text style={styles.filterLink}>Edit filters</Text>
        </Pressable>
      </View>

      {loading ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <ActivityIndicator size="small" color="#0F3D5E" />
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 120, paddingHorizontal: 16 }}
          renderItem={({ item, index }) => (
            <Animated.View entering={FadeInUp.duration(450).delay(index * 60)} style={styles.card}>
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
                  <View style={styles.badgeRow}>
                    <View style={[styles.badge, { backgroundColor: `${item.color}22` }]}>
                      <Text style={[styles.badgeText, { color: item.color }]}>{item.category}</Text>
                    </View>
                  </View>
                  <Text style={styles.title}>{item.title}</Text>
                  <Text style={styles.location}>{item.location}</Text>
                  <Text style={styles.price}>From ${item.price}/night</Text>
                </View>
              </Pressable>
            </Animated.View>
          )}
        />
      )}

      <ToastModal visible={filterVisible} animationType="fade" transparent onRequestClose={() => setFilterVisible(false)}>
        <View style={styles.modalOverlay}>
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setFilterVisible(false)} />
          <RNAnimated.View style={[styles.modalSheet, { transform: [{ translateY: slideAnim }] }]}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Filters</Text>
              <Pressable onPress={() => setFilterVisible(false)}>
                <Text style={styles.modalClose}>Close</Text>
              </Pressable>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.sectionLabel}>Category</Text>
              <View style={styles.pillRow}>
                {categories.map((item) => (
                  <Pressable key={item} onPress={() => setCategory(item)} style={[styles.pill, category === item && styles.pillActive]}>
                    <Text style={[styles.pillText, category === item && styles.pillTextActive]}>{item}</Text>
                  </Pressable>
                ))}
              </View>

              <Text style={styles.sectionLabel}>Location</Text>
              <View style={styles.pillRow}>
                {locations.map((item) => (
                  <Pressable key={item} onPress={() => setLocation(item)} style={[styles.pill, location === item && styles.pillActive]}>
                    <Text style={[styles.pillText, location === item && styles.pillTextActive]}>{item}</Text>
                  </Pressable>
                ))}
              </View>

              <Text style={styles.sectionLabel}>Price range</Text>
              <View style={styles.priceRow}>
                <View style={styles.priceInputWrap}>
                  <Text style={styles.priceLabel}>Min</Text>
                  <TextInput value={minPrice} onChangeText={setMinPrice} keyboardType="numeric" placeholder="0" placeholderTextColor="#9CA3AF" style={styles.priceInput} />
                </View>
                <View style={styles.priceInputWrap}>
                  <Text style={styles.priceLabel}>Max</Text>
                  <TextInput value={maxPrice} onChangeText={setMaxPrice} keyboardType="numeric" placeholder="300" placeholderTextColor="#9CA3AF" style={styles.priceInput} />
                </View>
              </View>

              <Pressable style={styles.applyButton} onPress={() => setFilterVisible(false)}>
                <Text style={styles.applyButtonText}>Apply filters</Text>
              </Pressable>
            </ScrollView>
          </RNAnimated.View>
        </View>
      </ToastModal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  headerRow: {
    paddingTop: 16,
    paddingHorizontal: 16,
    paddingBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontFamily: 'PoppinsMed',
    fontSize: 16,
    color: '#111827',
  },
  filterButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBox: {
    marginHorizontal: 16,
    marginTop: 6,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  searchInput: {
    marginLeft: 10,
    fontFamily: 'Inter',
    fontSize: 14,
    color: '#111827',
    flex: 1,
  },
  notice: {
    backgroundColor: '#FFF7ED',
    borderColor: '#FED7AA',
    borderWidth: 1,
    borderRadius: 12,
    color: '#9A3412',
    fontSize: 13,
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 12,
  },
  resultsRow: {
    marginHorizontal: 16,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  resultsText: {
    fontFamily: 'Inter',
    color: '#6B7280',
    fontSize: 12,
  },
  filterLink: {
    color: '#F97316',
    fontFamily: 'PoppinsMed',
    fontSize: 12,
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
    height: 160,
  },
  cardBody: {
    padding: 12,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  badge: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: {
    fontFamily: 'PoppinsMed',
    fontSize: 11,
  },
  title: {
    marginTop: 6,
    fontFamily: 'PoppinsBold',
    fontSize: 16,
    color: '#111827',
  },
  location: {
    marginTop: 4,
    fontFamily: 'Inter',
    fontSize: 12,
    color: '#6B7280',
  },
  price: {
    marginTop: 6,
    fontFamily: 'PoppinsMed',
    fontSize: 13,
    color: '#F97316',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(17, 24, 39, 0.45)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 24,
    maxHeight: '85%',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  modalTitle: {
    fontFamily: 'PoppinsMed',
    fontSize: 16,
    color: '#111827',
  },
  modalClose: {
    fontFamily: 'PoppinsMed',
    fontSize: 13,
    color: '#9CA3AF',
  },
  sectionLabel: {
    marginTop: 12,
    fontFamily: 'PoppinsMed',
    fontSize: 13,
    color: '#111827',
  },
  pillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 10,
  },
  pill: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#fff',
  },
  pillActive: {
    backgroundColor: '#0F3D5E',
    borderColor: '#0F3D5E',
  },
  pillText: {
    fontFamily: 'Inter',
    fontSize: 12,
    color: '#6B7280',
  },
  pillTextActive: {
    color: '#fff',
  },
  priceRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 10,
  },
  priceInputWrap: {
    flex: 1,
  },
  priceLabel: {
    fontFamily: 'Inter',
    fontSize: 11,
    color: '#9CA3AF',
  },
  priceInput: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginTop: 6,
    fontFamily: 'Inter',
    color: '#111827',
  },
  applyButton: {
    backgroundColor: '#0F3D5E',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 18,
  },
  applyButtonText: {
    color: '#fff',
    fontFamily: 'PoppinsMed',
    fontSize: 14,
  },
});

export default Search;
