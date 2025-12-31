import React, { useEffect, useRef } from 'react';
import { Animated, Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

const Login = ({loginVisible, setLoginVisible}) => {
//   const [loginVisible, setLoginVisible] = useState(false);
  const slideAnim = useRef(new Animated.Value(500)).current; // Start off screen

      useEffect(() => {
        if (loginVisible) {
          Animated.spring(slideAnim, {
            toValue: 0,
            useNativeDriver: true,
            tension: 65,
            friction: 11,
          }).start();
        } else {
          Animated.timing(slideAnim, {
            toValue: 500,
            duration: 250,
            useNativeDriver: true,
          }).start();
        }
      }, [loginVisible]);
      
  return (
    <Modal
        visible={loginVisible}
        animationType="fade"
        transparent
        onRequestClose={() => setLoginVisible(false)}
      >
        {/* Background overlay - fades in with modal */}
        <Pressable
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.4)",
          }}
          onPress={() => setLoginVisible(false)}
        />
        
        {/* Login sheet - slides up independently with animation */}
        <Animated.View
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: "white",
            paddingHorizontal: 24,
            paddingTop: 16,
            paddingBottom: 32,
            borderTopLeftRadius: 28,
            borderTopRightRadius: 28,
            transform: [{ translateY: slideAnim }],
          }}
        >

            {/* drag handle */}
            <View className="items-center mb-4">
              <View className="w-12 h-1.5 rounded-full bg-gray-300" />
            </View>

            <View className="flex-row justify-between items-center mb-4">
              <Text
                style={{ fontFamily: "PoppinsBold", fontSize: 20, color: "#111827" }}
              >
                Log in
              </Text>
              <Pressable onPress={() => setLoginVisible(false)}>
                <Text style={{ fontSize: 16, color: "#6B7280" }}>Close</Text>
              </Pressable>
            </View>

            <View className="mt-2">
              <Text style={{ fontFamily: "PoppinsMed", fontSize: 14, color: "#4B5563" }}>
                Email
              </Text>
              <TextInput
                placeholder="you@example.com"
                keyboardType="email-address"
                autoCapitalize="none"
                style={{
                  marginTop: 6,
                  borderRadius: 14,
                  borderWidth: 1,
                  borderColor: "#E5E7EB",
                  paddingHorizontal: 14,
                  paddingVertical: 10,
                  fontSize: 14,
                }}
              />
            </View>

            <View className="mt-4">
              <Text style={{ fontFamily: "PoppinsMed", fontSize: 14, color: "#4B5563" }}>
                Password
              </Text>
              <TextInput
                placeholder="••••••••"
                secureTextEntry
                style={{
                  marginTop: 6,
                  borderRadius: 14,
                  borderWidth: 1,
                  borderColor: "#E5E7EB",
                  paddingHorizontal: 14,
                  paddingVertical: 10,
                  fontSize: 14,
                }}
              />
            </View>

            <Pressable onPress={() => {}} className="mt-6">
              <View className="bg-[#0F3D5E] rounded-full items-center py-3">
                <Text
                  style={{
                    fontFamily: "PoppinsMed",
                    color: "white",
                    fontSize: 15,
                  }}
                >
                  Continue
                </Text>
              </View>
            </Pressable>
          </Animated.View>
      </Modal>
  )
}

export default Login

const styles = StyleSheet.create({})