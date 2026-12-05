import { StatusBar } from 'expo-status-bar';
import { Image, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <Text style={styles.eyebrow}>STUDENT PROFILE</Text>
      <View style={styles.card}>
        <Image
          source={{ uri: 'https://i.pravatar.cc/240?img=12' }}
          style={styles.avatar}
        />
        <Text style={styles.name}>Aarav Sharma</Text>
        <Text style={styles.program}>B.Sc. Computer Science · Year 2</Text>
        <View style={styles.detailRow}>
          <Text style={styles.label}>Student ID</Text>
          <Text style={styles.value}>CS-2026-014</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.label}>Email</Text>
          <Text style={styles.value}>aarav@example.edu</Text>
        </View>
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
    marginBottom: 16,
    color: '#52657a',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
  },
  card: {
    alignItems: 'center',
    padding: 24,
    borderRadius: 24,
    backgroundColor: '#ffffff',
  },
  avatar: {
    width: 112,
    height: 112,
    marginBottom: 16,
    borderRadius: 56,
  },
  name: {
    color: '#122033',
    fontSize: 25,
    fontWeight: '800',
  },
  program: {
    marginTop: 6,
    marginBottom: 24,
    color: '#64748b',
  },
  detailRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderTopWidth: 1,
    borderColor: '#e2e8f0',
  },
  label: {
    color: '#64748b',
  },
  value: {
    color: '#122033',
    fontWeight: '700',
  },
});