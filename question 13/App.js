import { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { FlatList, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=20')
      .then((response) => response.json())
      .then(setPosts)
      .catch(() => {});
  }, []);

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <Text style={styles.title}>Post titles</Text>
      <FlatList
        data={posts}
        keyExtractor={(post) => String(post.id)}
        renderItem={({ item, index }) => (
          <View style={styles.row}>
            <Text style={styles.index}>
              {String(index + 1).padStart(2, '0')}
            </Text>
            <Text style={styles.postTitle}>{item.title}</Text>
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
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 9,
    padding: 14,
    borderRadius: 14,
    backgroundColor: '#ffffff',
  },
  index: {
    marginRight: 12,
    color: '#2563eb',
    fontWeight: '800',
  },
  postTitle: {
    flex: 1,
    color: '#122033',
    fontWeight: '600',
    textTransform: 'capitalize',
  },
});