import { Feather, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import Login from '@/src/modals/Login';
import { useTranslation } from '@/src/i18n';
import { adminApi, AdminBookingApiItem, AdminStatsApiItem, AdminUserApiItem } from '@/src/services/api';
import { useAppSelector } from '@/src/store';
import { logError, simpleErrorMessage, USER_ERROR_MESSAGES } from '@/src/utils/errorHandling';
import { showToast } from '@/src/utils/toast';

const statusStyles: Record<AdminBookingApiItem['status'], { bg: string; text: string }> = {
  confirmed: { bg: '#DCFCE7', text: '#166534' },
  pending: { bg: '#FEF3C7', text: '#92400E' },
  cancelled: { bg: '#FEE2E2', text: '#991B1B' },
};

const emptyStats: AdminStatsApiItem = {
  total_users: 0,
  total_bookings: 0,
  pending_bookings: 0,
  confirmed_bookings: 0,
  total_guides: 0,
  total_agencies: 0,
  total_experiences: 0,
  gross_revenue: 0,
};

export default function AdminDashboard() {
  const router = useRouter();
  const { token, user } = useAppSelector((state) => state.auth);
  const language = useAppSelector((state) => state.preferences.language);
  const { code, t, isRtl } = useTranslation(language);
  const [loginVisible, setLoginVisible] = useState(false);
  const [stats, setStats] = useState<AdminStatsApiItem>(emptyStats);
  const [bookings, setBookings] = useState<AdminBookingApiItem[]>([]);
  const [users, setUsers] = useState<AdminUserApiItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const isLoggedIn = !!token;
  const isAdmin = user.role === 'ADMIN';
  const shouldShowLogin = loginVisible && !isLoggedIn;

  const loadDashboard = useCallback(async () => {
    if (!token || !isAdmin) {
      return;
    }

    setLoading(true);
    setErrorMessage(null);

    try {
      const [nextStats, nextBookings, nextUsers] = await Promise.all([
        adminApi.stats(token),
        adminApi.bookings(token, 5, code),
        adminApi.users(token, 5),
      ]);

      setStats(nextStats);
      setBookings(nextBookings);
      setUsers(nextUsers);
    } catch (error) {
      logError(error, { area: 'AdminDashboard', action: 'loadDashboard' });
      const message = simpleErrorMessage(USER_ERROR_MESSAGES.adminLoad, error);
      setErrorMessage(message);
      showToast(message, 'error', true);
    } finally {
      setLoading(false);
    }
  }, [code, isAdmin, token]);

  useFocusEffect(
    useCallback(() => {
      if (!isLoggedIn) {
        setLoginVisible(true);
      } else {
        setLoginVisible(false);
      }

      return () => setLoginVisible(false);
    }, [isLoggedIn]),
  );

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const statCards = [
    { label: t('users'), value: stats.total_users, icon: <Feather name="users" size={20} color="#0F3D5E" /> },
    { label: t('bookings'), value: stats.total_bookings, icon: <MaterialIcons name="event-note" size={21} color="#0F3D5E" /> },
    { label: t('pending'), value: stats.pending_bookings, icon: <MaterialIcons name="pending-actions" size={21} color="#B45309" /> },
    { label: t('revenue'), value: `${Math.round(stats.gross_revenue)} MAD`, icon: <Feather name="trending-up" size={20} color="#15803D" /> },
    { label: t('guides'), value: stats.total_guides, icon: <MaterialCommunityIcons name="compass-outline" size={21} color="#0F3D5E" /> },
    { label: t('experiences'), value: stats.total_experiences, icon: <MaterialIcons name="hotel" size={21} color="#0F3D5E" /> },
  ];

  const quickActions = [
    { label: t('experiences'), detail: 'Review stays and featured offers', route: '/AllFeatured' },
    { label: t('guides'), detail: 'Check guide catalog', route: '/Guides' },
    { label: 'Agencies', detail: 'Review agency partners', route: '/Agencies' },
  ];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={loading} onRefresh={loadDashboard} />}
    >
      <Animated.View entering={FadeInUp.duration(500)} style={[styles.heroCard, { direction: isRtl ? 'rtl' : 'ltr' }]}> 
        <Text style={styles.kicker}>{t('adminControlCenter')}</Text>
        <Text style={styles.title}>{t('explorerDashboard')}</Text>
        <Text style={styles.subtitle}>{t('dashboardSubtitle')}</Text>
      </Animated.View>

      {!!errorMessage && (
        <View style={styles.errorCard}>
          <Text style={styles.errorText}>{errorMessage}</Text>
        </View>
      )}

      {!isLoggedIn ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyTitle}>{t('adminLoginRequired')}</Text>
          <Text style={styles.emptyText}>{t('adminLoginText')}</Text>
          <Pressable style={styles.primaryButton} onPress={() => setLoginVisible(true)}>
            <Text style={styles.primaryButtonText}>{t('login')}</Text>
          </Pressable>
        </View>
      ) : !isAdmin ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyTitle}>{t('accessDenied')}</Text>
          <Text style={styles.emptyText}>{t('accessDeniedText')}</Text>
          <Pressable style={styles.primaryButton} onPress={() => router.replace('/' as any)}>
            <Text style={styles.primaryButtonText}>{t('backHome')}</Text>
          </Pressable>
        </View>
      ) : (
        <>
          <View style={styles.statsGrid}>
            {statCards.map((card, index) => (
              <Animated.View key={card.label} entering={FadeInUp.duration(420).delay(60 * index)} style={styles.statCard}>
                <View style={styles.statIcon}>{card.icon}</View>
                <Text style={styles.statValue}>{card.value}</Text>
                <Text style={styles.statLabel}>{card.label}</Text>
              </Animated.View>
            ))}
          </View>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{t('quickManagement')}</Text>
          </View>

          <View style={styles.actionList}>
            {quickActions.map((action) => (
              <Pressable key={action.label} style={styles.actionCard} onPress={() => router.push(action.route as any)}>
                <View>
                  <Text style={styles.actionTitle}>{action.label}</Text>
                  <Text style={styles.actionDetail}>{action.detail}</Text>
                </View>
                <MaterialIcons name="chevron-right" size={22} color="#94A3B8" />
              </Pressable>
            ))}
          </View>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{t('recentBookings')}</Text>
          </View>

          <View style={styles.listCard}>
            {bookings.length === 0 ? (
              <Text style={styles.mutedText}>{t('noBookings')}</Text>
            ) : (
              bookings.map((booking) => {
                const bookingTitle = booking.type === 'experience' ? booking.experience?.title : booking.guide?.name;

                return (
                  <View key={booking.id} style={styles.bookingRow}>
                    <View style={styles.rowMain}>
                      <Text style={styles.rowTitle}>{bookingTitle ?? 'Booking'}</Text>
                      <Text style={styles.rowSubtitle}>{booking.user.name} · {booking.guests} {t('guests')}</Text>
                    </View>
                    <View style={[styles.badge, { backgroundColor: statusStyles[booking.status].bg }]}>
                      <Text style={[styles.badgeText, { color: statusStyles[booking.status].text }]}>{booking.status}</Text>
                    </View>
                  </View>
                );
              })
            )}
          </View>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{t('recentUsers')}</Text>
          </View>

          <View style={styles.listCard}>
            {users.length === 0 ? (
              <Text style={styles.mutedText}>{t('noUsers')}</Text>
            ) : (
              users.map((adminUser) => (
                <View key={adminUser.id} style={styles.userRow}>
                  <View style={styles.avatarCircle}>
                    <Text style={styles.avatarText}>{adminUser.firstname[0]}{adminUser.lastname[0]}</Text>
                  </View>
                  <View style={styles.rowMain}>
                    <Text style={styles.rowTitle}>{adminUser.firstname} {adminUser.lastname}</Text>
                    <Text style={styles.rowSubtitle}>{adminUser.email}</Text>
                  </View>
                  <Text style={styles.roleText}>{adminUser.role}</Text>
                </View>
              ))
            )}
          </View>
        </>
      )}

      <Login loginVisible={shouldShowLogin} setLoginVisible={setLoginVisible} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F5EF',
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 110,
  },
  heroCard: {
    backgroundColor: '#0F3D5E',
    borderRadius: 28,
    padding: 22,
  },
  kicker: {
    color: '#FDBA74',
    fontFamily: 'PoppinsMed',
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  title: {
    marginTop: 8,
    color: '#FFFFFF',
    fontFamily: 'PoppinsBold',
    fontSize: 28,
  },
  subtitle: {
    marginTop: 8,
    color: '#DBEAFE',
    fontFamily: 'Inter',
    fontSize: 14,
    lineHeight: 20,
  },
  errorCard: {
    marginTop: 14,
    borderRadius: 14,
    padding: 12,
    backgroundColor: '#FEF2F2',
    borderColor: '#FECACA',
    borderWidth: 1,
  },
  errorText: {
    color: '#B91C1C',
    fontFamily: 'Inter',
  },
  statsGrid: {
    marginTop: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    width: '48%',
    minHeight: 122,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 15,
    borderWidth: 1,
    borderColor: '#E7E5E4',
  },
  statIcon: {
    width: 38,
    height: 38,
    borderRadius: 14,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statValue: {
    marginTop: 12,
    color: '#111827',
    fontFamily: 'PoppinsBold',
    fontSize: 22,
  },
  statLabel: {
    color: '#6B7280',
    fontFamily: 'Inter',
    fontSize: 13,
  },
  sectionHeader: {
    marginTop: 22,
    marginBottom: 10,
  },
  sectionTitle: {
    color: '#111827',
    fontFamily: 'PoppinsBold',
    fontSize: 18,
  },
  actionList: {
    gap: 10,
  },
  actionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E7E5E4',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  actionTitle: {
    color: '#111827',
    fontFamily: 'PoppinsMed',
    fontSize: 15,
  },
  actionDetail: {
    marginTop: 3,
    color: '#6B7280',
    fontFamily: 'Inter',
    fontSize: 12,
  },
  listCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E7E5E4',
    overflow: 'hidden',
  },
  bookingRow: {
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  userRow: {
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  rowMain: {
    flex: 1,
  },
  rowTitle: {
    color: '#111827',
    fontFamily: 'PoppinsMed',
    fontSize: 14,
  },
  rowSubtitle: {
    marginTop: 2,
    color: '#6B7280',
    fontFamily: 'Inter',
    fontSize: 12,
  },
  badge: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  badgeText: {
    fontFamily: 'PoppinsMed',
    fontSize: 11,
    textTransform: 'capitalize',
  },
  avatarCircle: {
    width: 38,
    height: 38,
    borderRadius: 999,
    backgroundColor: '#E0F2FE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#0F3D5E',
    fontFamily: 'PoppinsBold',
    fontSize: 13,
    textTransform: 'uppercase',
  },
  roleText: {
    color: '#0F3D5E',
    fontFamily: 'PoppinsMed',
    fontSize: 11,
  },
  mutedText: {
    padding: 16,
    color: '#6B7280',
    fontFamily: 'Inter',
  },
  emptyCard: {
    marginTop: 18,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 22,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E7E5E4',
  },
  emptyTitle: {
    color: '#111827',
    fontFamily: 'PoppinsBold',
    fontSize: 18,
  },
  emptyText: {
    marginTop: 6,
    color: '#6B7280',
    fontFamily: 'Inter',
    fontSize: 14,
    textAlign: 'center',
  },
  primaryButton: {
    marginTop: 16,
    backgroundColor: '#0F3D5E',
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingVertical: 11,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontFamily: 'PoppinsMed',
    fontSize: 14,
  },
});
