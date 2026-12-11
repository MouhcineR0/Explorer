import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Alert, Image, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { languageToCode } from '@/src/i18n';
import { ApiUnavailableError, GuideApiItem, guidesApi } from '@/src/services/api';
import { useAppDispatch, useAppSelector } from '@/src/store';
import { createGuideBooking } from '@/src/store/slices/bookingsSlice';
import { logAndUseFallback } from '@/src/utils/errorHandling';

const parseBookingTime = (input: string) => {
  const match = /^(\d{4}-\d{2}-\d{2})(?:[ T](\d{2}:\d{2}))?$/.exec(input.trim());
  return new Date(match ? `${match[1]}T${match[2] ?? '00:00'}:00` : NaN);
};

const GuideDetails = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const dispatch = useAppDispatch();
  const token = useAppSelector((state) => state.auth.token);
  const language = useAppSelector((state) => state.preferences.language);
  const [guide, setGuide] = useState<GuideApiItem | null>(null);
  const [loading, setLoading] = useState(Boolean(params.id));
  const [loadFailed, setLoadFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [bookingVisible, setBookingVisible] = useState(false);
  const [bookingSubmitting, setBookingSubmitting] = useState(false);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [guests, setGuests] = useState(1);

  useEffect(() => {
    let mounted = true;
    setGuide(null);
    setLoadFailed(false);
    setBookingVisible(false);

    if (!params.id || typeof params.id !== 'string') {
      setLoading(false);
      return () => {
        mounted = false;
      };
    }

    setLoading(true);
    guidesApi
      .getById(params.id, languageToCode(language))
      .then((payload) => {
        if (mounted) {
          setGuide(payload);
        }
      })
      .catch((error) => {
        if (mounted) {
          setLoadFailed(true);
          if (error instanceof ApiUnavailableError) {
            console.info('[GuideDetails] Profile unavailable', error.status ?? error.message);
          } else {
            logAndUseFallback(error, { area: 'GuideDetails', action: 'getById', metadata: { id: params.id } }, null);
          }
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
  }, [language, params.id, attempt]);

  useEffect(() => {
    if (params.book === '1' && guide && guide.id === params.id) {
      setBookingVisible(true);
      router.setParams({ book: undefined });
    }
  }, [guide, params.id, params.book, router]);

  const parsedTags = useMemo(() => {
    if (!params.tags || typeof params.tags !== 'string') {
      return [] as string[];
    }

    try {
      const value = JSON.parse(params.tags);
      return Array.isArray(value) ? value.map((item) => String(item)) : [];
    } catch (error) {
      logAndUseFallback(error, { area: 'GuideDetails', action: 'parseTags' }, [] as string[]);
      return [] as string[];
    }
  }, [params.tags]);

  const name = guide?.name ?? ((params.name as string) ?? 'Guide');
  const location = guide ? `${guide.city}, Morocco` : ((params.location as string) ?? 'Morocco');
  const rating = guide ? guide.rating_avg.toFixed(1) : ((params.rating as string) ?? '4.8');
  const bio = guide?.bio ?? ((params.bio as string) ?? 'Local guide with a passion for storytelling and authentic experiences.');
  const languages = guide?.languages.join(', ') ?? ((params.languages as string) ?? 'English, French');
  const specialties = guide?.specialties.join(', ') ?? ((params.specialties as string) ?? 'History, Food Tours');
  const tags = guide?.specialties ?? parsedTags;
  const avatarSource = guide?.avatar_url ? { uri: guide.avatar_url } : require('../../assets/images/guideperson.png');
  const hourlyRate = guide?.hourly_rate ?? 0;

  const bookingHours = useMemo(() => {
    if (!startDate || !endDate) {
      return 1;
    }

    const start = parseBookingTime(startDate);
    const end = parseBookingTime(endDate);
    const diff = end.getTime() - start.getTime();

    if (Number.isNaN(diff) || diff < 0) {
      return 1;
    }

    return Math.max(1, Math.ceil(diff / (1000 * 60 * 60)) || 1);
  }, [endDate, startDate]);

  const estimatedTotal = hourlyRate * bookingHours;

  const isValidDateString = (value: string) => !Number.isNaN(parseBookingTime(value).getTime());

  const handleConfirmBooking = async () => {
    if (bookingSubmitting) {
      return;
    }

    const guideId = guide?.id ?? (typeof params.id === 'string' ? params.id : '');

    if (!token) {
      Alert.alert('Login required', 'Please log in before booking this guide.');
      return;
    }

    if (!guideId) {
      Alert.alert('Guide unavailable', 'This guide cannot be booked right now.');
      return;
    }

    if (!startDate || !endDate) {
      Alert.alert('Missing dates', 'Please enter start and end dates.');
      return;
    }

    if (!isValidDateString(startDate) || !isValidDateString(endDate)) {
      Alert.alert('Invalid format', 'Use YYYY-MM-DD or YYYY-MM-DD HH:mm in local time.');
      return;
    }

    if (parseBookingTime(endDate).getTime() < parseBookingTime(startDate).getTime()) {
      Alert.alert('Invalid range', 'End date must be on or after start date.');
      return;
    }

    setBookingSubmitting(true);
    try {
      const result = await dispatch(createGuideBooking({
        guideId,
        startDate: parseBookingTime(startDate).toISOString(),
        endDate: parseBookingTime(endDate).toISOString(),
        guests,
      }));

      if (createGuideBooking.fulfilled.match(result)) {
        setBookingVisible(false);
        Alert.alert('Booked', 'Your guide booking has been added to Orders.');
      } else {
        Alert.alert('Booking failed', (result.payload as string) || 'Please try again.');
      }
    } finally {
      setBookingSubmitting(false);
    }
  };

  const handleUnavailableAction = (label: string) => {
    Alert.alert('Unavailable', `${label} is not available yet.`);
  };

  if (loadFailed || loading) {
    return (
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <Pressable accessibilityRole="button" accessibilityLabel="Back" style={styles.backButton}
            onPress={() => router.canGoBack() ? router.back() : router.replace('/Guides')}>
            <Ionicons name="arrow-back" size={22} color="#111827" />
          </Pressable>
          <Text style={styles.headerTitle}>Guide Details</Text>
        </View>
        {loading ? <ActivityIndicator color="#0F3D5E" /> : (
          <View style={styles.profileCard}>
            <Text accessibilityLiveRegion="polite">We couldn't load this guide's profile.</Text>
            <Pressable accessibilityRole="button" style={styles.primaryButton} onPress={() => setAttempt(value => value + 1)}>
              <Text style={styles.primaryButtonText}>Try again</Text>
            </Pressable>
          </View>
        )}
      </View>
    );
  }

  return (
    <>
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Animated.View entering={FadeInDown.duration(500)} style={styles.headerRow}>
        <Pressable onPress={() => router.canGoBack() ? router.back() : router.replace('/Guides')} style={styles.backButton}>
          <Ionicons name="arrow-back" size={22} color="#111827" />
        </Pressable>
        <Text style={styles.headerTitle}>Guide Details</Text>
        <View style={{ width: 32 }} />
      </Animated.View>

      <Animated.View entering={FadeInDown.duration(500).delay(120)} style={styles.profileCard}>
        <Image
          source={avatarSource}
          style={styles.avatar}
        />
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.location}>{location}</Text>
        <View style={styles.ratingRow}>
          <MaterialIcons name="star" size={18} color="#F59E0B" />
          <Text style={styles.ratingText}>{rating}</Text>
          <Text style={styles.reviewText}>(120 reviews)</Text>
        </View>
      </Animated.View>

      <Animated.View entering={FadeInUp.duration(500).delay(180)} style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>About</Text>
        <Text style={styles.sectionText}>{bio}</Text>
      </Animated.View>

      <Animated.View entering={FadeInUp.duration(500).delay(230)} style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Languages</Text>
        <Text style={styles.sectionText}>{languages}</Text>
      </Animated.View>

      <Animated.View entering={FadeInUp.duration(500).delay(280)} style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Specialties</Text>
        <Text style={styles.sectionText}>{specialties}</Text>
      </Animated.View>

      {tags.length > 0 && (
        <Animated.View entering={FadeInUp.duration(500).delay(330)} style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Highlights</Text>
          <View style={styles.tagsRow}>
            {tags.map((tag: string) => (
              <View key={tag} style={styles.tagPill}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
        </Animated.View>
      )}

      <Animated.View entering={FadeInUp.duration(500).delay(380)} style={styles.actions}>
        <Pressable style={styles.primaryButton} onPress={() => setBookingVisible(true)}>
          <Text style={styles.primaryButtonText}>Book This Guide</Text>
        </Pressable>
        <Pressable style={styles.secondaryButton} onPress={() => handleUnavailableAction('Guide messaging')}>
          <Ionicons name="chatbubble-ellipses-outline" size={18} color="#0F3D5E" />
          <Text style={styles.secondaryButtonText}>Message Guide</Text>
        </Pressable>
      </Animated.View>
    </ScrollView>

    <Modal visible={bookingVisible} animationType="slide" transparent>
      <View style={styles.modalOverlay}>
        <View style={styles.modalSheet}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Book {name}</Text>
            <Pressable onPress={() => setBookingVisible(false)}>
              <Text style={styles.modalClose}>Close</Text>
            </Pressable>
          </View>

          <View style={styles.fieldRow}>
            <View style={styles.fieldBlock}>
              <Text style={styles.fieldLabel}>Start (local time)</Text>
              <TextInput placeholder="YYYY-MM-DD HH:mm" placeholderTextColor="#9CA3AF" value={startDate} onChangeText={setStartDate} style={styles.fieldInput} />
            </View>
            <View style={styles.fieldBlock}>
              <Text style={styles.fieldLabel}>End (local time)</Text>
              <TextInput placeholder="YYYY-MM-DD HH:mm" placeholderTextColor="#9CA3AF" value={endDate} onChangeText={setEndDate} style={styles.fieldInput} />
            </View>
          </View>

          <View style={styles.guestsRow}>
            <Text style={styles.fieldLabel}>Guests</Text>
            <View style={styles.counterRow}>
              <Pressable style={styles.counterButton} onPress={() => setGuests((value) => Math.max(1, value - 1))}>
                <Text style={styles.counterText}>-</Text>
              </Pressable>
              <Text style={styles.guestsValue}>{guests}</Text>
              <Pressable style={styles.counterButton} onPress={() => setGuests((value) => value + 1)}>
                <Text style={styles.counterText}>+</Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Price summary</Text>
            <Text style={styles.summaryLine}>${hourlyRate || 0} x {bookingHours} hour(s)</Text>
            <Text style={styles.summaryTotal}>Estimated total: ${estimatedTotal}</Text>
          </View>

          <Pressable
            style={[styles.confirmButton, bookingSubmitting && { opacity: 0.7 }]}
            onPress={handleConfirmBooking}
            disabled={bookingSubmitting}
          >
            {bookingSubmitting ? <ActivityIndicator size="small" color="#fff" /> : <Text style={styles.confirmText}>Confirm Booking</Text>}
          </Pressable>
        </View>
      </View>
    </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  headerRow: {
    paddingHorizontal: 16,
    paddingTop: 16,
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
  profileCard: {
    marginTop: 18,
    marginHorizontal: 20,
    backgroundColor: '#fff',
    borderRadius: 18,
    alignItems: 'center',
    paddingVertical: 24,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 22,
  },
  name: {
    marginTop: 12,
    fontFamily: 'PoppinsBold',
    fontSize: 20,
    color: '#111827',
  },
  location: {
    marginTop: 4,
    fontFamily: 'Inter',
    color: '#6B7280',
  },
  ratingRow: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontFamily: 'PoppinsMed',
    color: '#F59E0B',
  },
  reviewText: {
    color: '#9CA3AF',
    fontSize: 12,
  },
  sectionCard: {
    marginTop: 14,
    marginHorizontal: 20,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  sectionTitle: {
    fontFamily: 'PoppinsMed',
    fontSize: 14,
    color: '#111827',
  },
  sectionText: {
    marginTop: 6,
    fontFamily: 'Inter',
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 18,
  },
  tagsRow: {
    marginTop: 10,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tagPill: {
    backgroundColor: '#FFF7ED',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  tagText: {
    fontFamily: 'PoppinsMed',
    fontSize: 12,
    color: '#F97316',
  },
  actions: {
    marginTop: 18,
    marginBottom: 24,
    marginHorizontal: 20,
    gap: 10,
  },
  primaryButton: {
    backgroundColor: '#0F3D5E',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#fff',
    fontFamily: 'PoppinsMed',
    fontSize: 15,
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: '#0F3D5E',
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  secondaryButtonText: {
    color: '#0F3D5E',
    fontFamily: 'PoppinsMed',
    fontSize: 14,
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
    paddingTop: 16,
    paddingBottom: 24,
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
  fieldRow: {
    flexDirection: 'row',
    gap: 12,
  },
  fieldBlock: {
    flex: 1,
  },
  fieldLabel: {
    fontFamily: 'Inter',
    fontSize: 12,
    color: '#6B7280',
  },
  fieldInput: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginTop: 6,
    fontFamily: 'Inter',
    color: '#111827',
  },
  guestsRow: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  counterButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterText: {
    fontSize: 18,
    color: '#111827',
  },
  guestsValue: {
    fontFamily: 'PoppinsMed',
    fontSize: 16,
    color: '#111827',
  },
  summaryCard: {
    marginTop: 18,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 12,
  },
  summaryTitle: {
    fontFamily: 'PoppinsMed',
    color: '#111827',
  },
  summaryLine: {
    marginTop: 6,
    color: '#6B7280',
    fontFamily: 'Inter',
  },
  summaryTotal: {
    marginTop: 8,
    fontFamily: 'PoppinsBold',
    color: '#0F3D5E',
  },
  confirmButton: {
    marginTop: 20,
    backgroundColor: '#0F3D5E',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  confirmText: {
    color: '#fff',
    fontFamily: 'PoppinsMed',
    fontSize: 15,
  },
});

export default GuideDetails;
