import React, { useRef, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Animated, TouchableOpacity, Image } from 'react-native';

export default function App() {
  // 1. Create and manage animated value (initial opacity 0 = invisible)
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // Function to start the fade-in animation
  const fadeIn = () => {
    // Reset to 0 before starting animation
    fadeAnim.setValue(0);

    // 2. Animated.timing() smoothly interpolates from 0 to 1 over 2000ms (2 seconds)
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 2000,
      useNativeDriver: true, // Native driver for smooth performance
    }).start();
  };

  // 3. Automatically trigger animation on component mount
  useEffect(() => {
    fadeIn();
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* Practical Header Badge */}
      <View style={styles.badge}>
        <Text style={styles.badgeText}>PRACTICAL NO. 6</Text>
      </View>

      <Text style={styles.screenSubtitle}>Animated API - Fade-In Effect</Text>

      {/* Animated Card demonstrating fade-in via opacity */}
      <Animated.View style={[styles.card, { opacity: fadeAnim }]}>
        {/* React Native Logo */}
        <Image
          source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
          style={styles.logo}
          resizeMode="contain"
        />

        {/* Expected Output Text */}
        <Text style={styles.welcomeText}>Welcome to React Native!</Text>

        <Text style={styles.descriptionText}>
          Smoothly faded in over 2000ms (2 seconds) using Animated.timing()
        </Text>
      </Animated.View>

      {/* Replay Button to test multiple times */}
      <TouchableOpacity style={styles.replayButton} onPress={fadeIn}>
        <Text style={styles.replayButtonText}>Replay Fade-In (2s)</Text>
      </TouchableOpacity>

      {/* Concepts & Working Info Card */}
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Animation Parameters:</Text>
        <Text style={styles.infoItem}>
          • <Text style={styles.bold}>Animated.Value(0):</Text> Initial opacity (invisible).
        </Text>
        <Text style={styles.infoItem}>
          • <Text style={styles.bold}>toValue: 1:</Text> Target opacity (fully visible).
        </Text>
        <Text style={styles.infoItem}>
          • <Text style={styles.bold}>duration: 2000:</Text> 2000 milliseconds (2 seconds).
        </Text>
        <Text style={styles.infoItem}>
          • <Text style={styles.bold}>useNativeDriver: true:</Text> GPU hardware acceleration.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F4F8',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  badge: {
    backgroundColor: '#E0F2FE',
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#BAE6FD',
  },
  badgeText: {
    color: '#0284C7',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
  },
  screenSubtitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#475569',
    marginBottom: 24,
  },
  card: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    paddingVertical: 36,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 20,
  },
  logo: {
    width: 90,
    height: 90,
    marginBottom: 20,
  },
  welcomeText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0F172A',
    textAlign: 'center',
    marginBottom: 8,
  },
  descriptionText: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 18,
  },
  replayButton: {
    backgroundColor: '#0284C7',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    shadowColor: '#0284C7',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: 20,
  },
  replayButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  infoCard: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  infoTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  infoItem: {
    fontSize: 12,
    color: '#475569',
    lineHeight: 18,
    marginBottom: 4,
  },
  bold: {
    fontWeight: '700',
    color: '#0F172A',
  },
});




