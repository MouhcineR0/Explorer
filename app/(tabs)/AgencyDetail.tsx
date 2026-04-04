import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

const AgencyDetail = () => {
  const router = useRouter();
  const params = useLocalSearchParams();

  const name = (params.name as string) ?? 'Agency';
  const description = (params.description as string) ?? 'Official SIM card agency.';
  const feature = (params.feature as string) ?? 'Wide coverage';
  const website = (params.website as string) ?? 'https://example.com';
  const phone = (params.phone as string) ?? '+212600000000';
  const locations = params.locations ? JSON.parse(params.locations as string) : ['Main store'];
  const plans = params.plans ? JSON.parse(params.plans as string) : ['Basic 5GB', 'Traveler 10GB', 'Unlimited'];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Animated.View entering={FadeInDown.duration(500)} style={styles.headerRow}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={22} color="#111827" />
        </Pressable>
        <Text style={styles.headerTitle}>Agency Detail</Text>
        <View style={{ width: 32 }} />
      </Animated.View>

      <Animated.View entering={FadeInDown.duration(500).delay(120)} style={styles.card}>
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
          onPress={() => Linking.openURL(website)}
        >
          <Text style={styles.primaryText}>Visit Website</Text>
        </Pressable>
        <Pressable
          style={styles.secondaryButton}
          onPress={() => Linking.openURL(`tel:${phone}`)}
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
