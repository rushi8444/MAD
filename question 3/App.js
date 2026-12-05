import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [attendance, setAttendance] = useState(12);

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <Text style={styles.eyebrow}>ATTENDANCE</Text>
      <Text style={styles.title}>Aarav Sharma</Text>
      <Text style={styles.subtitle}>Classes attended this semester</Text>
      <View style={styles.card}>
        <Text style={styles.count}>{attendance}</Text>
        <Text style={styles.subtitle}>of 20 classes</Text>
      </View>
      <Pressable
        accessibilityRole="button"
        onPress={() => setAttendance((count) => count + 1)}
        style={styles.button}
      >
        <Text style={styles.buttonText}>Mark present</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#f1f5f9',
  },
  eyebrow: {
    color: '#64748b',
    fontWeight: '700',
    letterSpacing: 2,
  },
  title: {
    marginTop: 10,
    color: '#122033',
    fontSize: 28,
    fontWeight: '800',
  },
  subtitle: {
    marginTop: 8,
    color: '#64748b',
  },
  card: {
    alignItems: 'center',
    width: '100%',
    marginVertical: 26,
    padding: 30,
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
    padding: 16,
    borderRadius: 14,
    backgroundColor: '#2563eb',
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '700',
  },
});