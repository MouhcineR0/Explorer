import React from 'react';
import { ActivityIndicator, Image, StyleSheet, Text, View } from 'react-native';

const LoadingScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.centerContent}>
        <Image source={require('../../assets/brand/destino-mark.png')} style={styles.mark} />
        <ActivityIndicator size="large" color="#0F3D5E" />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>DestIno · © 2026</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mark: {
    width: 96,
    height: 96,
    marginBottom: 24,
  },
  loadingText: {
    fontSize: 16,
    color: '#374151',
    marginTop: 12,
    fontFamily: 'Inter',
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#9CA3AF',
    fontFamily: 'Inter',
  },
});

export default LoadingScreen;
