import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { logError } from '../utils/errorHandling';

type Props = {
  children: React.ReactNode;
};

type State = {
  hasError: boolean;
};

export default class AppErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    logError(error, {
      area: 'AppErrorBoundary',
      action: 'render',
      metadata: { componentStack: errorInfo.componentStack },
    });
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <View style={styles.container}>
        <Text style={styles.title}>Something went wrong</Text>
        <Text style={styles.message}>The app hit a problem, but you can keep going.</Text>
        <Pressable style={styles.button} onPress={() => this.setState({ hasError: false })}>
          <Text style={styles.buttonText}>Try again</Text>
        </Pressable>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#F8F3EA',
  },
  title: {
    color: '#0F3D5E',
    fontFamily: 'PoppinsBold',
    fontSize: 22,
    marginBottom: 8,
    textAlign: 'center',
  },
  message: {
    color: '#4B5563',
    fontFamily: 'Inter',
    fontSize: 15,
    marginBottom: 20,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#0F3D5E',
    borderRadius: 999,
    paddingHorizontal: 22,
    paddingVertical: 12,
  },
  buttonText: {
    color: '#FFFFFF',
    fontFamily: 'PoppinsSemi',
    fontSize: 14,
  },
});
