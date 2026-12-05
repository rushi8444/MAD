import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, TouchableOpacity } from 'react-native';

// =============================================================
// 1. PROPS DEMONSTRATION
// Child component that receives student's name through props
// =============================================================
const Student = (props) => {
  return (
    <View style={styles.welcomeContainer}>
      <Text style={styles.welcomeText}>Welcome, {props.name}!</Text>
    </View>
  );
};

// =============================================================
// MAIN APP COMPONENT (Parent)
// Demonstrates State (useState) and Event Handling (onPress)
// =============================================================
export default function App() {
  // 2. STATE MANAGEMENT: useState() hook creates 'count' state variable initialized to 0
  const [count, setCount] = useState(0);

  // 3. EVENT HANDLING: function called when the button is clicked
  const handlePress = () => {
    setCount((prevCount) => prevCount + 1);
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* Practical Header Badge */}
      <View style={styles.badge}>
        <Text style={styles.badgeText}>PRACTICAL NO. 2</Text>
      </View>

      <Text style={styles.screenTitle}>Props, State & Event Handling</Text>

      {/* Main Interactive Card */}
      <View style={styles.card}>
        {/* Child component receives data through props */}
        <Student name="React Native Student" />

        {/* Displaying dynamic state */}
        <View style={styles.counterBox}>
          <Text style={styles.counterLabel}>Button pressed:</Text>
          <Text style={styles.counterValue}>{count}</Text>
          <Text style={styles.counterTimes}>times</Text>
        </View>

        {/* Expected output exact format */}
        <Text style={styles.summaryText}>
          Button pressed: <Text style={styles.boldText}>{count}</Text> times
        </Text>

        {/* Event Handling via Button component */}
        <View style={styles.buttonContainer}>
          <Button
            title="Click Me"
            onPress={handlePress}
            color="#0284C7"
          />
        </View>

        {/* Reset button */}
        {count > 0 && (
          <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
            <Text style={styles.resetButtonText}>Reset Counter</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Explanation / Concept Card */}
      <View style={styles.conceptsCard}>
        <Text style={styles.conceptsTitle}>Concepts Used:</Text>
        <Text style={styles.conceptItem}>
          • <Text style={styles.conceptLabel}>Props:</Text> Passed data from App to {'<Student name="..." />'}
        </Text>
        <Text style={styles.conceptItem}>
          • <Text style={styles.conceptLabel}>State:</Text> count initialized to 0 using useState()
        </Text>
        <Text style={styles.conceptItem}>
          • <Text style={styles.conceptLabel}>Event:</Text> onPress triggers handlePress() to update state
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
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#BAE6FD',
  },
  badgeText: {
    color: '#0284C7',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
  },
  screenTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 20,
  },
  card: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    paddingVertical: 32,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    // Shadow for iOS
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    // Elevation for Android
    elevation: 4,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  welcomeContainer: {
    marginBottom: 20,
    backgroundColor: '#F8FAFC',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    width: '100%',
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
    textAlign: 'center',
  },
  counterBox: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F0FDF4',
    borderColor: '#BBF7D0',
    borderWidth: 1,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 24,
    marginBottom: 14,
    width: '100%',
  },
  counterLabel: {
    fontSize: 13,
    color: '#15803D',
    fontWeight: '500',
  },
  counterValue: {
    fontSize: 38,
    fontWeight: 'bold',
    color: '#166534',
    marginVertical: 4,
  },
  counterTimes: {
    fontSize: 13,
    color: '#15803D',
    fontWeight: '500',
  },
  summaryText: {
    fontSize: 14,
    color: '#475569',
    marginBottom: 20,
  },
  boldText: {
    fontWeight: 'bold',
    color: '#0F172A',
  },
  buttonContainer: {
    width: '100%',
    borderRadius: 10,
    overflow: 'hidden',
  },
  resetButton: {
    marginTop: 14,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  resetButtonText: {
    color: '#EF4444',
    fontSize: 13,
    fontWeight: '600',
  },
  conceptsCard: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  conceptsTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  conceptItem: {
    fontSize: 12,
    color: '#475569',
    lineHeight: 18,
    marginBottom: 4,
  },
  conceptLabel: {
    fontWeight: '700',
    color: '#0284C7',
  },
});


