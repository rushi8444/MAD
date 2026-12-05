import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* Practical Header Badge */}
      <View style={styles.badge}>
        <Text style={styles.badgeText}>PRACTICAL NO. 1</Text>
      </View>

      {/* Card Container for Elements */}
      <View style={styles.card}>
        {/* React Native Logo Image */}
        <Image
          source={{
            uri: 'https://reactnative.dev/img/tiny_logo.png',
          }}
          style={styles.logo}
          resizeMode="contain"
        />

        {/* Welcome Message */}
        <Text style={styles.title}>Welcome to React Native!</Text>

        {/* Subtitle */}
        <Text style={styles.subtitle}>Learn and Build Mobile Applications</Text>
      </View>

      {/* Footer Information */}
      <Text style={styles.footerText}>Built with Text, View & Image Components</Text>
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
    marginBottom: 20,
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
    paddingVertical: 36,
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
  logo: {
    width: 110,
    height: 110,
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E293B',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 15,
    fontWeight: '500',
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 22,
  },
  footerText: {
    marginTop: 28,
    fontSize: 12,
    color: '#94A3B8',
    textAlign: 'center',
  },
});

