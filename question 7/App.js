import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

const Tab = createBottomTabNavigator();

function Page({ title, copy }) {
  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <Text style={styles.eyebrow}>STUDENT PORTAL</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.copy}>{copy}</Text>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: '#2563eb',
        }}
      >
        <Tab.Screen name="Home">
          {() => (
            <Page
              title="Welcome"
              copy="Your classes and campus updates appear here."
            />
          )}
        </Tab.Screen>
        <Tab.Screen name="Courses">
          {() => (
            <Page
              title="My courses"
              copy="Browse your current semester courses."
            />
          )}
        </Tab.Screen>
        <Tab.Screen name="Profile">
          {() => (
            <Page
              title="Profile"
              copy="Manage your student details."
            />
          )}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    padding: 28,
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
    fontSize: 32,
    fontWeight: '800',
  },
  copy: {
    marginTop: 12,
    color: '#64748b',
    fontSize: 17,
    lineHeight: 25,
  },
});