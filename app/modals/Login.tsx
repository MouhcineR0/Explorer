import { MaterialIcons } from '@expo/vector-icons';
import axios from 'axios';
import React, { useEffect, useRef, useState } from 'react';
import { Alert, Animated, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useAppDispatch, useAppSelector } from '../store';
import { clearError, login } from '../store/slices/authSlice';


const Login = ({loginVisible, setLoginVisible}) => {
  const [isSignup, setIsSignup] = useState(false);
  const [LoginForm, setLoginForm] = useState({
    email : "rachidmouhcine@gmail.com",
    password : "rachidmouhcine"
  });
  const [SignupForm, setSignupForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const dispatch = useAppDispatch();
  const { error, errorMessage, loading } = useAppSelector(state => state.auth);

  const handleLogin = async () => {
    if (!LoginForm.email || !LoginForm.password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    const resultAction = await dispatch(login({
      email: LoginForm.email,
      password: LoginForm.password
    }));

    if (login.fulfilled.match(resultAction)) {
      // Login successful
      Alert.alert('Success', 'Logged in successfully!');
      setLoginVisible(false);
      setLoginForm({ email: '', password: '' });
    }
    // Error handling is done via useEffect watching error state
  };

  // Watch for errors and display them
  useEffect(() => {
    if (error && errorMessage) {
      Alert.alert('Login Error', errorMessage);
      dispatch(clearError());
    }
  }, [error, errorMessage]);

  const handleSignup = async () => {
    if (!SignupForm.firstName || !SignupForm.lastName || !SignupForm.email || !SignupForm.password || !SignupForm.confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (SignupForm.password !== SignupForm.confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    if (SignupForm.password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }

    try {
      const response = await axios.post('http://192.168.1.12:3000/api/client/signup', {
        firstname: SignupForm.firstName,
        lastname: SignupForm.lastName,
        email: SignupForm.email,
        password: SignupForm.password
      });

      if (response.data) {
        Alert.alert('Success', 'Account created successfully! Please log in.');
        setIsSignup(false);
        // Reset signup form and populate login form with email
        setLoginForm({ email: SignupForm.email, password: '' });
        setSignupForm({ firstName: '', lastName: '', email: '', password: '', confirmPassword: '' });
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to create account. Please try again.');
    }
  }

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
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
        >
          <Animated.View
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              backgroundColor: "white",
              borderTopLeftRadius: 28,
              borderTopRightRadius: 28,
              transform: [{ translateY: slideAnim }],
              height: isSignup ? "95%" : "auto",
              maxHeight: isSignup ? "95%" : "90%",
            }}
          >
            <ScrollView
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{
                paddingHorizontal: 24,
                paddingTop: 16,
                paddingBottom: 32,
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
                {isSignup ? "Sign up" : "Log in"}
              </Text>
              <Pressable onPress={() => setLoginVisible(false)}>
                <Text style={{ fontSize: 16, color: "#6B7280" }}>Close</Text>
              </Pressable>
            </View>

            {/* First Name and Last Name - Only for Signup */}
            {isSignup && (
              <View className="flex-row gap-3 mt-2">
                <View className="flex-1">
                  <Text style={{ fontFamily: "PoppinsMed", fontSize: 14, color: "#4B5563" }}>
                    First Name
                  </Text>
                  <TextInput
                    placeholder="John"
                    autoCapitalize="words"
                    value={SignupForm.firstName}
                    onChangeText={(text) => setSignupForm({ ...SignupForm, firstName: text })}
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
                <View className="flex-1">
                  <Text style={{ fontFamily: "PoppinsMed", fontSize: 14, color: "#4B5563" }}>
                    Last Name
                  </Text>
                  <TextInput
                    placeholder="Doe"
                    autoCapitalize="words"
                    value={SignupForm.lastName}
                    onChangeText={(text) => setSignupForm({ ...SignupForm, lastName: text })}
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
              </View>
            )}

            <View className="mt-2">
              <Text style={{ fontFamily: "PoppinsMed", fontSize: 14, color: "#4B5563" }}>
                Email
              </Text>
              <TextInput
                placeholder="you@example.com"
                keyboardType="email-address"
                autoCapitalize="none"
                value={isSignup ? SignupForm.email : LoginForm.email}
                onChangeText={(text) => 
                  isSignup 
                    ? setSignupForm({ ...SignupForm, email: text })
                    : setLoginForm({ ...LoginForm, email: text })
                }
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
                value={isSignup ? SignupForm.password : LoginForm.password}
                onChangeText={(text) => 
                  isSignup 
                    ? setSignupForm({ ...SignupForm, password: text })
                    : setLoginForm({ ...LoginForm, password: text })
                }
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

            {/* Confirm Password - Only for Signup */}
            {isSignup && (
              <View className="mt-4">
                <Text style={{ fontFamily: "PoppinsMed", fontSize: 14, color: "#4B5563" }}>
                  Confirm Password
                </Text>
                <TextInput
                  placeholder="••••••••"
                  secureTextEntry
                  value={SignupForm.confirmPassword}
                  onChangeText={(text) => setSignupForm({ ...SignupForm, confirmPassword: text })}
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
            )}

            <Pressable onPress={isSignup ? handleSignup : handleLogin} className="mt-6">
              <View className="bg-[#0F3D5E] rounded-full items-center py-3">
                <Text
                  style={{
                    fontFamily: "PoppinsMed",
                    color: "white",
                    fontSize: 15,
                  }}
                >
                  {isSignup ? "Create Account" : "Continue"}
                </Text>
              </View>
            </Pressable>

            {/* Divider */}
            <View className="flex-row items-center mt-6">
              <View className="flex-1 h-px bg-gray-300" />
              <Text className="mx-4 text-gray-400" style={{ fontSize: 13 }}>or</Text>
              <View className="flex-1 h-px bg-gray-300" />
            </View>

            {/* Google Sign In */}
            <Pressable onPress={() => {}} className="mt-4">
              <View className="rounded-full items-center py-3 flex-row justify-center border border-gray-300">
                <MaterialIcons name="login" size={20} color="#4285F4" />
                <Text
                  style={{
                    fontFamily: "PoppinsMed",
                    color: "#4B5563",
                    fontSize: 15,
                    marginLeft: 8,
                  }}
                >
                  Continue with Google
                </Text>
              </View>
            </Pressable>

            {/* Toggle between Login and Signup */}
            <View className="flex-row justify-center mt-4">
              <Text style={{ fontSize: 14, color: "#6B7280" }}>
                {isSignup ? "Already have an account? " : "Don't have an account? "}
              </Text>
              <Pressable onPress={() => setIsSignup(!isSignup)}>
                <Text style={{ fontSize: 14, color: "#0F3D5E", fontFamily: "PoppinsMed" }}>
                  {isSignup ? "Log in" : "Sign up"}
                </Text>
              </Pressable>
            </View>
          </ScrollView>
        </Animated.View>
        </KeyboardAvoidingView>
      </Modal>
  )
}

export default Login

const styles = StyleSheet.create({})