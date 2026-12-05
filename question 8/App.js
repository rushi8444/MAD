import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, TextInput, TouchableOpacity } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// =============================================================
// SCREEN 1: Home Screen
// Demonstrates navigation.navigate('Details', { params })
// =============================================================
function HomeScreen({ navigation }) {
  const [userName, setUserName] = useState('ABC');

  const handleNavigate = () => {
    // Passing data 'name' to Details screen
    navigation.navigate('Details', {
      name: userName || 'ABC',
    });
  };

  return (
    <View style={styles.container}>
      {/* Practical Header Badge */}
      <View style={styles.badge}>
        <Text style={styles.badgeText}>PRACTICAL NO. 4</Text>
      </View>

      {/* Screen Card */}
      <View style={styles.card}>
        <Text style={styles.screenHeading}>Home Screen</Text>
        <Text style={styles.welcomeText}>Welcome to React Native Navigation</Text>

        {/* Input to customize the name passed */}
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Name to pass as parameter:</Text>
          <TextInput
            style={styles.textInput}
            value={userName}
            onChangeText={setUserName}
            placeholder="Enter name (default: ABC)"
            placeholderTextColor="#94A3B8"
          />
        </View>

        {/* Button to navigate to Details and pass data */}
        <View style={styles.buttonWrapper}>
          <Button
            title="Go to Details"
            onPress={handleNavigate}
            color="#0284C7"
          />
        </View>
      </View>

      {/* Concept Info Card */}
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Navigation Concept:</Text>
        <Text style={styles.infoItem}>
          • Uses <Text style={styles.codeText}>navigation.navigate('Details', &#123; name &#125;)</Text>
        </Text>
        <Text style={styles.infoItem}>
          • Data is sent as an object in navigation params.
        </Text>
      </View>
    </View>
  );
}

// =============================================================
// SCREEN 2: Details Screen
// Demonstrates receiving route.params and navigation.goBack()
// =============================================================
function DetailsScreen({ navigation, route }) {
  // Extracting data passed from HomeScreen
  const { name } = route.params || { name: 'ABC' };

  return (
    <View style={styles.container}>
      {/* Screen Card */}
      <View style={styles.card}>
        <Text style={styles.screenHeading}>Details Screen</Text>

        {/* Displaying passed parameter */}
        <View style={styles.paramBox}>
          <Text style={styles.paramLabel}>Received Parameter:</Text>
          <Text style={styles.welcomeGreeting}>Welcome, {name}!</Text>
          <Text style={styles.paramMeta}>
            The value <Text style={styles.bold}>"{name}"</Text> was passed from Home Screen.
          </Text>
        </View>

        {/* Button to navigate back */}
        <View style={styles.buttonWrapper}>
          <Button
            title="Go Back"
            onPress={() => navigation.goBack()}
            color="#475569"
          />
        </View>
      </View>

      {/* Concept Info Card */}
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Parameter Retrieval:</Text>
        <Text style={styles.infoItem}>
          • Accessed via <Text style={styles.codeText}>route.params.name</Text>
        </Text>
        <Text style={styles.infoItem}>
          • <Text style={styles.codeText}>navigation.goBack()</Text> pops screen off stack.
        </Text>
      </View>
    </View>
  );
}

// =============================================================
// NAVIGATION CONTAINER & STACK NAVIGATOR SETUP
// =============================================================
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#0284C7' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: 'bold' },
          headerTitleAlign: 'center',
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'Practical 4 - Home' }}
        />
        <Stack.Screen
          name="Details"
          component={DetailsScreen}
          options={{ title: 'Practical 4 - Details' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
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
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#BAE6FD',
  },
  badgeText: {
    color: '#0284C7',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
  },
  card: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    paddingVertical: 32,
    paddingHorizontal: 24,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
  },
  screenHeading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 8,
    textAlign: 'center',
  },
  welcomeText: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 20,
  },
  inputContainer: {
    width: '100%',
    marginBottom: 18,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
    marginBottom: 6,
  },
  textInput: {
    width: '100%',
    height: 46,
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 15,
    color: '#0F172A',
    backgroundColor: '#F8FAFC',
  },
  buttonWrapper: {
    width: '100%',
    borderRadius: 10,
    overflow: 'hidden',
  },
  paramBox: {
    width: '100%',
    padding: 18,
    backgroundColor: '#F0FDF4',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#BBF7D0',
    alignItems: 'center',
    marginBottom: 22,
  },
  paramLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#166534',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  welcomeGreeting: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#15803D',
    marginBottom: 6,
    textAlign: 'center',
  },
  paramMeta: {
    fontSize: 12,
    color: '#475569',
    textAlign: 'center',
  },
  bold: {
    fontWeight: '700',
    color: '#0F172A',
  },
  infoCard: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginTop: 20,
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
  codeText: {
    fontFamily: 'monospace',
    color: '#0284C7',
    fontWeight: '600',
  },
});




