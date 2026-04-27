import { useFocusEffect } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import Login from '../modals/Login';
import { useTranslation } from '../i18n';
import { useAppDispatch, useAppSelector } from '../store';
import { Booking, BookingStatus, fetchBookings } from '../store/slices/bookingsSlice';

const statusStyles: Record<BookingStatus, { bg: string; text: string }> = {
  Confirmed: { bg: '#DCFCE7', text: '#166534' },
  Pending: { bg: '#FEF3C7', text: '#92400E' },
  Cancelled: { bg: '#FEE2E2', text: '#991B1B' },
};

export default function Orders() {
  const [loginVisible, setLoginVisible] = useState(false);
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { token } = useAppSelector((state) => state.auth);
  const language = useAppSelector((state) => state.preferences.language);
  const { t } = useTranslation(language);
  const { items: bookings, loading, errorMessage } = useAppSelector((state) => state.bookings);
  const isLoggedIn = !!token;
  const shouldShowLogin = loginVisible && !isLoggedIn;

  useFocusEffect(
    useCallback(() => {
      if (!isLoggedIn) {
        setLoginVisible(true);
      } else {
        setLoginVisible(false);
      }
      return () => setLoginVisible(false);
    }, [isLoggedIn])
  );

  useEffect(() => {
    if (isLoggedIn) {
      dispatch(fetchBookings());
    }
  }, [dispatch, isLoggedIn, language]);

  const onRefresh = useCallback(() => {
    if (!isLoggedIn) {
      setLoginVisible(true);
      return;
    }
    dispatch(fetchBookings());
  }, [dispatch, isLoggedIn]);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={loading} onRefresh={onRefresh} />}
    >
      <Animated.View entering={FadeInUp.duration(500)}>
        <Text style={styles.title}>{t('bookings')}</Text>
        <Text style={styles.subtitle}>Track your confirmed and upcoming guide reservations.</Text>
      </Animated.View>

      {!!errorMessage && (
        <View style={styles.errorCard}>
          <Text style={styles.errorText}>{errorMessage}</Text>
        </View>
      )}

      {!isLoggedIn ? (
        <Animated.View entering={FadeInUp.duration(500).delay(120)} style={styles.emptyCard}>
          <Text style={styles.emptyEmoji}>🔒</Text>
          <Text style={styles.emptyTitle}>Login required</Text>
          <Text style={styles.emptyText}>Please log in to view your guide bookings.</Text>
          <Pressable style={styles.ctaButton} onPress={() => setLoginVisible(true)}>
            <Text style={styles.ctaText}>Log in / Sign up</Text>
          </Pressable>
        </Animated.View>
      ) : bookings.length === 0 && !loading ? (
        <Animated.View entering={FadeInUp.duration(500).delay(120)} style={styles.emptyCard}>
          <Text style={styles.emptyEmoji}>🧭</Text>
          <Text style={styles.emptyTitle}>No guide bookings yet</Text>
          <Text style={styles.emptyText}>Explore local guides and reserve the right companion for your trip.</Text>
          <Pressable style={styles.ctaButton} onPress={() => router.push('/Guides')}>
            <Text style={styles.ctaText}>Browse Guides</Text>
          </Pressable>
        </Animated.View>
      ) : (
        <View style={styles.cardsWrapper}>
          {bookings.map((booking: Booking, index: number) => (
            <Animated.View
              key={booking.id}
              entering={FadeInUp.duration(450).delay(80 * (index + 1))}
              style={styles.bookingCard}
            >
              <View style={styles.cardTopRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.guideName}>
                    {booking.type === 'experience'
                      ? booking.experienceTitle
                      : booking.guideName}
                  </Text>
                  {booking.type === 'experience' && booking.location ? (
                    <Text style={styles.locationText}>{booking.location}</Text>
                  ) : null}
                </View>
                <View
                  style={[
                    styles.badge,
                    { backgroundColor: statusStyles[booking.status].bg },
                  ]}
                >
                  <Text style={[styles.badgeText, { color: statusStyles[booking.status].text }]}>
                    {booking.status}
                  </Text>
                </View>
              </View>
              {booking.type === 'experience' ? (
                <Text style={styles.dateLabel}>
                  Dates: {booking.startDate} - {booking.endDate} · Guests: {booking.guests}
                </Text>
              ) : (
                <Text style={styles.dateLabel}>Reserved Date: {booking.date}</Text>
              )}
            </Animated.View>
          ))}
        </View>
      )}

      <Login loginVisible={shouldShowLogin} setLoginVisible={setLoginVisible} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 100,
  },
  title: {
    fontFamily: 'PoppinsBold',
    fontSize: 24,
    color: '#111827',
  },
  subtitle: {
    marginTop: 6,
    color: '#6B7280',
    fontSize: 14,
    fontFamily: 'Inter',
  },
  errorCard: {
    marginTop: 14,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: '#FEF2F2',
    borderColor: '#FECACA',
    borderWidth: 1,
  },
  errorText: {
    color: '#B91C1C',
    fontFamily: 'Inter',
    fontSize: 13,
  },
  cardsWrapper: {
    marginTop: 14,
    gap: 12,
  },
  bookingCard: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  guideName: {
    flex: 1,
    color: '#111827',
    fontSize: 16,
    fontFamily: 'PoppinsMed',
  },
  badge: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: {
    fontSize: 12,
    fontFamily: 'PoppinsMed',
  },
  locationText: {
    marginTop: 2,
    fontFamily: 'Inter',
    fontSize: 12,
    color: '#6B7280',
  },
  dateLabel: {
    marginTop: 8,
    fontFamily: 'Inter',
    color: '#6B7280',
  },
  emptyCard: {
    marginTop: 24,
    backgroundColor: '#fff',
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 28,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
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
});
