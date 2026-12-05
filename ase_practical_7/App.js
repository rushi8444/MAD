import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  RefreshControl,
  SafeAreaView,
} from 'react-native';

// Helper function to decode WMO Weather interpretation codes
const getWeatherDescription = (code) => {
  switch (code) {
    case 0:
      return 'Clear Sky ☀️';
    case 1:
    case 2:
    case 3:
      return 'Mainly Clear / Partly Cloudy ⛅';
    case 45:
    case 48:
      return 'Foggy 🌫️';
    case 51:
    case 53:
    case 55:
      return 'Drizzle 🌦️';
    case 61:
    case 63:
    case 65:
      return 'Rainy 🌧️';
    case 80:
    case 81:
    case 82:
      return 'Rain Showers 🌦️';
    case 95:
      return 'Thunderstorm ⛈️';
    default:
      return 'Fair Weather 🌤️';
  }
};

export default function App() {
  const [weatherItems, setWeatherItems] = useState([]);
  const [currentTemp, setCurrentTemp] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  // Fetch Pune weather data from Open-Meteo REST API
  const fetchPuneWeather = async () => {
    const startTime = Date.now();
    try {
      setError(null);

      // Open-Meteo REST API for Pune coordinates (Lat: 18.5204, Lon: 73.8567)
      const response = await fetch(
        'https://api.open-meteo.com/v1/forecast?latitude=18.5204&longitude=73.8567&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&timezone=Asia%2FKolkata'
      );

      if (!response.ok) {
        throw new Error('Failed to fetch data from Weather API');
      }

      const data = await response.json();
      const current = data.current;
      const units = data.current_units;

      setCurrentTemp(`${current.temperature_2m}${units.temperature_2m}`);

      // Prepare list items to display via FlatList
      const items = [
        {
          id: '1',
          title: 'Condition',
          value: getWeatherDescription(current.weather_code),
          icon: '🌤️',
        },
        {
          id: '2',
          title: 'Temperature',
          value: `${current.temperature_2m} ${units.temperature_2m}`,
          icon: '🌡️',
        },
        {
          id: '3',
          title: 'Feels Like',
          value: `${current.apparent_temperature} ${units.apparent_temperature}`,
          icon: '🌡️',
        },
        {
          id: '4',
          title: 'Relative Humidity',
          value: `${current.relative_humidity_2m} ${units.relative_humidity_2m}`,
          icon: '💧',
        },
        {
          id: '5',
          title: 'Wind Speed',
          value: `${current.wind_speed_10m} ${units.wind_speed_10m}`,
          icon: '💨',
        },
        {
          id: '6',
          title: 'Precipitation',
          value: `${current.precipitation} ${units.precipitation}`,
          icon: '🌧️',
        },
        {
          id: '7',
          title: 'City & Coordinates',
          value: `Pune (Lat: 18.52°N, Lon: 73.85°E)`,
          icon: '📍',
        },
        {
          id: '8',
          title: 'Timezone',
          value: `${data.timezone} (${data.timezone_abbreviation})`,
          icon: '🌐',
        },
        {
          id: '9',
          title: 'Observation Time',
          value: current.time.replace('T', ' '),
          icon: '🕒',
        },
      ];

      // Keep the loading screen for at least 2000ms (2 seconds)
      const elapsed = Date.now() - startTime;
      if (elapsed < 2000) {
        await new Promise((resolve) => setTimeout(resolve, 2000 - elapsed));
      }

      setWeatherItems(items);
    } catch (err) {
      // Ensure at least 2 seconds even on error
      const elapsed = Date.now() - startTime;
      if (elapsed < 2000) {
        await new Promise((resolve) => setTimeout(resolve, 2000 - elapsed));
      }
      setError(err.message || 'Unable to connect to Weather service');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchPuneWeather();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchPuneWeather();
  };

  // Render function for FlatList items
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.iconCircle}>
        <Text style={styles.iconEmoji}>{item.icon}</Text>
      </View>
      <View style={styles.cardTextContainer}>
        <Text style={styles.itemTitle}>{item.title}</Text>
        <Text style={styles.itemValue}>{item.value}</Text>
      </View>
    </View>
  );

  // Header component for FlatList
  const renderListHeader = () => (
    <View style={styles.headerContainer}>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>PRACTICAL NO. 7</Text>
      </View>
      <Text style={styles.cityTitle}>Pune Weather</Text>
      <Text style={styles.subTitle}>Live REST API Data (Open-Meteo)</Text>

      {/* Main Temp Card */}
      {currentTemp ? (
        <View style={styles.tempHeroCard}>
          <Text style={styles.tempHeroCity}>Pune, Maharashtra</Text>
          <Text style={styles.tempHeroText}>{currentTemp}</Text>
          <Text style={styles.tempHeroSubtitle}>Current Live Temperature</Text>
        </View>
      ) : null}

      <Text style={styles.listSectionHeader}>Weather Parameters (FlatList):</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />

      {/* Loading Screen: kept for 2 seconds */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#0284C7" />
          <Text style={styles.loadingMainText}>Fetching Pune Weather...</Text>
          <Text style={styles.loadingSubText}>Loading data from REST API (2s delay)</Text>
        </View>
      ) : error ? (
        /* Error Screen */
        <View style={styles.loadingContainer}>
          <Text style={styles.errorTitle}>Error Loading Weather</Text>
          <Text style={styles.errorSubText}>{error}</Text>
          <TouchableOpacity
            style={styles.retryButton}
            onPress={() => {
              setLoading(true);
              fetchPuneWeather();
            }}
          >
            <Text style={styles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      ) : (
        /* FlatList displaying Pune Weather Data */
        <FlatList
          data={weatherItems}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={renderListHeader}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={['#0284C7']}
            />
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F0F4F8',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  loadingMainText: {
    marginTop: 16,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  loadingSubText: {
    marginTop: 6,
    fontSize: 13,
    color: '#64748B',
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#EF4444',
    marginBottom: 6,
  },
  errorSubText: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 16,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: '#0284C7',
    paddingVertical: 10,
    paddingHorizontal: 22,
    borderRadius: 10,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 36,
    paddingBottom: 24,
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 14,
  },
  badge: {
    backgroundColor: '#E0F2FE',
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#BAE6FD',
    marginBottom: 10,
  },
  badgeText: {
    color: '#0284C7',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
  },
  cityTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#0F172A',
    textAlign: 'center',
  },
  subTitle: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 2,
    marginBottom: 14,
  },
  tempHeroCard: {
    width: '100%',
    backgroundColor: '#0284C7',
    borderRadius: 20,
    paddingVertical: 22,
    paddingHorizontal: 20,
    alignItems: 'center',
    shadowColor: '#0284C7',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 4,
    marginBottom: 16,
  },
  tempHeroCity: {
    color: '#BAE6FD',
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 4,
  },
  tempHeroText: {
    color: '#FFFFFF',
    fontSize: 48,
    fontWeight: 'bold',
  },
  tempHeroSubtitle: {
    color: '#E0F2FE',
    fontSize: 13,
    marginTop: 4,
  },
  listSectionHeader: {
    alignSelf: 'flex-start',
    fontSize: 13,
    fontWeight: '700',
    color: '#475569',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginTop: 6,
    marginBottom: 8,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F0F9FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
    borderWidth: 1,
    borderColor: '#BAE6FD',
  },
  iconEmoji: {
    fontSize: 20,
  },
  cardTextContainer: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  itemValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
});





