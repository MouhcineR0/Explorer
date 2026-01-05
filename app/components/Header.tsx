import { Feather, MaterialIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import Login from '../modals/Login';

const Header = () => {
  const [loginVisible, setLoginVisible] = useState(false);
  const [languageModalVisible, setLanguageModalVisible] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('English');

  const languages = [
    { name: 'English', flag: '🇬🇧' },
    { name: 'Français ~', flag: '🇫🇷' },
    { name: 'Español ~', flag: '🇪🇸' },
    { name: 'العربية ~', flag: '🇸🇦' },
  ];

  const handleLanguageSelect = (language: string) => {
    setCurrentLanguage(language);
    setLanguageModalVisible(false);
  };

  return (
    <>
      <View className="mt-3 px-4 mb-3">
        <View className="flex-row items-center justify-between rounded-3xl bg-white/95 px-5 py-4 shadow-lg">
          {/* logo + title */}
          <View className="flex-row items-center">
            <View className="w-11 h-11 rounded-full bg-orange-100 items-center justify-center mr-3 shadow-md">
              <MaterialIcons name="flight-takeoff" size={22} color="#D97706" />
            </View>
          </View>

          {/* language + user icons */}
          <View className="flex-row gap-3">
            {/* language icon */}
            <Pressable onPress={() => setLanguageModalVisible(true)}>
              <View className="w-11 h-11 rounded-full bg-white border border-slate-200 shadow-sm items-center justify-center">
                <MaterialIcons name="language" size={20} color={"#64748B"} />
              </View>
            </Pressable>

            {/* profile icon opens login modal */}
            <Pressable onPress={() => setLoginVisible(true)}>
              <View className="w-11 h-11 rounded-full bg-white border border-slate-200 shadow-sm items-center justify-center relative">
                <Feather name="user" size={20} color={"#64748B"} />
                <View className="w-3.5 h-3.5 rounded-full bg-orange-400 border-2 border-white absolute -top-0.5 -right-0.5" />
              </View>
            </Pressable>
          </View>
        </View>
      </View>

      {/* Login modal */}
      <Login loginVisible={loginVisible} setLoginVisible={setLoginVisible} />

      {/* Language Selection Modal */}
      <Modal
        visible={languageModalVisible}
        animationType="fade"
        transparent
        onRequestClose={() => setLanguageModalVisible(false)}
      >
        <Pressable
          style={{
            flex: 1,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            justifyContent: 'center',
            alignItems: 'center',
          }}
          onPress={() => setLanguageModalVisible(false)}
        >
          <Pressable
            style={{
              backgroundColor: 'white',
              borderRadius: 20,
              padding: 20,
              width: '85%',
              maxWidth: 400,
            }}
            onPress={(e) => e.stopPropagation()}
          >
            <View className="mb-4">
              <Text style={{ fontFamily: 'PoppinsBold', fontSize: 20, color: '#111827' }}>
                Select Language
              </Text>
              <Text style={{ fontFamily: 'PoppinsReg', fontSize: 14, color: '#6B7280', marginTop: 4 }}>
                Choose your preferred language
              </Text>
            </View>

            {languages.map((language, index) => (
              <Pressable
                key={language.name}
                onPress={() => handleLanguageSelect(language.name)}
                style={{
                  borderTopWidth: index === 0 ? 0 : 1,
                  borderColor: '#E5E7EB',
                }}
              >
                <View className="flex-row items-center justify-between py-4 px-2">
                  <View className="flex-row items-center">
                    <Text style={{ fontSize: 28, marginRight: 12 }}>
                      {language.flag}
                    </Text>
                    <Text
                      style={{
                        fontFamily: currentLanguage === language.name ? 'PoppinsMed' : 'PoppinsReg',
                        fontSize: 16,
                        color: currentLanguage === language.name ? '#0F3D5E' : '#374151',
                      }}
                    >
                      {language.name}
                    </Text>
                  </View>
                  {currentLanguage === language.name && (
                    <MaterialIcons name="check" size={24} color="#0F3D5E" />
                  )}
                </View>
              </Pressable>
            ))}

            <Pressable
              onPress={() => setLanguageModalVisible(false)}
              style={{
                marginTop: 16,
                backgroundColor: '#F3F4F6',
                borderRadius: 12,
                padding: 12,
                alignItems: 'center',
              }}
            >
              <Text style={{ fontFamily: 'PoppinsMed', fontSize: 15, color: '#4B5563' }}>
                Cancel
              </Text>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
};

export default Header;
