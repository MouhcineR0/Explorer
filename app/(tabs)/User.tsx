import { Feather, Ionicons, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import Constants from 'expo-constants';
import * as Linking from 'expo-linking';
import { useRouter } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Alert,
  Animated as RNAnimated,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import Login from '../modals/Login';
import { useAppDispatch, useAppSelector } from '../store';
import {
  changePassword,
  clearError,
  logoutAllSessions,
  logoutUser,
  updateProfile,
} from '../store/slices/authSlice';

type SheetMode = 'profile' | 'password' | null;

export default function User() {
  const [loginVisible, setLoginVisible] = useState(false);
  const [sheetMode, setSheetMode] = useState<SheetMode>(null);
  const [aboutVisible, setAboutVisible] = useState(false);
  const [profileForm, setProfileForm] = useState({ firstname: '', lastname: '', phone: '', avatarUrl: '' });
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const sheetSlideAnim = useRef(new RNAnimated.Value(500)).current;
  const dispatch = useAppDispatch();
  const { user, token, loading, error, errorMessage } = useAppSelector((state) => state.auth);
  const bookingsCount = useAppSelector((state) => state.bookings.items.length);
  const wishlistCount = useAppSelector((state) => state.wishlist.items.length);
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
    }, [isLoggedIn]),
  );

  useEffect(() => {
    if (sheetMode !== 'profile') {
      return;
    }

    setProfileForm({
      firstname: user.firstname ?? '',
      lastname: user.lastname ?? '',
      phone: user.phone ?? '',
      avatarUrl: user.avatarUrl ?? '',
    });
  }, [sheetMode, user.avatarUrl, user.firstname, user.lastname, user.phone]);

  useEffect(() => {
    if (error && errorMessage) {
      Alert.alert('Account Error', errorMessage);
      dispatch(clearError());
    }
  }, [dispatch, error, errorMessage]);

  useEffect(() => {
    if (sheetMode) {
      RNAnimated.spring(sheetSlideAnim, {
        toValue: 0,
        useNativeDriver: true,
        tension: 65,
        friction: 11,
      }).start();
      return;
    }

    RNAnimated.timing(sheetSlideAnim, {
      toValue: 500,
      duration: 220,
      useNativeDriver: true,
    }).start();
  }, [sheetMode, sheetSlideAnim]);

  const initials =
    isLoggedIn && user.firstname && user.lastname
      ? `${user.firstname[0]}${user.lastname[0]}`.toUpperCase()
      : '?';

  const fullName = isLoggedIn && user.firstname ? `${user.firstname} ${user.lastname ?? ''}`.trim() : 'Explorer User';

  const memberSince = useMemo(() => {
    return isLoggedIn ? 'Explorer Member' : 'Guest';
  }, [isLoggedIn]);

  const appVersion = Constants.expoConfig?.version ?? '1.0.0';

  const closeSheet = () => {
    setSheetMode(null);
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  const handleProfileSave = async () => {
    if (!profileForm.firstname.trim() || !profileForm.lastname.trim()) {
      Alert.alert('Missing details', 'First name and last name are required.');
      return;
    }

    const result = await dispatch(
      updateProfile({
        firstname: profileForm.firstname.trim(),
        lastname: profileForm.lastname.trim(),
        phone: profileForm.phone.trim() || undefined,
        avatarUrl: profileForm.avatarUrl.trim() || undefined,
      }),
    );

    if (updateProfile.fulfilled.match(result)) {
      closeSheet();
      Alert.alert('Profile updated', 'Your account details were saved successfully.');
    }
  };

  const handlePasswordChange = async () => {
    if (!passwordForm.currentPassword || !passwordForm.newPassword || !passwordForm.confirmPassword) {
      Alert.alert('Missing details', 'Please fill in all password fields.');
      return;
    }

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      Alert.alert('Password mismatch', 'Your new password and confirmation do not match.');
      return;
    }

    const result = await dispatch(
      changePassword({
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      }),
    );

    if (changePassword.fulfilled.match(result)) {
      closeSheet();
      Alert.alert('Password updated', 'Your password was changed. Please log in again.');
    }
  };

  const handleLogout = () => {
    Alert.alert('Log out', 'Are you sure you want to log out of this device?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log out',
        style: 'destructive',
        onPress: () => dispatch(logoutUser()),
      },
    ]);
  };

  const handleLogoutAllDevices = () => {
    Alert.alert('Log out all devices', 'This will end every active session, including this one.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log out all',
        style: 'destructive',
        onPress: async () => {
          const result = await dispatch(logoutAllSessions());
          if (logoutAllSessions.fulfilled.match(result)) {
            Alert.alert('All sessions ended', 'You have been logged out from all devices.');
          }
        },
      },
    ]);
  };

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
      onPress: () => setSheetMode('profile'),
    },
    {
      icon: <MaterialCommunityIcons name="shield-lock-outline" size={22} color="#0F3D5E" />,
      label: 'Change Password',
      onPress: () => setSheetMode('password'),
    },
    {
      icon: <MaterialIcons name="devices" size={22} color="#0F3D5E" />,
      label: 'Log Out All Devices',
      onPress: handleLogoutAllDevices,
    },
  ];

  return (
    <>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeInDown.duration(600)} style={styles.heroSection}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>

          {isLoggedIn ? (
            <>
              <Text style={styles.fullName}>{fullName}</Text>
              <Text style={styles.email}>{user.email ?? ''}</Text>
              {user.phone ? <Text style={styles.phone}>{user.phone}</Text> : null}
              <View style={styles.memberBadge}>
                <MaterialIcons name="verified" size={14} color="#F97316" />
                <Text style={styles.memberText}>{memberSince}</Text>
              </View>
            </>
          ) : (
            <>
              <Text style={styles.fullName}>Welcome, Traveler!</Text>
              <Text style={styles.email}>Sign in to access your profile</Text>
            </>
          )}
        </Animated.View>

        {isLoggedIn && (
          <Animated.View entering={FadeInUp.duration(600).delay(150)} style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{bookingsCount}</Text>
              <Text style={styles.statLabel}>Bookings</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{wishlistCount}</Text>
              <Text style={styles.statLabel}>Saved</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>1</Text>
              <Text style={styles.statLabel}>Sessions</Text>
            </View>
          </Animated.View>
        )}

        {!isLoggedIn && (
          <Animated.View entering={FadeInUp.duration(600).delay(150)} style={styles.loginWrap}>
            <Pressable style={styles.loginButton} onPress={() => setLoginVisible(true)}>
              <Text style={styles.loginButtonText}>Log in / Sign up</Text>
            </Pressable>
          </Animated.View>
        )}

        {isLoggedIn && (
          <Animated.View entering={FadeInUp.duration(600).delay(250)} style={styles.menuSection}>
            <Text style={styles.menuSectionTitle}>Account</Text>
            {menuItems.map((item, index) => (
              <Pressable
                key={item.label}
                onPress={item.onPress}
                style={[styles.menuRow, index !== menuItems.length - 1 && styles.menuRowBorder]}
              >
                <View style={styles.menuIcon}>{item.icon}</View>
                <Text style={styles.menuLabel}>{item.label}</Text>
                <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
              </Pressable>
            ))}
          </Animated.View>
        )}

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
          <Pressable style={styles.menuRow} onPress={() => setAboutVisible(true)}>
            <View style={styles.menuIcon}>
              <Ionicons name="information-circle-outline" size={22} color="#0F3D5E" />
            </View>
            <Text style={styles.menuLabel}>About Explorer</Text>
            <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
          </Pressable>
        </Animated.View>

        {isLoggedIn && (
          <Animated.View entering={FadeInUp.duration(600).delay(450)} style={styles.logoutWrap}>
            <Pressable style={styles.logoutButton} onPress={handleLogout}>
              <Feather name="log-out" size={18} color="#EF4444" />
              <Text style={styles.logoutText}>Log out this device</Text>
            </Pressable>
          </Animated.View>
        )}

        {!isLoggedIn && <View style={{ height: 80 }} />}

        <Login loginVisible={shouldShowLogin} setLoginVisible={setLoginVisible} />
      </ScrollView>

      <Modal visible={sheetMode !== null} animationType="fade" transparent onRequestClose={closeSheet}>
        <View style={styles.sheetOverlay}>
          <Pressable style={StyleSheet.absoluteFill} onPress={closeSheet} />
          <RNAnimated.View style={[styles.sheetCard, { transform: [{ translateY: sheetSlideAnim }] }]}> 
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>{sheetMode === 'profile' ? 'Edit Profile' : 'Change Password'}</Text>
              <Pressable onPress={closeSheet}>
                <Text style={styles.sheetClose}>Close</Text>
              </Pressable>
            </View>

            {sheetMode === 'profile' ? (
              <>
                <Text style={styles.fieldLabel}>First Name</Text>
                <TextInput
                  value={profileForm.firstname}
                  onChangeText={(firstname) => setProfileForm((current) => ({ ...current, firstname }))}
                  style={styles.input}
                  placeholder="First name"
                />
                <Text style={styles.fieldLabel}>Last Name</Text>
                <TextInput
                  value={profileForm.lastname}
                  onChangeText={(lastname) => setProfileForm((current) => ({ ...current, lastname }))}
                  style={styles.input}
                  placeholder="Last name"
                />
                <Text style={styles.fieldLabel}>Phone</Text>
                <TextInput
                  value={profileForm.phone}
                  onChangeText={(phone) => setProfileForm((current) => ({ ...current, phone }))}
                  style={styles.input}
                  placeholder="Phone number"
                  keyboardType="phone-pad"
                />
                <Text style={styles.fieldLabel}>Avatar URL</Text>
                <TextInput
                  value={profileForm.avatarUrl}
                  onChangeText={(avatarUrl) => setProfileForm((current) => ({ ...current, avatarUrl }))}
                  style={styles.input}
                  placeholder="https://..."
                  autoCapitalize="none"
                />
                <Pressable style={styles.primaryButton} onPress={handleProfileSave} disabled={loading}>
                  <Text style={styles.primaryButtonText}>{loading ? 'Saving...' : 'Save Changes'}</Text>
                </Pressable>
              </>
            ) : (
              <>
                <Text style={styles.fieldLabel}>Current Password</Text>
                <TextInput
                  value={passwordForm.currentPassword}
                  onChangeText={(currentPassword) => setPasswordForm((current) => ({ ...current, currentPassword }))}
                  style={styles.input}
                  placeholder="Current password"
                  secureTextEntry
                />
                <Text style={styles.fieldLabel}>New Password</Text>
                <TextInput
                  value={passwordForm.newPassword}
                  onChangeText={(newPassword) => setPasswordForm((current) => ({ ...current, newPassword }))}
                  style={styles.input}
                  placeholder="New password"
                  secureTextEntry
                />
                <Text style={styles.fieldLabel}>Confirm Password</Text>
                <TextInput
                  value={passwordForm.confirmPassword}
                  onChangeText={(confirmPassword) => setPasswordForm((current) => ({ ...current, confirmPassword }))}
                  style={styles.input}
                  placeholder="Confirm new password"
                  secureTextEntry
                />
                <Pressable style={styles.primaryButton} onPress={handlePasswordChange} disabled={loading}>
                  <Text style={styles.primaryButtonText}>{loading ? 'Updating...' : 'Update Password'}</Text>
                </Pressable>
              </>
            )}
          </RNAnimated.View>
        </View>
      </Modal>

      <Modal visible={aboutVisible} animationType="fade" transparent onRequestClose={() => setAboutVisible(false)}>
        <View style={styles.aboutOverlay}>
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setAboutVisible(false)} />
          <View style={styles.aboutCard}>
            <View style={styles.aboutLogo}>
              <MaterialCommunityIcons name="compass-outline" size={34} color="#fff" />
            </View>
            <Text style={styles.aboutTitle}>Explorer</Text>
            <Text style={styles.aboutSubtitle}>Discover Morocco with trusted guides, stays, and agencies.</Text>

            <View style={styles.versionBadge}>
              <Text style={styles.versionLabel}>App version</Text>
              <Text style={styles.versionValue}>v{appVersion}</Text>
            </View>

            <View style={styles.aboutInfoRow}>
              <View style={styles.aboutInfoIcon}>
                <Ionicons name="cloud-done-outline" size={19} color="#0F3D5E" />
              </View>
              <View style={styles.aboutInfoTextWrap}>
                <Text style={styles.aboutInfoTitle}>You are up to date</Text>
                <Text style={styles.aboutInfoText}>Updates will appear here when a new version is available.</Text>
              </View>
            </View>

            <Pressable
              style={styles.aboutAction}
              onPress={() => Linking.openURL('mailto:support@explorer.ma')}
            >
              <Ionicons name="mail-outline" size={18} color="#0F3D5E" />
              <Text style={styles.aboutActionText}>Contact support</Text>
            </Pressable>

            <Pressable style={styles.aboutCloseButton} onPress={() => setAboutVisible(false)}>
              <Text style={styles.aboutCloseText}>Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </>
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
    marginBottom: 6,
  },
  phone: {
    fontFamily: 'Inter',
    fontSize: 13,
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
  loginWrap: {
    paddingHorizontal: 20,
    marginTop: 8,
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
  logoutWrap: {
    paddingHorizontal: 20,
    marginTop: 8,
    marginBottom: 80,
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
  sheetOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(15, 23, 42, 0.35)',
  },
  sheetCard: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 28,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  sheetTitle: {
    fontFamily: 'PoppinsBold',
    fontSize: 18,
    color: '#111827',
  },
  sheetClose: {
    fontFamily: 'InterMed',
    color: '#6B7280',
  },
  fieldLabel: {
    fontFamily: 'InterMed',
    fontSize: 13,
    color: '#4B5563',
    marginBottom: 6,
    marginTop: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontFamily: 'Inter',
    color: '#111827',
  },
  primaryButton: {
    marginTop: 18,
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
  aboutOverlay: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 22,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
  },
  aboutCard: {
    backgroundColor: '#fff',
    borderRadius: 26,
    paddingHorizontal: 22,
    paddingTop: 28,
    paddingBottom: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.18,
    shadowRadius: 20,
    elevation: 8,
  },
  aboutLogo: {
    width: 70,
    height: 70,
    borderRadius: 22,
    backgroundColor: '#0F3D5E',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    shadowColor: '#0F3D5E',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.24,
    shadowRadius: 10,
    elevation: 6,
  },
  aboutTitle: {
    fontFamily: 'PoppinsBold',
    fontSize: 24,
    color: '#111827',
  },
  aboutSubtitle: {
    fontFamily: 'Inter',
    fontSize: 14,
    lineHeight: 21,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 18,
  },
  versionBadge: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFF7ED',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 13,
    marginBottom: 14,
  },
  versionLabel: {
    fontFamily: 'InterMed',
    fontSize: 13,
    color: '#9A3412',
  },
  versionValue: {
    fontFamily: 'PoppinsBold',
    fontSize: 15,
    color: '#F97316',
  },
  aboutInfoRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 18,
    padding: 14,
    marginBottom: 12,
  },
  aboutInfoIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#E0F2FE',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  aboutInfoTextWrap: {
    flex: 1,
  },
  aboutInfoTitle: {
    fontFamily: 'PoppinsMed',
    fontSize: 14,
    color: '#111827',
  },
  aboutInfoText: {
    fontFamily: 'Inter',
    fontSize: 12,
    lineHeight: 17,
    color: '#6B7280',
    marginTop: 2,
  },
  aboutAction: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#BAE6FD',
    backgroundColor: '#F0F9FF',
    borderRadius: 16,
    paddingVertical: 13,
    marginTop: 2,
  },
  aboutActionText: {
    fontFamily: 'PoppinsMed',
    fontSize: 14,
    color: '#0F3D5E',
  },
  aboutCloseButton: {
    width: '100%',
    backgroundColor: '#0F3D5E',
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 12,
  },
  aboutCloseText: {
    fontFamily: 'PoppinsMed',
    fontSize: 15,
    color: '#fff',
  },
});
