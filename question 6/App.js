import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [attendance, setAttendance] = useState(8);

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <Text style={styles.eyebrow}>COURSE CHECK-IN</Text>
      <Text style={styles.title}>Mobile App Development</Text>
      <Text style={styles.subtitle}>CS240 · Spring semester</Text>
      <View style={styles.card}>
        <Text style={styles.count}>{attendance}</Text>
        <Text style={styles.subtitle}>attendances recorded</Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => setAttendance((count) => count + 1)}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Record attendance</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#f1f5f9',
  },
  eyebrow: {
    color: '#2563eb',
    fontWeight: '800',
    letterSpacing: 2,
  },
  title: {
    marginTop: 12,
    color: '#122033',
    fontSize: 30,
    fontWeight: '800',
  },
  subtitle: {
    marginTop: 8,
    color: '#64748b',
  },
  card: {
    alignItems: 'center',
    marginTop: 28,
    padding: 28,
    borderRadius: 24,
    backgroundColor: '#ffffff',
  },
  count: {
    color: '#2563eb',
    fontSize: 64,
    fontWeight: '800',
  },
  button: {
    alignItems: 'center',
    width: '100%',
    marginTop: 24,
    padding: 16,
    borderRadius: 14,
    backgroundColor: '#2563eb',
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '700',
  },
});