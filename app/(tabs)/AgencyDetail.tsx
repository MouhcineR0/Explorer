import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Alert, Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { languageToCode } from '@/src/i18n';
import { agenciesApi, AgencyApiItem } from '@/src/services/api';
import { useAppSelector } from '@/src/store';
import { logAndUseFallback, logError } from '@/src/utils/errorHandling';

const AgencyDetail = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const language = useAppSelector((state) => state.preferences.language);
  const [agency, setAgency] = useState<AgencyApiItem | null>(null);
  const [loading, setLoading] = useState(Boolean(params.id));

  useEffect(() => {
    let mounted = true;

    if (!params.id || typeof params.id !== 'string') {
      setLoading(false);
      return () => {
        mounted = false;
      };
    }

    agenciesApi
      .getById(params.id, languageToCode(language))
      .then((payload) => {
        if (mounted) {
          setAgency(payload);
        }
      })
      .catch((error) => {
        if (mounted) {
          setAgency(logAndUseFallback(error, { area: 'AgencyDetail', action: 'getById', metadata: { id: params.id } }, null));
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
  }, [language, params.id]);

  const parsedLocations = useMemo(() => {
    if (!params.locations || typeof params.locations !== 'string') {
      return ['Main store'];
    }

    try {
      const value = JSON.parse(params.locations);
      return Array.isArray(value) ? value.map((item) => String(item)) : ['Main store'];
    } catch (error) {
      logError(error, { area: 'AgencyDetail', action: 'parseLocations' });
      return ['Main store'];
    }
  }, [params.locations]);

  const parsedPlans = useMemo(() => {
    if (!params.plans || typeof params.plans !== 'string') {
      return ['Basic 5GB', 'Traveler 10GB', 'Unlimited'];
    }

    try {
      const value = JSON.parse(params.plans);
      return Array.isArray(value) ? value.map((item) => String(item)) : ['Basic 5GB', 'Traveler 10GB', 'Unlimited'];
    } catch (error) {
      logError(error, { area: 'AgencyDetail', action: 'parsePlans' });
      return ['Basic 5GB', 'Traveler 10GB', 'Unlimited'];
    }
  }, [params.plans]);

  const name = agency?.name ?? ((params.name as string) ?? 'Agency');
  const description = agency?.description ?? ((params.description as string) ?? 'Official SIM card agency.');
  const feature = agency?.city ?? ((params.feature as string) ?? 'Wide coverage');
  const website = agency?.website_url ?? agency?.websiteUrl ?? ((params.website as string) ?? 'https://example.com');
  const phone = agency?.phone ?? ((params.phone as string) ?? '+212600000000');
  const locations = agency ? [agency.city] : parsedLocations;
  const plans = agency?.plans ? Object.values(agency.plans).map((plan) => String(typeof plan === 'string' ? plan : JSON.stringify(plan))) : parsedPlans;

  const handleOpenWebsite = async () => {
    const supported = await Linking.canOpenURL(website);
    if (!supported) {
      Alert.alert('Unavailable', 'This website link is not valid.');
      return;
    }

    await Linking.openURL(website);
  };

  const handleCall = async () => {
    const telUrl = `tel:${phone}`;
    const supported = await Linking.canOpenURL(telUrl);
    if (!supported) {
      Alert.alert('Unavailable', 'Calling is not available on this device.');
      return;
    }

    await Linking.openURL(telUrl);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Animated.View entering={FadeInDown.duration(500)} style={styles.headerRow}>
        <Pressable onPress={() => router.canGoBack() ? router.back() : router.replace('/Agencies')} style={styles.backButton}>
          <Ionicons name="arrow-back" size={22} color="#111827" />
        </Pressable>
        <Text style={styles.headerTitle}>Agency Detail</Text>
        <View style={{ width: 32 }} />
      </Animated.View>

      <Animated.View entering={FadeInDown.duration(500).delay(120)} style={styles.card}>
        {loading ? <ActivityIndicator size="small" color="#0F3D5E" /> : null}
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.desc}>{description}</Text>
        <View style={styles.badgeRow}>
          <Text style={styles.badge}>📍 {feature}</Text>
        </View>
      </Animated.View>

      <Animated.View entering={FadeInUp.duration(500).delay(180)} style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Plans</Text>
        {plans.map((plan: string) => (
          <View key={plan} style={styles.planRow}>
            <Text style={styles.planBullet}>•</Text>
            <Text style={styles.planText}>{plan}</Text>
          </View>
        ))}
      </Animated.View>

      <Animated.View entering={FadeInUp.duration(500).delay(230)} style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Store Locations</Text>
        {locations.map((place: string) => (
          <View key={place} style={styles.planRow}>
            <Text style={styles.planBullet}>•</Text>
            <Text style={styles.planText}>{place}</Text>
          </View>
        ))}
      </Animated.View>

      <Animated.View entering={FadeInUp.duration(500).delay(280)} style={styles.actionsRow}>
        <Pressable
          style={styles.primaryButton}
          onPress={handleOpenWebsite}
        >
          <Text style={styles.primaryText}>Visit Website</Text>
        </Pressable>
        <Pressable
          style={styles.secondaryButton}
          onPress={handleCall}
        >
          <Text style={styles.secondaryText}>Call {phone}</Text>
        </Pressable>
      </Animated.View>
    </ScrollView>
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
  card: {
    marginHorizontal: 20,
    marginTop: 12,
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  name: {
    fontFamily: 'PoppinsBold',
    fontSize: 20,
    color: '#111827',
  },
  desc: {
    marginTop: 6,
    fontFamily: 'Inter',
    color: '#6B7280',
    fontSize: 13,
  },
  badgeRow: {
    marginTop: 10,
  },
  badge: {
    backgroundColor: '#FFF7ED',
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    color: '#F97316',
    fontSize: 12,
    fontFamily: 'PoppinsMed',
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
  planRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  planBullet: {
    color: '#F97316',
    marginRight: 8,
  },
  planText: {
    fontFamily: 'Inter',
    color: '#6B7280',
    fontSize: 13,
  },
  actionsRow: {
    marginHorizontal: 20,
    marginTop: 16,
    marginBottom: 24,
    gap: 10,
  },
  primaryButton: {
    backgroundColor: '#0F3D5E',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryText: {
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
  },
  secondaryText: {
    color: '#0F3D5E',
    fontFamily: 'PoppinsMed',
    fontSize: 13,
  },
});

export default AgencyDetail;
