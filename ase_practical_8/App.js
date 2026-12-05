import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  const [inputText, setInputText] = useState('');
  const [savedName, setSavedName] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  // 1. setItem(): Stores user preference into AsyncStorage
  const handleSave = async () => {
    if (!inputText.trim()) {
      setStatusMessage('Please enter a name first.');
      return;
    }
    try {
      await AsyncStorage.setItem('username', inputText.trim());
      setSavedName(inputText.trim());
      setStatusMessage('Preference saved successfully!');
    } catch (error) {
      setStatusMessage('Failed to save preference.');
    }
  };

  // 2. getItem(): Retrieves stored user preference from AsyncStorage
  const handleRetrieve = async () => {
    try {
      const value = await AsyncStorage.getItem('username');
      if (value !== null) {
        setSavedName(value);
        setInputText(value);
        setStatusMessage('Preference retrieved successfully!');
      } else {
        setSavedName('');
        setStatusMessage('No saved preference found.');
      }
    } catch (error) {
      setStatusMessage('Failed to retrieve preference.');
    }
  };

  // 3. removeItem(): Deletes stored user preference from AsyncStorage
  const handleDelete = async () => {
    try {
      await AsyncStorage.removeItem('username');
      setSavedName('');
      setInputText('');
      setStatusMessage('Preference deleted successfully!');
    } catch (error) {
      setStatusMessage('Failed to delete preference.');
    }
  };

  // Automatically check for stored preference on app startup
  useEffect(() => {
    handleRetrieve();
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* Practical Header Badge */}
      <View style={styles.badge}>
        <Text style={styles.badgeText}>PRACTICAL NO. 8</Text>
      </View>

      {/* Main Preferences Card */}
      <View style={styles.card}>
        {/* Title */}
        <Text style={styles.title}>User Preferences</Text>

        {/* Input Field */}
        <TextInput
          style={styles.textInput}
          placeholder="Enter your name"
          placeholderTextColor="#94A3B8"
          value={inputText}
          onChangeText={setInputText}
        />

        {/* Save Preference Button */}
        <TouchableOpacity style={[styles.btn, styles.btnSave]} onPress={handleSave}>
          <Text style={styles.btnText}>Save Preference</Text>
        </TouchableOpacity>

        {/* Retrieve Preference Button */}
        <TouchableOpacity style={[styles.btn, styles.btnRetrieve]} onPress={handleRetrieve}>
          <Text style={styles.btnText}>Retrieve Preference</Text>
        </TouchableOpacity>

        {/* Delete Preference Button */}
        <TouchableOpacity style={[styles.btn, styles.btnDelete]} onPress={handleDelete}>
          <Text style={styles.btnText}>Delete Preference</Text>
        </TouchableOpacity>

        {/* Output Display */}
        <View style={styles.outputBox}>
          <Text style={styles.outputLabel}>Saved Preference:</Text>
          <Text style={styles.savedNameText}>
            Saved Name: <Text style={styles.savedNameValue}>{savedName || '(None)'}</Text>
          </Text>
          {statusMessage ? (
            <Text style={styles.statusText}>{statusMessage}</Text>
          ) : null}
        </View>
      </View>

      {/* Theory & Concepts Card */}
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>AsyncStorage Methods Used:</Text>
        <Text style={styles.infoItem}>
          • <Text style={styles.codeText}>setItem('username', value):</Text> Stores locally.
        </Text>
        <Text style={styles.infoItem}>
          • <Text style={styles.codeText}>getItem('username'):</Text> Retrieves stored value.
        </Text>
        <Text style={styles.infoItem}>
          • <Text style={styles.codeText}>removeItem('username'):</Text> Removes entry from storage.
        </Text>
      </View>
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
    marginBottom: 16,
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
    paddingVertical: 32,
    paddingHorizontal: 24,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 20,
    textAlign: 'center',
  },
  textInput: {
    width: '100%',
    height: 48,
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 15,
    color: '#0F172A',
    backgroundColor: '#F8FAFC',
    marginBottom: 16,
  },
  btn: {
    width: '100%',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  btnSave: {
    backgroundColor: '#0284C7',
  },
  btnRetrieve: {
    backgroundColor: '#10B981',
  },
  btnDelete: {
    backgroundColor: '#EF4444',
  },
  btnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  outputBox: {
    marginTop: 14,
    padding: 14,
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
  },
  outputLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#64748B',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  savedNameText: {
    fontSize: 16,
    color: '#1E293B',
    fontWeight: '600',
    marginBottom: 4,
  },
  savedNameValue: {
    color: '#0284C7',
    fontWeight: 'bold',
  },
  statusText: {
    fontSize: 12,
    color: '#059669',
    marginTop: 4,
    textAlign: 'center',
  },
  infoCard: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  infoTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  infoItem: {
    fontSize: 12,
    color: '#475569',
    lineHeight: 18,
    marginBottom: 4,
  },
  codeText: {
    fontFamily: 'monospace',
    color: '#0284C7',
    fontWeight: '600',
  },
});




