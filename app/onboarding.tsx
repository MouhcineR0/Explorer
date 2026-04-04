import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
    FlatList,
    NativeScrollEvent,
    NativeSyntheticEvent,
    Pressable,
    StyleSheet,
    Text,
    useWindowDimensions,
    View,
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

const ONBOARDING_KEY = 'explorer_has_seen_onboarding';

type OnboardingSlide = {
  id: number;
  eyebrow: string;
  title: string;
  description: string;
  colors: [string, string, ...string[]];
};

const slides: OnboardingSlide[] = [
  {
    id: 1,
    eyebrow: 'DISCOVER',
    title: 'Travel Morocco with local insight',
    description: 'Find unique stays, trusted guides, and the essentials you need from one app.',
    colors: ['#0E7490', '#155E75', '#0F172A'],
  },
  {
    id: 2,
    eyebrow: 'PLAN',
    title: 'Book smarter in a few taps',
    description: 'Compare featured experiences, save your favorites, and confirm bookings fast.',
    colors: ['#B45309', '#C2410C', '#7C2D12'],
  },
  {
    id: 3,
    eyebrow: 'EXPLORE',
    title: 'Move around with confidence',
    description: 'Quickly access SIM agencies, route details, and your trip dashboard on the go.',
    colors: ['#166534', '#0F766E', '#134E4A'],
  },
];

export default function Onboarding() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const listRef = useRef<FlatList<OnboardingSlide>>(null);
  const [index, setIndex] = useState(0);

  const goToNext = async () => {
    if (index < slides.length - 1) {
      listRef.current?.scrollToIndex({ index: index + 1, animated: true });
      return;
    }

    await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
    router.replace('/');
  };

  const skipOnboarding = async () => {
    await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
    router.replace('/');
  };

  const onScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const current = Math.round(event.nativeEvent.contentOffset.x / width);
    setIndex(current);
  };

  return (
    <View style={styles.root}>
      <FlatList
        ref={listRef}
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => String(item.id)}
        onMomentumScrollEnd={onScrollEnd}
        renderItem={({ item }) => (
          <View style={[styles.page, { width }]}> 
            <LinearGradient colors={item.colors} style={styles.card}>
              <Animated.View entering={FadeInDown.duration(550)} style={styles.contentWrap}>
                <Text style={styles.eyebrow}>{item.eyebrow}</Text>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.description}>{item.description}</Text>
              </Animated.View>

              <View style={styles.shapeOne} />
              <View style={styles.shapeTwo} />
            </LinearGradient>
          </View>
        )}
      />

      <View style={styles.footer}>
        <View style={styles.dotsRow}>
          {slides.map((slide, dotIndex) => {
            const active = dotIndex === index;
            return <View key={slide.id} style={[styles.dot, active ? styles.dotActive : null]} />;
          })}
        </View>

        <View style={styles.actionsRow}>
          <Pressable onPress={skipOnboarding} style={styles.skipButton}>
            <Text style={styles.skipText}>Skip</Text>
          </Pressable>

          <Pressable onPress={goToNext} style={styles.nextButton}>
            <Text style={styles.nextText}>{index === slides.length - 1 ? 'Get Started' : 'Next'}</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#020617',
  },
  page: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 160,
  },
  card: {
    flex: 1,
    borderRadius: 28,
    padding: 24,
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
  contentWrap: {
    marginTop: 40,
    width: '82%',
  },
  eyebrow: {
    fontFamily: 'PoppinsMed',
    letterSpacing: 3,
    fontSize: 11,
    color: '#E2E8F0',
  },
  title: {
    marginTop: 18,
    fontFamily: 'PoppinsBold',
    fontSize: 34,
    lineHeight: 44,
    color: '#FFFFFF',
  },
  description: {
    marginTop: 14,
    fontFamily: 'Inter',
    color: '#E2E8F0',
    lineHeight: 22,
    fontSize: 15,
  },
  shapeOne: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.14)',
    right: -70,
    top: -70,
  },
  shapeTwo: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 28,
    transform: [{ rotate: '25deg' }],
    backgroundColor: 'rgba(255,255,255,0.1)',
    left: -40,
    bottom: 45,
  },
  footer: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 28,
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 20,
    padding: 16,
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 14,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 999,
    backgroundColor: '#CBD5E1',
  },
  dotActive: {
    width: 26,
    backgroundColor: '#0F3D5E',
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  skipButton: {
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  skipText: {
    fontFamily: 'PoppinsMed',
    color: '#64748B',
  },
  nextButton: {
    backgroundColor: '#0F3D5E',
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 18,
  },
  nextText: {
    fontFamily: 'PoppinsMed',
    color: '#FFFFFF',
    fontSize: 14,
  },
});
