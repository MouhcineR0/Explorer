// Profile page — shows logged-in user info or a login prompt
import { Feather, Ionicons, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import Login from '../modals/Login';
import { useAppDispatch, useAppSelector } from '../store';
import { logoutUser } from '../store/slices/authSlice';

export default function User() {
  const [loginVisible, setLoginVisible] = useState(false);
  const dispatch = useAppDispatch();
  const { user, token } = useAppSelector((state) => state.auth);
  const router = useRouter();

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

  const handleLogout = () => {
    Alert.alert('Log out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log out',
        style: 'destructive',
        onPress: () => dispatch(logoutUser()),
      },
    ]);
  };

  // Menu items shown when logged in
  const menuItems = [
    {
      icon: <MaterialIcons name="airplane-ticket" size={22} color="#0F3D5E" />,
      label: 'My Bookings',
      onPress: () => router.push('/(tabs)/Orders' as any),
    },
    {
      icon: <Ionicons name="heart-outline" size={22} color="#0F3D5E" />,
      label: 'Saved Experiences',
      onPress: () => router.push('/Love'),
    },
    {
      icon: <Feather name="edit-2" size={20} color="#0F3D5E" />,
      label: 'Edit Profile',
      onPress: () => Alert.alert('Coming soon', 'Edit profile will be available soon.'),
    },
    {
      icon: <MaterialIcons name="language" size={22} color="#0F3D5E" />,
      label: 'Language & Region',
      onPress: () => Alert.alert('Coming soon', 'Language settings coming soon.'),
    },
    {
      icon: <MaterialCommunityIcons name="shield-lock-outline" size={22} color="#0F3D5E" />,
      label: 'Privacy & Security',
      onPress: () => Alert.alert('Coming soon', 'Privacy settings coming soon.'),
    },
  ];

  // Initials avatar derived from user name
  const initials =
    isLoggedIn && user?.firstname && user?.lastname
      ? `${user.firstname[0]}${user.lastname[0]}`.toUpperCase()
      : '?';

  const fullName =
    isLoggedIn && user?.firstname
      ? `${user.firstname} ${user.lastname ?? ''}`.trim()
      : 'Explorer User';

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      {/* Hero / Avatar section */}
      <Animated.View entering={FadeInDown.duration(600)} style={styles.heroSection}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>

        {isLoggedIn ? (
          <>
            <Text style={styles.fullName}>{fullName}</Text>
            <Text style={styles.email}>{user?.email ?? ''}</Text>
            <View style={styles.memberBadge}>
              <MaterialIcons name="verified" size={14} color="#F97316" />
              <Text style={styles.memberText}>Explorer Member</Text>
            </View>
          </>
        ) : (
          <>
            <Text style={styles.fullName}>Welcome, Traveler!</Text>
            <Text style={styles.email}>Sign in to access your profile</Text>
          </>
        )}
      </Animated.View>

      {/* Stats row — only when logged in */}
      {isLoggedIn && (
        <Animated.View entering={FadeInUp.duration(600).delay(150)} style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Bookings</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Saved</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Reviews</Text>
          </View>
        </Animated.View>
      )}

      {/* Login CTA — only when NOT logged in */}
      {!isLoggedIn && (
        <Animated.View entering={FadeInUp.duration(600).delay(150)} style={{ paddingHorizontal: 20, marginTop: 8 }}>
          <Pressable style={styles.loginButton} onPress={() => setLoginVisible(true)}>
            <Text style={styles.loginButtonText}>Log in / Sign up</Text>
          </Pressable>
        </Animated.View>
      )}

      {/* Menu list — only when logged in */}
      {isLoggedIn && (
        <Animated.View entering={FadeInUp.duration(600).delay(250)} style={styles.menuSection}>
          <Text style={styles.menuSectionTitle}>Account</Text>
          {menuItems.map((item, index) => (
            <Pressable
              key={item.label}
              onPress={item.onPress}
              style={[
                styles.menuRow,
                index !== menuItems.length - 1 && styles.menuRowBorder,
              ]}
            >
              <View style={styles.menuIcon}>{item.icon}</View>
              <Text style={styles.menuLabel}>{item.label}</Text>
              <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
            </Pressable>
          ))}
        </Animated.View>
      )}

      {/* Support section — always visible */}
      <Animated.View entering={FadeInUp.duration(600).delay(350)} style={styles.menuSection}>
        <Text style={styles.menuSectionTitle}>Support</Text>
        <Pressable
          style={[styles.menuRow, styles.menuRowBorder]}
          onPress={() => Alert.alert('Help', 'Contact support at support@explorer.ma')}
        >
          <View style={styles.menuIcon}>
            <Ionicons name="help-circle-outline" size={22} color="#0F3D5E" />
          </View>
          <Text style={styles.menuLabel}>Help Center</Text>
          <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
        </Pressable>
        <Pressable
          style={styles.menuRow}
          onPress={() => Alert.alert('About', 'Explorer v1.0.0 — Discover Morocco')}
        >
          <View style={styles.menuIcon}>
            <Ionicons name="information-circle-outline" size={22} color="#0F3D5E" />
          </View>
          <Text style={styles.menuLabel}>About Explorer</Text>
          <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
        </Pressable>
      </Animated.View>

      {/* Logout button — only when logged in */}
      {isLoggedIn && (
        <Animated.View entering={FadeInUp.duration(600).delay(450)} style={{ paddingHorizontal: 20, marginTop: 8, marginBottom: 80 }}>
          <Pressable style={styles.logoutButton} onPress={handleLogout}>
            <Feather name="log-out" size={18} color="#EF4444" />
            <Text style={styles.logoutText}>Log out</Text>
          </Pressable>
        </Animated.View>
      )}

      {!isLoggedIn && <View style={{ height: 80 }} />}

      {/* Login modal */}
      <Login loginVisible={shouldShowLogin} setLoginVisible={setLoginVisible} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  heroSection: {
    alignItems: 'center',
    paddingVertical: 32,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  avatarCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: '#0F3D5E',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    shadowColor: '#0F3D5E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6,
  },
  avatarText: {
    fontSize: 30,
    color: '#fff',
    fontFamily: 'PoppinsBold',
  },
  fullName: {
    fontFamily: 'PoppinsBold',
    fontSize: 22,
    color: '#111827',
    marginBottom: 4,
  },
  email: {
    fontFamily: 'Inter',
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 10,
  },
  memberBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF7ED',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    gap: 4,
  },
  memberText: {
    fontFamily: 'PoppinsMed',
    fontSize: 12,
    color: '#F97316',
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginTop: 12,
    marginHorizontal: 20,
    borderRadius: 16,
    paddingVertical: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontFamily: 'PoppinsBold',
    fontSize: 20,
    color: '#0F3D5E',
  },
  statLabel: {
    fontFamily: 'Inter',
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 4,
  },
  loginButton: {
    backgroundColor: '#0F3D5E',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  loginButtonText: {
    fontFamily: 'PoppinsMed',
    fontSize: 15,
    color: '#fff',
  },
  menuSection: {
    backgroundColor: '#fff',
    marginTop: 12,
    marginHorizontal: 20,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  menuSectionTitle: {
    fontFamily: 'PoppinsMed',
    fontSize: 12,
    color: '#9CA3AF',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: 10,
    marginBottom: 4,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  menuRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  menuLabel: {
    flex: 1,
    fontFamily: 'InterMed',
    fontSize: 15,
    color: '#111827',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#FEE2E2',
    backgroundColor: '#FFF5F5',
    borderRadius: 14,
    paddingVertical: 14,
  },
  logoutText: {
    fontFamily: 'PoppinsMed',
    fontSize: 15,
    color: '#EF4444',
  },
});
