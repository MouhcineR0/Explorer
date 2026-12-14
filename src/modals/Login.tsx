import { MaterialIcons } from '@expo/vector-icons';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { ToastModal } from '@/src/components/ToastHost';
import { showToast } from '@/src/utils/toast';
import { useAppDispatch } from '../store';
import { login, signup } from '../store/slices/authSlice';

type LoginProps = {
  loginVisible: boolean;
  setLoginVisible: React.Dispatch<React.SetStateAction<boolean>>;
};

const Login = ({ loginVisible, setLoginVisible }: LoginProps) => {
  const [isSignup, setIsSignup] = useState(false);
  const [LoginForm, setLoginForm] = useState({
    email: 'rachid@example.com',
    password: 'Password123!',
  });
  const [SignupForm, setSignupForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const dispatch = useAppDispatch();

  const handleLogin = async () => {
    if (!LoginForm.email || !LoginForm.password) {
      showToast('Please fill in all fields');
      return;
    }

    const resultAction = await dispatch(login({
      email: LoginForm.email,
      password: LoginForm.password,
    }));

    if (login.fulfilled.match(resultAction)) {
      showToast('Logged in successfully!', 'success');
      setLoginVisible(false);
      setLoginForm({ email: '', password: '' });
    }
  };

  const handleSignup = async () => {
    if (!SignupForm.firstName || !SignupForm.lastName || !SignupForm.email || !SignupForm.password || !SignupForm.confirmPassword) {
      showToast('Please fill in all fields');
      return;
    }

    if (SignupForm.password !== SignupForm.confirmPassword) {
      showToast('Passwords do not match');
      return;
    }

    if (SignupForm.password.length < 8) {
      showToast('Password must be at least 8 characters');
      return;
    }

    const resultAction = await dispatch(signup({
      firstname: SignupForm.firstName,
      lastname: SignupForm.lastName,
      email: SignupForm.email,
      password: SignupForm.password,
    }));

    if (signup.fulfilled.match(resultAction)) {
      showToast('Account created successfully!', 'success');
      setLoginVisible(false);
      setSignupForm({ firstName: '', lastName: '', email: '', password: '', confirmPassword: '' });
    }
  };

  const slideAnim = useRef(new Animated.Value(500)).current;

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
  }, [loginVisible, slideAnim]);

  return (
    <ToastModal visible={loginVisible} animationType="fade" transparent onRequestClose={() => setLoginVisible(false)}>
      <Pressable
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.4)',
        }}
        onPress={() => setLoginVisible(false)}
      />

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <Animated.View
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: 'white',
            borderTopLeftRadius: 28,
            borderTopRightRadius: 28,
            transform: [{ translateY: slideAnim }],
            height: isSignup ? '95%' : 'auto',
            maxHeight: isSignup ? '95%' : '90%',
          }}
        >
          <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 16, paddingBottom: 32 }}>
            <View className="items-center mb-4">
              <View className="w-12 h-1.5 rounded-full bg-gray-300" />
            </View>

            <View className="flex-row justify-between items-center mb-4">
              <Text style={{ fontFamily: 'PoppinsBold', fontSize: 20, color: '#111827' }}>
                {isSignup ? 'Sign up' : 'Log in'}
              </Text>
              <Pressable onPress={() => setLoginVisible(false)}>
                <Text style={{ fontSize: 16, color: '#6B7280' }}>Close</Text>
              </Pressable>
            </View>

            {isSignup && (
              <View className="flex-row gap-3 mt-2">
                <View className="flex-1">
                  <Text style={{ fontFamily: 'PoppinsMed', fontSize: 14, color: '#4B5563' }}>First Name</Text>
                  <TextInput
                    placeholder="John"
                    autoCapitalize="words"
                    value={SignupForm.firstName}
                    onChangeText={(text) => setSignupForm({ ...SignupForm, firstName: text })}
                    style={{ marginTop: 6, borderRadius: 14, borderWidth: 1, borderColor: '#E5E7EB', paddingHorizontal: 14, paddingVertical: 10, fontSize: 14 }}
                  />
                </View>
                <View className="flex-1">
                  <Text style={{ fontFamily: 'PoppinsMed', fontSize: 14, color: '#4B5563' }}>Last Name</Text>
                  <TextInput
                    placeholder="Doe"
                    autoCapitalize="words"
                    value={SignupForm.lastName}
                    onChangeText={(text) => setSignupForm({ ...SignupForm, lastName: text })}
                    style={{ marginTop: 6, borderRadius: 14, borderWidth: 1, borderColor: '#E5E7EB', paddingHorizontal: 14, paddingVertical: 10, fontSize: 14 }}
                  />
                </View>
              </View>
            )}

            <View className="mt-2">
              <Text style={{ fontFamily: 'PoppinsMed', fontSize: 14, color: '#4B5563' }}>Email</Text>
              <TextInput
                placeholder="you@example.com"
                keyboardType="email-address"
                autoCapitalize="none"
                value={isSignup ? SignupForm.email : LoginForm.email}
                onChangeText={(text) => isSignup ? setSignupForm({ ...SignupForm, email: text }) : setLoginForm({ ...LoginForm, email: text })}
                style={{ marginTop: 6, borderRadius: 14, borderWidth: 1, borderColor: '#E5E7EB', paddingHorizontal: 14, paddingVertical: 10, fontSize: 14 }}
              />
            </View>

            <View className="mt-4">
              <Text style={{ fontFamily: 'PoppinsMed', fontSize: 14, color: '#4B5563' }}>Password</Text>
              <TextInput
                placeholder="Password"
                secureTextEntry
                value={isSignup ? SignupForm.password : LoginForm.password}
                onChangeText={(text) => isSignup ? setSignupForm({ ...SignupForm, password: text }) : setLoginForm({ ...LoginForm, password: text })}
                style={{ marginTop: 6, borderRadius: 14, borderWidth: 1, borderColor: '#E5E7EB', paddingHorizontal: 14, paddingVertical: 10, fontSize: 14 }}
              />
            </View>

            {isSignup && (
              <View className="mt-4">
                <Text style={{ fontFamily: 'PoppinsMed', fontSize: 14, color: '#4B5563' }}>Confirm Password</Text>
                <TextInput
                  placeholder="Confirm password"
                  secureTextEntry
                  value={SignupForm.confirmPassword}
                  onChangeText={(text) => setSignupForm({ ...SignupForm, confirmPassword: text })}
                  style={{ marginTop: 6, borderRadius: 14, borderWidth: 1, borderColor: '#E5E7EB', paddingHorizontal: 14, paddingVertical: 10, fontSize: 14 }}
                />
              </View>
            )}

            <Pressable onPress={isSignup ? handleSignup : handleLogin} className="mt-6">
              <View className="bg-[#0F3D5E] rounded-full items-center py-3">
                <Text style={{ fontFamily: 'PoppinsMed', color: 'white', fontSize: 15 }}>
                  {isSignup ? 'Create Account' : 'Continue'}
                </Text>
              </View>
            </Pressable>

            <View className="flex-row items-center mt-6">
              <View className="flex-1 h-px bg-gray-300" />
              <Text className="mx-4 text-gray-400" style={{ fontSize: 13 }}>or</Text>
              <View className="flex-1 h-px bg-gray-300" />
            </View>

            <Pressable onPress={() => showToast('Google sign-in is not available yet.', 'info')} className="mt-4">
              <View className="rounded-full items-center py-3 flex-row justify-center border border-gray-300">
                <MaterialIcons name="login" size={20} color="#4285F4" />
                <Text style={{ fontFamily: 'PoppinsMed', color: '#4B5563', fontSize: 15, marginLeft: 8 }}>
                  Continue with Google
                </Text>
              </View>
            </Pressable>

            <View className="flex-row justify-center mt-4">
              <Text style={{ fontSize: 14, color: '#6B7280' }}>
                {isSignup ? 'Already have an account? ' : "Don't have an account? "}
              </Text>
              <Pressable onPress={() => setIsSignup(!isSignup)}>
                <Text style={{ fontSize: 14, color: '#0F3D5E', fontFamily: 'PoppinsMed' }}>
                  {isSignup ? 'Log in' : 'Sign up'}
                </Text>
              </Pressable>
            </View>
          </ScrollView>
        </Animated.View>
      </KeyboardAvoidingView>
    </ToastModal>
  );
};

export default Login;
