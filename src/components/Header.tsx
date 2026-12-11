import { Feather, MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Animated as RNAnimated, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import Login from '../modals/Login';
import { useTranslation } from '../i18n';
import { useAppDispatch, useAppSelector } from '../store';
import { AppLanguage, setLanguage } from '../store/slices/preferencesSlice';

type LanguageOption = {
  name: AppLanguage;
  flag: string;
  nativeName: string;
  accent: string;
};

const Header = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [loginVisible, setLoginVisible] = useState(false);
  const [languageModalVisible, setLanguageModalVisible] = useState(false);
  const currentLanguage = useAppSelector((state) => state.preferences.language);
  const isAdmin = useAppSelector((state) => state.auth.user.role === 'ADMIN');
  const { t, isRtl } = useTranslation(currentLanguage);
  const languageSheetAnim = useRef(new RNAnimated.Value(420)).current;

  const languages: LanguageOption[] = [
    { name: 'English', flag: '🇬🇧', nativeName: 'English', accent: '#0F3D5E' },
    { name: 'Français', flag: '🇫🇷', nativeName: 'French', accent: '#2563EB' },
    { name: 'Español', flag: '🇪🇸', nativeName: 'Spanish', accent: '#EA580C' },
    { name: 'العربية', flag: '🇸🇦', nativeName: 'Arabic', accent: '#16A34A' },
  ];

  useEffect(() => {
    if (languageModalVisible) {
      RNAnimated.spring(languageSheetAnim, {
        toValue: 0,
        useNativeDriver: true,
        tension: 65,
        friction: 11,
      }).start();
      return;
    }

    RNAnimated.timing(languageSheetAnim, {
      toValue: 420,
      duration: 220,
      useNativeDriver: true,
    }).start();
  }, [languageModalVisible, languageSheetAnim]);

  const handleLanguageSelect = (language: AppLanguage) => {
    dispatch(setLanguage(language));
    setLanguageModalVisible(false);
  };

  return (
    <>
      <View className="mt-3 px-4 mb-3">
        <View className="flex-row items-center justify-between rounded-3xl bg-sand-50/95 border border-sand-200 px-5 py-4 shadow-lg">
          <View className="flex-row items-center">
            <View className="w-11 h-11 rounded-full bg-accent-100 items-center justify-center mr-3 shadow-md">
              <MaterialIcons name="flight-takeoff" size={22} color="#D97706" />
            </View>
          </View>

          <View className="flex-row gap-3">
            {isAdmin ? (
              <Pressable onPress={() => router.push('/AdminDashboard' as any)}>
                <View className="w-11 h-11 rounded-full bg-brand-900 border border-brand-900 shadow-sm items-center justify-center">
                  <MaterialIcons name="admin-panel-settings" size={21} color="#FFFFFF" />
                </View>
              </Pressable>
            ) : null}

            <Pressable onPress={() => router.push('/Notifications' as any)}>
              <View className="w-11 h-11 rounded-full bg-sand-50 border border-sand-200 shadow-sm items-center justify-center relative">
                <Feather name="bell" size={20} color="#64748B" />
                <View className="w-2.5 h-2.5 rounded-full bg-accent-500 absolute top-2 right-2" />
              </View>
            </Pressable>

            <Pressable onPress={() => setLanguageModalVisible(true)}>
              <View className="w-11 h-11 rounded-full bg-sand-50 border border-sand-200 shadow-sm items-center justify-center">
                <MaterialIcons name="language" size={20} color="#64748B" />
              </View>
            </Pressable>

            <Pressable onPress={() => setLoginVisible(true)}>
              <View className="w-11 h-11 rounded-full bg-sand-50 border border-sand-200 shadow-sm items-center justify-center relative">
                <Feather name="user" size={20} color="#64748B" />
                <View className="w-3.5 h-3.5 rounded-full bg-orange-400 border-2 border-white absolute -top-0.5 -right-0.5" />
              </View>
            </Pressable>
          </View>
        </View>
      </View>

      <Login loginVisible={loginVisible} setLoginVisible={setLoginVisible} />

      <Modal
        visible={languageModalVisible}
        animationType="fade"
        transparent
        onRequestClose={() => setLanguageModalVisible(false)}
      >
        <View style={styles.overlay}>
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setLanguageModalVisible(false)} />
          <RNAnimated.View style={[styles.sheet, { direction: isRtl ? 'rtl' : 'ltr', transform: [{ translateY: languageSheetAnim }] }]}> 
            <View style={styles.handle} />

            <View style={styles.headerRow}>
              <View>
                <Text style={styles.title}>{t('chooseLanguage')}</Text>
                <Text style={styles.subtitle}>{t('languageSubtitle')}</Text>
              </View>
              <View style={styles.currentBadge}>
                <Text style={styles.currentBadgeText}>{currentLanguage}</Text>
              </View>
            </View>

            <View style={styles.languageList}>
              {languages.map((language) => {
                const selected = currentLanguage === language.name;

                return (
                  <Pressable
                    key={language.name}
                    onPress={() => handleLanguageSelect(language.name)}
                    style={[styles.languageCard, selected && styles.languageCardActive]}
                  >
                    <View style={styles.languageLeft}>
                      <Text style={styles.flag}>{language.flag}</Text>
                      <View>
                        <Text style={[styles.languageName, selected && { color: language.accent }]}>{language.name}</Text>
                        <Text style={styles.languageNative}>{language.nativeName}</Text>
                      </View>
                    </View>

                    {selected ? (
                      <View style={[styles.checkWrap, { backgroundColor: language.accent }]}>
                        <MaterialIcons name="check" size={16} color="#FFFFFF" />
                      </View>
                    ) : (
                      <MaterialIcons name="chevron-right" size={18} color="#94A3B8" />
                    )}
                  </Pressable>
                );
              })}
            </View>

            <Pressable onPress={() => setLanguageModalVisible(false)} style={styles.cancelButton}>
              <Text style={styles.cancelText}>{t('close')}</Text>
            </Pressable>
          </RNAnimated.View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.35)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#FCFBF8',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 28,
  },
  handle: {
    alignSelf: 'center',
    width: 44,
    height: 5,
    borderRadius: 999,
    backgroundColor: '#D6D3D1',
  },
  headerRow: {
    marginTop: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  title: {
    fontFamily: 'PoppinsBold',
    fontSize: 21,
    color: '#111827',
  },
  subtitle: {
    marginTop: 4,
    fontFamily: 'Inter',
    fontSize: 13,
    lineHeight: 19,
    color: '#6B7280',
    maxWidth: 250,
  },
  currentBadge: {
    backgroundColor: '#EFF6FF',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderWidth: 1,
    borderColor: '#DBEAFE',
  },
  currentBadgeText: {
    fontFamily: 'PoppinsMed',
    fontSize: 12,
    color: '#0F3D5E',
  },
  languageList: {
    marginTop: 20,
    gap: 10,
  },
  languageCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  languageCardActive: {
    borderColor: '#FBC78E',
    backgroundColor: '#FFF7ED',
  },
  languageLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flag: {
    fontSize: 26,
    marginRight: 12,
  },
  languageName: {
    fontFamily: 'PoppinsMed',
    fontSize: 15,
    color: '#111827',
  },
  languageNative: {
    marginTop: 2,
    fontFamily: 'Inter',
    fontSize: 12,
    color: '#6B7280',
  },
  checkWrap: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButton: {
    marginTop: 18,
    backgroundColor: '#F1EFE8',
    borderRadius: 14,
    paddingVertical: 13,
    alignItems: 'center',
  },
  cancelText: {
    fontFamily: 'PoppinsMed',
    fontSize: 15,
    color: '#4B5563',
  },
});

export default Header;
