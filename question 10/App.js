import { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { FlatList, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => response.json())
      .then(setUsers)
      .catch(() => {});
  }, []);

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <Text style={styles.title}>Student directory</Text>
      <FlatList
        data={users}
        keyExtractor={(user) => String(user.id)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.detail}>{item.email}</Text>
            <Text style={styles.detail}>{item.company.name}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 20,
    paddingTop: 65,
    backgroundColor: '#f1f5f9',
  },
  title: {
    marginBottom: 16,
    color: '#122033',
    fontSize: 30,
    fontWeight: '800',
  },
  card: {
    marginBottom: 10,
    padding: 16,
    borderRadius: 14,
    backgroundColor: '#ffffff',
  },
  name: {
    color: '#122033',
    fontSize: 17,
    fontWeight: '700',
  },
  detail: {
    marginTop: 4,
    color: '#64748b',
  },
});