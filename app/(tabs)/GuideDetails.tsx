import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

const GuideDetails = () => {
  const router = useRouter();
  const params = useLocalSearchParams();

  const name = (params.name as string) ?? 'Guide';
  const location = (params.location as string) ?? 'Morocco';
  const rating = (params.rating as string) ?? '4.8';
  const bio = (params.bio as string) ?? 'Local guide with a passion for storytelling and authentic experiences.';
  const languages = (params.languages as string) ?? 'English, French';
  const specialties = (params.specialties as string) ?? 'History, Food Tours';
  const tags = params.tags ? JSON.parse(params.tags as string) : [];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Animated.View entering={FadeInDown.duration(500)} style={styles.headerRow}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={22} color="#111827" />
        </Pressable>
        <Text style={styles.headerTitle}>Guide Details</Text>
        <View style={{ width: 32 }} />
      </Animated.View>

      <Animated.View entering={FadeInDown.duration(500).delay(120)} style={styles.profileCard}>
        <Image
          source={require('../../assets/images/guideperson.png')}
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
        <Pressable style={styles.primaryButton} onPress={() => {}}>
          <Text style={styles.primaryButtonText}>Book This Guide</Text>
        </Pressable>
        <Pressable style={styles.secondaryButton} onPress={() => {}}>
          <Ionicons name="chatbubble-ellipses-outline" size={18} color="#0F3D5E" />
          <Text style={styles.secondaryButtonText}>Message Guide</Text>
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
});

export default GuideDetails;
