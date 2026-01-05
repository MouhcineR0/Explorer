import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

const LoadingScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#0F3D5E', '#1a5f8a', '#F97316']}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {/* Logo */}
        <View style={styles.iconBackground}>
          <MaterialIcons name="explore" size={80} color="#F97316" />
        </View>

        {/* App Name */}
        <Text style={styles.appName}>Explorer</Text>

        <Text style={styles.tagline}>Discover Morocco with Local Guides</Text>

        {/* Loading Indicator */}
        <ActivityIndicator 
          size="large" 
          color="#ffffff" 
          style={styles.loader}
        />

        {/* Loading Text */}
        <Text style={styles.loadingText}>Loading...</Text>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconBackground: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
    marginBottom: 30,
  },
  appName: {
    fontSize: 42,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 20,
    fontFamily: 'PoppinsBold',
  },
  tagline: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    marginTop: 8,
    fontFamily: 'PoppinsMed',
  },
  loader: {
    marginTop: 50,
  },
  loadingText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 20,
    fontFamily: 'Inter',
  },
});

export default LoadingScreen;
