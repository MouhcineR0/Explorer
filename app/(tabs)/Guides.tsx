import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { languageToCode } from '@/src/i18n';
import { guidesApi, GuideApiItem } from '@/src/services/api';
import { useAppSelector } from '@/src/store';
import { logAndUseFallback, simpleErrorMessage } from '@/src/utils/errorHandling';

const Guides = () => {
  const router = useRouter();
  const { city } = useLocalSearchParams<{ city?: string }>();
  const [search, setSearch] = useState('');
  const [selectedInterest, setSelectedInterest] = useState('All');
  const [selectedLanguage, setSelectedLanguage] = useState('All Languages');
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [selectedGender, setSelectedGender] = useState('All');
  const [languageDropdownOpen, setLanguageDropdownOpen] = useState(false);
  const [cityDropdownOpen, setCityDropdownOpen] = useState(false);
  const [genderDropdownOpen, setGenderDropdownOpen] = useState(false);
  const [guides, setGuides] = useState<GuideApiItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState('');
  const appLanguage = useAppSelector((state) => state.preferences.language);

  const interests = ['All', 'History', 'Food Tours', 'Adventure', 'Nature', 'Culture'];
  const languages = ['All Languages', 'English', 'French', 'Spanish', 'Arabic', 'German', 'Italian'];
  const cities = ['All Cities', 'Marrakech', 'Casablanca', 'Fes', 'Rabat', 'Tangier', 'Chefchaouen', 'Essaouira', 'Agadir'];
  const genders = ['All', 'Male', 'Female'];

  useEffect(() => {
    if (city) {
      setSelectedCity(city);
      setSelectedInterest('All');
      setSelectedLanguage('All Languages');
      setSearch('');
    }
  }, [city]);

  useEffect(() => {
    let mounted = true;

    guidesApi
      .list({
        limit: 20,
        search: search || undefined,
        language: selectedLanguage === 'All Languages' ? undefined : selectedLanguage,
        specialty: selectedInterest === 'All' ? undefined : selectedInterest,
        city: selectedCity === 'All Cities' ? undefined : selectedCity,
        lang: languageToCode(appLanguage),
      })
      .then((payload) => {
        if (mounted) {
          setNotice('');
          setGuides(payload);
        }
      })
      .catch((error) => {
        if (mounted) {
          setNotice(simpleErrorMessage('Guides are unavailable right now. Please try again shortly.'));
          setGuides(logAndUseFallback(error, { area: 'Guides', action: 'list' }, []));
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
  }, [appLanguage, search, selectedCity, selectedInterest, selectedLanguage]);

  const visibleGuides = useMemo(() => guides, [guides]);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View className="px-4 mt-3">
        <View className="flex-row items-center bg-gray-100 rounded-xl px-4 py-3">
          <Ionicons name="search" size={20} color="#9CA3AF" />
          <TextInput
            placeholder="Name, location, or keyword..."
            className="flex-1 ml-3 text-gray-700"
            placeholderTextColor="#9CA3AF"
            value={search}
            onChangeText={setSearch}
          />
          <Pressable className="bg-[#0F3D5E] p-2 rounded-lg">
            <Ionicons name="options" size={18} color="white" />
          </Pressable>
        </View>
      </View>

      <View className="mt-6 px-5">
        <Text style={styles.sectionTitle}>Interests</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mt-3">
          {interests.map((interest) => (
            <Pressable
              key={interest}
              onPress={() => setSelectedInterest(interest)}
              className={`mr-3 px-5 py-2.5 rounded-full ${selectedInterest === interest ? 'bg-orange-500' : 'bg-gray-100'}`}
            >
              <Text className={`${selectedInterest === interest ? 'text-white' : 'text-gray-700'}`} style={{ fontFamily: 'PoppinsMed', fontSize: 13 }}>
                {interest}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <View className="mt-6 px-5">
        <Text style={styles.sectionTitle}>Language</Text>
        <Pressable
          onPress={() => setLanguageDropdownOpen(!languageDropdownOpen)}
          style={styles.languageTrigger}
        >
          <View style={styles.languageTriggerLeft}>
            <View style={styles.languageIconWrap}>
              <MaterialIcons name="translate" size={18} color="#0F3D5E" />
            </View>
            <View>
              <Text style={styles.languageEyebrow}>Guide language</Text>
              <Text style={styles.languageSelected}>{selectedLanguage}</Text>
            </View>
          </View>
          <View style={styles.languageTriggerRight}>
            <Text style={styles.languageHint}>{languageDropdownOpen ? 'Hide' : 'Choose'}</Text>
            <Ionicons name={languageDropdownOpen ? 'chevron-up' : 'chevron-down'} size={18} color="#6B7280" />
          </View>
        </Pressable>

        {languageDropdownOpen && (
          <Animated.View entering={FadeIn.duration(220)} style={styles.languagePanel}>
            <Text style={styles.languagePanelTitle}>Popular picks</Text>
            <View style={styles.languageChipGrid}>
              {languages.map((language) => (
                <Pressable
                  key={language}
                  onPress={() => {
                    setSelectedLanguage(language);
                    setLanguageDropdownOpen(false);
                  }}
                  style={[
                    styles.languageChip,
                    selectedLanguage === language && styles.languageChipActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.languageChipText,
                      selectedLanguage === language && styles.languageChipTextActive,
                    ]}
                  >
                    {language}
                  </Text>
                  {selectedLanguage === language ? (
                    <View style={styles.languageChipCheck}>
                      <Ionicons name="checkmark" size={14} color="#FFFFFF" />
                    </View>
                  ) : null}
                </Pressable>
              ))}
            </View>
          </Animated.View>
        )}
      </View>

      <View className="mt-6 px-5">
        <Text style={styles.sectionTitle}>City</Text>
        <Pressable onPress={() => setCityDropdownOpen(!cityDropdownOpen)} className="mt-3 bg-white rounded-xl border border-gray-200 px-4 py-3.5 flex-row items-center justify-between">
          <Text className="text-gray-700" style={{ fontFamily: 'PoppinsMed', fontSize: 14 }}>{selectedCity}</Text>
          <Ionicons name={cityDropdownOpen ? 'chevron-up' : 'chevron-down'} size={20} color="#6B7280" />
        </Pressable>

        {cityDropdownOpen && (
          <View className="mt-2 bg-white rounded-xl border border-gray-200 overflow-hidden">
            {cities.map((city, index) => (
              <Pressable
                key={city}
                onPress={() => {
                  setSelectedCity(city);
                  setCityDropdownOpen(false);
                }}
                className={`px-4 py-3.5 flex-row items-center justify-between ${index !== cities.length - 1 ? 'border-b border-gray-100' : ''}`}
                style={{ backgroundColor: selectedCity === city ? '#FFF7ED' : 'white' }}
              >
                <Text className={selectedCity === city ? 'text-orange-600' : 'text-gray-700'} style={{ fontFamily: selectedCity === city ? 'PoppinsMed' : 'Inter', fontSize: 14 }}>
                  {city}
                </Text>
                {selectedCity === city && <Ionicons name="checkmark" size={20} color="#F97316" />}
              </Pressable>
            ))}
          </View>
        )}
      </View>

      <View className="mt-6 px-5">
        <Text style={styles.sectionTitle}>Gender</Text>
        <Pressable onPress={() => setGenderDropdownOpen(!genderDropdownOpen)} className="mt-3 bg-white rounded-xl border border-gray-200 px-4 py-3.5 flex-row items-center justify-between">
          <Text className="text-gray-700" style={{ fontFamily: 'PoppinsMed', fontSize: 14 }}>{selectedGender}</Text>
          <Ionicons name={genderDropdownOpen ? 'chevron-up' : 'chevron-down'} size={20} color="#6B7280" />
        </Pressable>

        {genderDropdownOpen && (
          <View className="mt-2 bg-white rounded-xl border border-gray-200 overflow-hidden">
            {genders.map((gender, index) => (
              <Pressable
                key={gender}
                onPress={() => {
                  setSelectedGender(gender);
                  setGenderDropdownOpen(false);
                }}
                className={`px-4 py-3.5 flex-row items-center justify-between ${index !== genders.length - 1 ? 'border-b border-gray-100' : ''}`}
                style={{ backgroundColor: selectedGender === gender ? '#FFF7ED' : 'white' }}
              >
                <Text className={selectedGender === gender ? 'text-orange-600' : 'text-gray-700'} style={{ fontFamily: selectedGender === gender ? 'PoppinsMed' : 'Inter', fontSize: 14 }}>
                  {gender}
                </Text>
                {selectedGender === gender && <Ionicons name="checkmark" size={20} color="#F97316" />}
              </Pressable>
            ))}
          </View>
        )}
      </View>

      <View className="mt-6 px-5">
        <View className="flex-row justify-between items-center mb-4">
          <Text style={styles.sectionTitle}>Top Rated Guides</Text>
          <Text className="text-orange-400" style={{ fontSize: 13, fontFamily: 'PoppinsSemi' }}>
            View All
          </Text>
        </View>

        {loading ? (
          <View style={{ paddingVertical: 24 }}>
            <ActivityIndicator size="small" color="#0F3D5E" />
          </View>
        ) : notice ? (
          <Text style={{ color: '#6B7280', fontFamily: 'Inter', paddingBottom: 24 }}>
            {notice}
          </Text>
        ) : visibleGuides.length === 0 ? (
          <Text style={{ color: '#6B7280', fontFamily: 'Inter', paddingBottom: 24 }}>
            No guides matched your current filters.
          </Text>
        ) : (
          visibleGuides.map((guide, index) => (
            <Animated.View key={guide.id} entering={FadeIn.duration(400).delay(index * 80)}>
              <Pressable
                className="flex-row bg-white rounded-2xl p-4 mb-4 shadow-sm border border-gray-100"
                onPress={() =>
                    router.push({
                    pathname: '/(tabs)/GuideDetails' as any,
                    params: {
                      id: guide.id,
                      name: guide.name,
                      location: `${guide.city}, Morocco`,
                      rating: guide.rating_avg.toString(),
                      bio: guide.bio,
                      languages: guide.languages.join(', '),
                      specialties: guide.specialties.join(', '),
                      tags: JSON.stringify(guide.specialties),
                      image: guide.avatar_url ?? '',
                    },
                  })
                }
              >
                <View className="relative">
                  <Image
                    source={guide.avatar_url ? { uri: guide.avatar_url } : require('../../assets/images/guideperson.png')}
                    className="w-16 h-16 rounded-2xl"
                    resizeMode="cover"
                  />
                  {guide.is_available && (
                    <View className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white" />
                  )}
                </View>

                <View className="flex-1 ml-4">
                  <View className="flex-row items-center justify-between">
                    <Text style={{ fontFamily: 'PoppinsBold', fontSize: 16, color: '#111827' }}>{guide.name}</Text>
                    <View className="flex-row items-center">
                      <MaterialIcons name="star" size={16} color="#F59E0B" />
                      <Text style={{ fontFamily: 'PoppinsMed', fontSize: 14, color: '#F59E0B', marginLeft: 2 }}>
                        {guide.rating_avg.toFixed(1)}
                      </Text>
                    </View>
                  </View>

                  <Text className="text-gray-500 mt-1" style={{ fontSize: 13 }}>
                    {guide.city}, Morocco
                  </Text>

                  <View className="flex-row flex-wrap mt-2">
                    {[...guide.specialties.slice(0, 2), ...guide.languages.slice(0, 1)].map((tag) => (
                      <View key={tag} className="bg-gray-100 px-3 py-1 rounded-full mr-2 mb-1">
                        <Text className="text-gray-600" style={{ fontSize: 11 }}>
                          {tag}
                        </Text>
                      </View>
                    ))}
                  </View>
                </View>
              </Pressable>
            </Animated.View>
          ))
        )}
      </View>

      <View className="h-6" />
    </ScrollView>
  );
};

export default Guides;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  languageTrigger: {
    marginTop: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.04,
    shadowRadius: 14,
    elevation: 2,
  },
  languageTriggerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  languageIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  languageEyebrow: {
    fontFamily: 'Inter',
    fontSize: 11,
    color: '#94A3B8',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  languageSelected: {
    marginTop: 2,
    fontFamily: 'PoppinsMed',
    fontSize: 15,
    color: '#111827',
  },
  languageTriggerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  languageHint: {
    fontFamily: 'Inter',
    fontSize: 12,
    color: '#94A3B8',
  },
  languagePanel: {
    marginTop: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 14,
  },
  languagePanelTitle: {
    fontFamily: 'PoppinsMed',
    fontSize: 13,
    color: '#475569',
    marginBottom: 10,
  },
  languageChipGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  languageChip: {
    minWidth: 92,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#F8FAFC',
    paddingLeft: 14,
    paddingRight: 10,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  languageChipActive: {
    borderColor: '#FDBA74',
    backgroundColor: '#FFF7ED',
  },
  languageChipText: {
    fontFamily: 'InterMed',
    fontSize: 13,
    color: '#334155',
  },
  languageChipTextActive: {
    fontFamily: 'PoppinsMed',
    color: '#EA580C',
  },
  languageChipCheck: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#F97316',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  sectionTitle: {
    fontFamily: 'PoppinsBold',
    fontSize: 16,
    color: '#111827',
  },
});
