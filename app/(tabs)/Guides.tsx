import { Ionicons, MaterialIcons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { useState } from 'react'
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import Animated, { FadeIn } from 'react-native-reanimated'

const Guides = () => {
  const router = useRouter()
  const [selectedInterest, setSelectedInterest] = useState('All')
  const [selectedLanguage, setSelectedLanguage] = useState('English')
  const [selectedCity, setSelectedCity] = useState('All Cities')
  const [selectedGender, setSelectedGender] = useState('All')
  const [languageDropdownOpen, setLanguageDropdownOpen] = useState(false)
  const [cityDropdownOpen, setCityDropdownOpen] = useState(false)
  const [genderDropdownOpen, setGenderDropdownOpen] = useState(false)

  const interests = ['All', 'Historical Sites', 'Food Tours', 'Adventure', 'Nature', 'Art & Culture']
  const languages = ['English', 'French', 'Spanish', 'Arabic', 'German', 'Italian']
  const cities = ['All Cities', 'Marrakech', 'Casablanca', 'Fes', 'Rabat', 'Tangier', 'Chefchaouen', 'Essaouira', 'Agadir']
  const genders = ['All', 'Male', 'Female']

  const guides = [
    {
      id: 1,
      name: 'Amine K.',
      location: 'Marrakech, Morocco',
      rating: 4.9,
      avatar: require('../../assets/images/guideperson.png'),
      isOnline: true,
      tags: ['History', 'Architecture', 'English'],
      bio: 'Licensed local guide specializing in historic districts and artisan markets.',
      languages: 'English, French',
      specialties: 'History, Architecture',
    },
    {
      id: 2,
      name: 'Sarah B.',
      location: 'Chefchaouen, Morocco',
      rating: 4.8,
      avatar: require('../../assets/images/guideperson.png'),
      isOnline: true,
      tags: ['Food Tours', 'Photography', 'French'],
      bio: 'Food and culture guide with a love for street markets and local stories.',
      languages: 'French, English',
      specialties: 'Food Tours, Photography',
    },
    {
      id: 3,
      name: 'Youssef T.',
      location: 'Sahara Desert, Morocco',
      rating: 5.0,
      avatar: require('../../assets/images/guideperson.png'),
      isOnline: true,
      tags: ['Adventure', 'Camping', 'Spanish'],
      bio: 'Desert specialist focused on stargazing camps and desert safaris.',
      languages: 'Spanish, English, Arabic',
      specialties: 'Adventure, Camping',
    },
    {
      id: 4,
      name: 'Karim R.',
      location: 'Essaouira, Morocco',
      rating: 4.7,
      avatar: require('../../assets/images/guideperson.png'),
      isOnline: false,
      tags: ['Surfing', 'Nature', 'German'],
      bio: 'Coastal guide with a focus on surf culture and nature walks.',
      languages: 'German, English',
      specialties: 'Surfing, Nature',
    },
  ]

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Search Bar */}
      <View className="px-4 mt-3">
        <View className="flex-row items-center bg-gray-100 rounded-xl px-4 py-3">
          <Ionicons name="search" size={20} color="#9CA3AF" />
          <TextInput
            placeholder="Name, location, or keyword..."
            className="flex-1 ml-3 text-gray-700"
            placeholderTextColor="#9CA3AF"
          />
          <Pressable className="bg-[#0F3D5E] p-2 rounded-lg">
            <Ionicons name="options" size={18} color="white" />
          </Pressable>
        </View>
      </View>

      {/* Interests Section */}
      <View className="mt-6 px-5">
        <Text style={styles.sectionTitle}>Interests</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mt-3">
          {interests.map((interest, index) => (
            <Pressable
              key={interest}
                onPress={() => setSelectedInterest(interest)}
                className={`mr-3 px-5 py-2.5 rounded-full ${
                  selectedInterest === interest ? 'bg-orange-500' : 'bg-gray-100'
                }`}
              >
                <Text
                  className={`${
                    selectedInterest === interest ? 'text-white' : 'text-gray-700'
                  }`}
                  style={{ fontFamily: 'PoppinsMed', fontSize: 13 }}
                >
                  {interest}
                </Text>
              </Pressable>
          ))}
        </ScrollView>
      </View>

      {/* Language Section */}
      <View className="mt-6 px-5">
        <Text style={styles.sectionTitle}>Language</Text>
        <Pressable
          onPress={() => setLanguageDropdownOpen(!languageDropdownOpen)}
          className="mt-3 bg-white rounded-xl border border-gray-200 px-4 py-3.5 flex-row items-center justify-between"
        >
          <Text className="text-gray-700" style={{ fontFamily: 'PoppinsMed', fontSize: 14 }}>
            {selectedLanguage}
          </Text>
          <Ionicons
            name={languageDropdownOpen ? 'chevron-up' : 'chevron-down'}
            size={20}
            color="#6B7280"
          />
        </Pressable>

        {/* Dropdown Options */}
        {languageDropdownOpen && (
          <View className="mt-2 bg-white rounded-xl border border-gray-200 overflow-hidden">
            {languages.map((language, index) => (
              <Pressable
                key={language}
                onPress={() => {
                  setSelectedLanguage(language)
                  setLanguageDropdownOpen(false)
                }}
                className={`px-4 py-3.5 flex-row items-center justify-between ${
                  index !== languages.length - 1 ? 'border-b border-gray-100' : ''
                }`}
                style={{
                  backgroundColor: selectedLanguage === language ? '#FFF7ED' : 'white',
                }}
              >
                <Text
                  className={selectedLanguage === language ? 'text-orange-600' : 'text-gray-700'}
                  style={{ fontFamily: selectedLanguage === language ? 'PoppinsMed' : 'Inter', fontSize: 14 }}
                >
                  {language}
                </Text>
                {selectedLanguage === language && (
                  <Ionicons name="checkmark" size={20} color="#F97316" />
                )}
              </Pressable>
            ))}
          </View>
        )}
      </View>

      {/* City Section */}
      <View className="mt-6 px-5">
        <Text style={styles.sectionTitle}>City</Text>
        <Pressable
          onPress={() => setCityDropdownOpen(!cityDropdownOpen)}
          className="mt-3 bg-white rounded-xl border border-gray-200 px-4 py-3.5 flex-row items-center justify-between"
        >
          <Text className="text-gray-700" style={{ fontFamily: 'PoppinsMed', fontSize: 14 }}>
            {selectedCity}
          </Text>
          <Ionicons
            name={cityDropdownOpen ? 'chevron-up' : 'chevron-down'}
            size={20}
            color="#6B7280"
          />
        </Pressable>

        {/* Dropdown Options */}
        {cityDropdownOpen && (
          <View className="mt-2 bg-white rounded-xl border border-gray-200 overflow-hidden">
            {cities.map((city, index) => (
              <Pressable
                key={city}
                onPress={() => {
                  setSelectedCity(city)
                  setCityDropdownOpen(false)
                }}
                className={`px-4 py-3.5 flex-row items-center justify-between ${
                  index !== cities.length - 1 ? 'border-b border-gray-100' : ''
                }`}
                style={{
                  backgroundColor: selectedCity === city ? '#FFF7ED' : 'white',
                }}
              >
                <Text
                  className={selectedCity === city ? 'text-orange-600' : 'text-gray-700'}
                  style={{ fontFamily: selectedCity === city ? 'PoppinsMed' : 'Inter', fontSize: 14 }}
                >
                  {city}
                </Text>
                {selectedCity === city && (
                  <Ionicons name="checkmark" size={20} color="#F97316" />
                )}
              </Pressable>
            ))}
          </View>
        )}
      </View>

      {/* Gender Section */}
      <View className="mt-6 px-5">
        <Text style={styles.sectionTitle}>Gender</Text>
        <Pressable
          onPress={() => setGenderDropdownOpen(!genderDropdownOpen)}
          className="mt-3 bg-white rounded-xl border border-gray-200 px-4 py-3.5 flex-row items-center justify-between"
        >
          <Text className="text-gray-700" style={{ fontFamily: 'PoppinsMed', fontSize: 14 }}>
            {selectedGender}
          </Text>
          <Ionicons
            name={genderDropdownOpen ? 'chevron-up' : 'chevron-down'}
            size={20}
            color="#6B7280"
          />
        </Pressable>

        {/* Dropdown Options */}
        {genderDropdownOpen && (
          <View className="mt-2 bg-white rounded-xl border border-gray-200 overflow-hidden">
            {genders.map((gender, index) => (
              <Pressable
                key={gender}
                onPress={() => {
                  setSelectedGender(gender)
                  setGenderDropdownOpen(false)
                }}
                className={`px-4 py-3.5 flex-row items-center justify-between ${
                  index !== genders.length - 1 ? 'border-b border-gray-100' : ''
                }`}
                style={{
                  backgroundColor: selectedGender === gender ? '#FFF7ED' : 'white',
                }}
              >
                <Text
                  className={selectedGender === gender ? 'text-orange-600' : 'text-gray-700'}
                  style={{ fontFamily: selectedGender === gender ? 'PoppinsMed' : 'Inter', fontSize: 14 }}
                >
                  {gender}
                </Text>
                {selectedGender === gender && (
                  <Ionicons name="checkmark" size={20} color="#F97316" />
                )}
              </Pressable>
            ))}
          </View>
        )}
      </View>

      {/* Top Rated Guides */}
      <View className="mt-6 px-5">
        <View className="flex-row justify-between items-center mb-4">
          <Text style={styles.sectionTitle}>Top Rated Guides</Text>
          <Text className="text-orange-400" style={{ fontSize: 13 , fontFamily :"PoppinsSemi"}}>
            View All
          </Text>
        </View>

        {guides.map((guide, index) => (
          <Animated.View
            key={guide.id}
            entering={FadeIn.duration(400).delay(index * 80)}
          >
            <Pressable
              className="flex-row bg-white rounded-2xl p-4 mb-4 shadow-sm border border-gray-100"
              onPress={() =>
                router.push({
                  pathname: '/(tabs)/GuideDetails',
                  params: {
                    name: guide.name,
                    location: guide.location,
                    rating: guide.rating.toString(),
                    bio: guide.bio,
                    languages: guide.languages,
                    specialties: guide.specialties,
                    tags: JSON.stringify(guide.tags),
                  },
                })
              }
            >
              {/* Guide Avatar */}
              <View className="relative">
                <Image
                  source={guide.avatar}
                  className="w-16 h-16 rounded-2xl"
                  resizeMode="cover"
                />
                {guide.isOnline && (
                  <View className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white" />
                )}
              </View>

              {/* Guide Info */}
              <View className="flex-1 ml-4">
                <View className="flex-row items-center justify-between">
                  <Text style={{ fontFamily: 'PoppinsBold', fontSize: 16, color: '#111827' }}>
                    {guide.name}
                  </Text>
                  <View className="flex-row items-center">
                    <MaterialIcons name="star" size={16} color="#F59E0B" />
                    <Text
                      style={{ fontFamily: 'PoppinsMed', fontSize: 14, color: '#F59E0B', marginLeft: 2 }}
                    >
                      {guide.rating}
                    </Text>
                  </View>
                </View>

                <Text className="text-gray-500 mt-1" style={{ fontSize: 13 }}>
                  {guide.location}
                </Text>

                {/* Tags */}
                <View className="flex-row flex-wrap mt-2">
                  {guide.tags.map((tag, index) => (
                    <View
                      key={index}
                      className="bg-gray-100 px-3 py-1 rounded-full mr-2 mb-1"
                    >
                      <Text className="text-gray-600" style={{ fontSize: 11 }}>
                        {tag}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            </Pressable>
          </Animated.View>
        ))}
      </View>

      <View className="h-6" />
    </ScrollView>
  )
}

export default Guides

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  sectionTitle: {
    fontFamily: 'PoppinsBold',
    fontSize: 16,
    color: '#111827',
  },
})