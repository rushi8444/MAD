import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

const courses = [
  { id: 'CS101', name: 'Programming Fundamentals', term: 'Fall · 4 credits' },
  { id: 'MA205', name: 'Discrete Mathematics', term: 'Fall · 3 credits' },
  { id: 'CS240', name: 'Mobile App Development', term: 'Spring · 4 credits' },
  { id: 'DS110', name: 'Data and Society', term: 'Spring · 3 credits' },
  { id: 'CS310', name: 'Database Systems', term: 'Spring · 3 credits' },
];

export default function App() {
  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <Text style={styles.title}>My courses</Text>
      <Text style={styles.subtitle}>{courses.length} courses this year</Text>
      <ScrollView contentContainerStyle={styles.list}>
        {courses.map((course, index) => (
          <View key={course.id} style={styles.card}>
            <Text style={styles.number}>0{index + 1}</Text>
            <View style={styles.courseInfo}>
              <Text style={styles.name}>{course.name}</Text>
              <Text style={styles.details}>
                {course.id} · {course.term}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 24,
    paddingTop: 70,
    backgroundColor: '#f1f5f9',
  },
  title: {
    color: '#122033',
    fontSize: 30,
    fontWeight: '800',
  },
  subtitle: {
    marginTop: 6,
    marginBottom: 20,
    color: '#64748b',
  },
  list: {
    paddingBottom: 24,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    padding: 17,
    borderRadius: 16,
    backgroundColor: '#ffffff',
  },
  number: {
    marginRight: 14,
    color: '#2563eb',
    fontSize: 17,
    fontWeight: '800',
  },
  courseInfo: {
    flex: 1,
  },
  name: {
    color: '#122033',
    fontWeight: '700',
  },
  details: {
    marginTop: 5,
    color: '#64748b',
  },
});