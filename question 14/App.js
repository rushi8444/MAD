import { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=20')
      .then((response) => {
        if (!response.ok) {
          throw new Error('The server returned an error.');
        }
        return response.json();
      })
      .then(setPosts)
      .catch((requestError) => {
        setError(requestError.message || 'Could not load posts.');
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <Text style={styles.title}>Latest posts</Text>
      {loading ? (
        <ActivityIndicator
          color="#2563eb"
          size="large"
          style={styles.loader}
        />
      ) : error ? (
        <Text style={styles.error}>Unable to load posts: {error}</Text>
      ) : (
        <FlatList
          data={posts}
          keyExtractor={(post) => String(post.id)}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.postNumber}>POST {item.id}</Text>
              <Text style={styles.postTitle}>{item.title}</Text>
            </View>
          )}
        />
      )}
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
  loader: {
    marginTop: 32,
  },
  error: {
    marginTop: 20,
    padding: 16,
    borderRadius: 12,
    color: '#b91c1c',
    backgroundColor: '#fee2e2',
  },
  card: {
    marginBottom: 10,
    padding: 16,
    borderRadius: 14,
    backgroundColor: '#ffffff',
  },
  postNumber: {
    color: '#2563eb',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  postTitle: {
    marginTop: 6,
    color: '#122033',
    fontSize: 16,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
});