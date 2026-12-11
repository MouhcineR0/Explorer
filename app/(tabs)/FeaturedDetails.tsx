import { FontAwesome6, Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, Alert, Animated as RNAnimated, Image, Modal, Pressable, ScrollView, StatusBar, StyleSheet, Text, TextInput, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { languageToCode } from '@/src/i18n';
import { experienceDetailsApi, toFeaturedExperience } from '@/src/services/api';
import { useAppDispatch, useAppSelector } from '@/src/store';
import { createExperienceBooking } from '@/src/store/slices/bookingsSlice';
import { logAndUseFallback } from '@/src/utils/errorHandling';

const FeaturedDetails = () => {
  const router = useRouter();
  const { id, title, category, description, price, location, image, color } = useLocalSearchParams();
  const dispatch = useAppDispatch();
  const { token } = useAppSelector((state) => state.auth);
  const language = useAppSelector((state) => state.preferences.language);
  const code = languageToCode(language);
  const [experience, setExperience] = useState(() =>
    toFeaturedExperience({ id, title, category, description, price, location, image, color }),
  );
  const [loading, setLoading] = useState(Boolean(id));
  const [bookingVisible, setBookingVisible] = useState(false);
  const [bookingSubmitting, setBookingSubmitting] = useState(false);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const bookingSlideAnim = useRef(new RNAnimated.Value(500)).current;

  useEffect(() => {
    let mounted = true;

    if (!id || typeof id !== 'string') {
      setLoading(false);
      return () => {
        mounted = false;
      };
    }

    experienceDetailsApi
      .getById(id, code)
      .then((payload) => {
        if (mounted) {
          setExperience(toFeaturedExperience(payload));
        }
      })
      .catch((error) => {
        if (mounted) {
          setExperience(
            logAndUseFallback(
              error,
              { area: 'FeaturedDetails', action: 'getById', metadata: { id } },
              toFeaturedExperience({ id, title, category, description, price, location, image, color }),
            ),
          );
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
  }, [category, code, color, description, id, image, location, price, title]);

  useEffect(() => {
    if (bookingVisible) {
      RNAnimated.spring(bookingSlideAnim, {
        toValue: 0,
        useNativeDriver: true,
        tension: 65,
        friction: 11,
      }).start();
      return;
    }

    RNAnimated.timing(bookingSlideAnim, {
      toValue: 500,
      duration: 220,
      useNativeDriver: true,
    }).start();
  }, [bookingSlideAnim, bookingVisible]);

  const priceValue = Number(experience.price ?? 0);

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) {
      return 1;
    }
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff = end.getTime() - start.getTime();
    if (Number.isNaN(diff) || diff <= 0) {
      return 1;
    }
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  }, [checkIn, checkOut]);

  const totalPrice = priceValue * nights * guests;

  const isValidDateString = (value: string) => {
    const parsed = new Date(value);
    return !Number.isNaN(parsed.getTime());
  };

  const getIcon = (categoryStr: string) => {
    switch (categoryStr) {
      case 'POPULAR':
        return <MaterialIcons name="star-border" size={24} color="#ff7a00" />;
      case 'ECO-LIVING':
        return <FontAwesome6 name="leaf" size={22} color="green" />;
      case 'TRENDING':
        return <FontAwesome6 name="arrow-trend-up" size={22} color="red" />;
      case 'NATURE':
        return <FontAwesome6 name="leaf" size={22} color="green" />;
      default:
        return <MaterialIcons name="star-border" size={24} color="#ff7a00" />;
    }
  };

  const handleConfirmBooking = async () => {
    if (bookingSubmitting) {
      return;
    }

    if (!token) {
      Alert.alert('Login required', 'Please log in before booking this experience.');
      return;
    }
    if (!checkIn || !checkOut) {
      Alert.alert('Missing dates', 'Please enter check-in and check-out dates.');
      return;
    }
    if (!isValidDateString(checkIn) || !isValidDateString(checkOut)) {
      Alert.alert('Invalid format', 'Please use valid dates in YYYY-MM-DD format.');
      return;
    }
    if (new Date(checkOut).getTime() <= new Date(checkIn).getTime()) {
      Alert.alert('Invalid range', 'Check-out must be after check-in.');
      return;
    }

    setBookingSubmitting(true);
    try {
      const result = await dispatch(createExperienceBooking({
        experienceId: String(id ?? ''),
        experienceTitle: String(experience.title ?? 'Experience'),
        location: String(experience.location ?? ''),
        startDate: `${checkIn}T00:00:00.000Z`,
        endDate: `${checkOut}T00:00:00.000Z`,
        guests,
        totalPrice,
      }));

      if (createExperienceBooking.fulfilled.match(result)) {
        setBookingVisible(false);
        Alert.alert('Booked', 'Your experience has been added to Orders.');
      } else {
        Alert.alert('Booking failed', (result.payload as string) || 'Please try again.');
      }
    } finally {
      setBookingSubmitting(false);
    }
  };

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      <ScrollView className="flex-1 bg-white">
        <Animated.View entering={FadeInUp.duration(600)}>
          <Image source={{ uri: experience.image }} style={{ width: '100%', height: 400 }} resizeMode="cover" />
          <Pressable onPress={() => router.canGoBack() ? router.back() : router.replace('/AllFeatured')} className="absolute top-12 left-4 bg-white/90 rounded-full p-3">
            <Ionicons name="arrow-back" size={24} color="#000" />
          </Pressable>

          <View className="absolute top-12 right-4 bg-white/90 rounded-full px-4 py-2 flex-row items-center gap-1">
            {getIcon(experience.category)}
            <Text style={{ fontSize: 12, color: experience.color, fontWeight: '600' }}>{experience.category}</Text>
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.duration(600).delay(200)} className="p-6">
          {loading ? <ActivityIndicator size="small" color="#0F3D5E" style={{ marginBottom: 16 }} /> : null}
          <Text style={{ fontFamily: 'PoppinsBold' }} className="text-3xl mb-2">{experience.title}</Text>

          <View className="flex-row items-center gap-2 mb-6">
            <Ionicons name="location" size={20} color="#F97316" />
            <Text style={{ fontFamily: 'PoppinsMed' }} className="text-gray-600 text-base">{experience.location}</Text>
          </View>

          <View className="mb-6">
            <Text style={{ fontFamily: 'PoppinsMed' }} className="text-xl mb-3">About This Experience</Text>
            <Text style={{ fontFamily: 'Inter' }} className="text-gray-700 text-base leading-6">{experience.description}</Text>
          </View>

          <View className="mb-6">
            <Text style={{ fontFamily: 'PoppinsMed' }} className="text-xl mb-3">What&apos;s Included</Text>
            <View className="gap-3">
              {['Professional guide services', 'All meals included', 'Transportation to and from location', '24/7 customer support'].map((item) => (
                <View key={item} className="flex-row items-center gap-3">
                  <FontAwesome6 name="check-circle" size={20} color="#22c55e" />
                  <Text style={{ fontFamily: 'Inter' }} className="text-gray-700 text-base">{item}</Text>
                </View>
              ))}
            </View>
          </View>

          <View className="bg-gray-50 rounded-2xl p-4 mb-4">
            <View className="flex-row items-center justify-between mb-4">
              <View>
                <Text style={{ fontFamily: 'Inter' }} className="text-gray-600 text-sm">Starting from</Text>
                <Text style={{ fontFamily: 'PoppinsBold' }} className="text-[#F97316] text-3xl">
                  ${experience.price}
                  <Text className="text-base">/night</Text>
                </Text>
              </View>
              <View className="flex-row items-center gap-1">
                <MaterialIcons name="star" size={20} color="#F97316" />
                <Text style={{ fontFamily: 'PoppinsMed' }} className="text-lg">4.8</Text>
                <Text className="text-gray-600">(124 reviews)</Text>
              </View>
            </View>

            <Pressable className="bg-[#F97316] rounded-full py-4 items-center" onPress={() => setBookingVisible(true)}>
              <Text style={{ fontFamily: 'PoppinsMed' }} className="text-white text-lg">Book Now</Text>
            </Pressable>
          </View>
        </Animated.View>
      </ScrollView>

      <Modal visible={bookingVisible} animationType="fade" transparent>
        <View style={styles.modalOverlay}>
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setBookingVisible(false)} />
          <RNAnimated.View style={[styles.modalSheet, { transform: [{ translateY: bookingSlideAnim }] }]}> 
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Book this stay</Text>
              <Pressable onPress={() => setBookingVisible(false)}>
                <Text style={styles.modalClose}>Close</Text>
              </Pressable>
            </View>

            <View style={styles.fieldRow}>
              <View style={styles.fieldBlock}>
                <Text style={styles.fieldLabel}>Check-in</Text>
                <TextInput placeholder="YYYY-MM-DD" placeholderTextColor="#9CA3AF" value={checkIn} onChangeText={setCheckIn} style={styles.fieldInput} />
              </View>
              <View style={styles.fieldBlock}>
                <Text style={styles.fieldLabel}>Check-out</Text>
                <TextInput placeholder="YYYY-MM-DD" placeholderTextColor="#9CA3AF" value={checkOut} onChangeText={setCheckOut} style={styles.fieldInput} />
              </View>
            </View>

            <View style={styles.guestsRow}>
              <Text style={styles.fieldLabel}>Guests</Text>
              <View style={styles.counterRow}>
                <Pressable style={styles.counterButton} onPress={() => setGuests((prev) => Math.max(1, prev - 1))}>
                  <Text style={styles.counterText}>-</Text>
                </Pressable>
                <Text style={styles.guestsValue}>{guests}</Text>
                <Pressable style={styles.counterButton} onPress={() => setGuests((prev) => prev + 1)}>
                  <Text style={styles.counterText}>+</Text>
                </Pressable>
              </View>
            </View>

            <View style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>Price summary</Text>
              <Text style={styles.summaryLine}>${priceValue} x {nights} night(s) x {guests} guest(s)</Text>
              <Text style={styles.summaryTotal}>Total: ${totalPrice}</Text>
            </View>

            <Pressable
              style={[styles.confirmButton, bookingSubmitting && { opacity: 0.7 }]}
              onPress={handleConfirmBooking}
              disabled={bookingSubmitting}
            >
              {bookingSubmitting ? <ActivityIndicator size="small" color="#fff" /> : <Text style={styles.confirmText}>Confirm Booking</Text>}
            </Pressable>
          </RNAnimated.View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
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
    color: '#F97316',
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

export default FeaturedDetails;
