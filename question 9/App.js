import { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function App() {
  const [post, setPost] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts/1')
      .then((response) => response.json())
      .then(setPost)
      .catch(() => {});
  }, []);

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <Text style={styles.eyebrow}>PUBLIC REST API</Text>
      {post ? (
        <View style={styles.card}>
          <Text style={styles.title}>{post.title}</Text>
          <Text style={styles.body}>{post.body}</Text>
          <Text style={styles.meta}>
            Post #{post.id} · User #{post.userId}
          </Text>
        </View>
      ) : (
        <ActivityIndicator size="large" color="#2563eb" />
      )}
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
    color: '#64748b',
    fontWeight: '700',
    letterSpacing: 1,
  },
  card: {
    padding: 22,
    borderRadius: 20,
    backgroundColor: '#ffffff',
  },
  title: {
    color: '#122033',
    fontSize: 22,
    fontWeight: '800',
    textTransform: 'capitalize',
  },
  body: {
    marginTop: 14,
    color: '#475569',
    fontSize: 16,
    lineHeight: 24,
  },
  meta: {
    marginTop: 20,
    color: '#2563eb',
    fontWeight: '700',
  },
});