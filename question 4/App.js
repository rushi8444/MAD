import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Button, TouchableOpacity } from 'react-native';

export default function App() {
  // State to store current text entered in TextInput
  const [name, setName] = useState('');

  // State to store confirmed text displayed after pressing Submit
  const [displayName, setDisplayName] = useState('');

  // Event handler for Button onPress
  const handleSubmit = () => {
    setDisplayName(name);
  };

  // Optional Clear handler
  const handleClear = () => {
    setName('');
    setDisplayName('');
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* Practical Header Badge */}
      <View style={styles.badge}>
        <Text style={styles.badgeText}>PRACTICAL NO. 3</Text>
      </View>

      <Text style={styles.screenSubtitle}>TextInput, Button & Event Handling</Text>

      {/* Main Form Card */}
      <View style={styles.card}>
        {/* Form Title */}
        <Text style={styles.inputLabel}>Enter Your Name</Text>

        {/* TextInput Component */}
        <TextInput
          style={styles.textInput}
          placeholder="Enter your name"
          placeholderTextColor="#94A3B8"
          value={name}
          onChangeText={setName}
        />

        {/* Submit Button */}
        <View style={styles.buttonWrapper}>
          <Button
            title="Submit"
            onPress={handleSubmit}
            color="#0284C7"
          />
        </View>

        {/* Output Section (Displayed after pressing Submit) */}
        {displayName ? (
          <View style={styles.resultContainer}>
            <Text style={styles.resultLabel}>Output:</Text>
            <Text style={styles.resultText}>
              Entered Text: <Text style={styles.resultValue}>{displayName}</Text>
            </Text>

            <TouchableOpacity style={styles.clearButton} onPress={handleClear}>
              <Text style={styles.clearButtonText}>Clear</Text>
            </TouchableOpacity>
          </View>
        ) : null}
      </View>

      {/* Concepts & Working Card */}
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Working of the Program:</Text>
        <Text style={styles.infoItem}>
          1. <Text style={styles.bold}>TextInput:</Text> User enters text in field.
        </Text>
        <Text style={styles.infoItem}>
          2. <Text style={styles.bold}>onChangeText:</Text> Dynamically updates the <Text style={styles.codeText}>name</Text> state.
        </Text>
        <Text style={styles.infoItem}>
          3. <Text style={styles.bold}>onPress:</Text> Calls <Text style={styles.codeText}>handleSubmit()</Text> on button click.
        </Text>
        <Text style={styles.infoItem}>
          4. <Text style={styles.bold}>Display:</Text> Stores in <Text style={styles.codeText}>displayName</Text> and renders on screen.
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
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#BAE6FD',
  },
  badgeText: {
    color: '#0284C7',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
  },
  screenSubtitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#475569',
    marginBottom: 20,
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
  inputLabel: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 16,
    textAlign: 'center',
  },
  textInput: {
    width: '100%',
    height: 50,
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#0F172A',
    backgroundColor: '#F8FAFC',
    marginBottom: 16,
  },
  buttonWrapper: {
    width: '100%',
    borderRadius: 10,
    overflow: 'hidden',
  },
  resultContainer: {
    marginTop: 24,
    padding: 16,
    backgroundColor: '#F0FDF4',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#BBF7D0',
    alignItems: 'center',
  },
  resultLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#166534',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  resultText: {
    fontSize: 16,
    color: '#1E293B',
    fontWeight: '500',
  },
  resultValue: {
    fontWeight: 'bold',
    color: '#15803D',
  },
  clearButton: {
    marginTop: 10,
    paddingVertical: 4,
    paddingHorizontal: 12,
  },
  clearButtonText: {
    color: '#EF4444',
    fontSize: 13,
    fontWeight: '600',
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
  bold: {
    fontWeight: '700',
    color: '#0F172A',
  },
  codeText: {
    fontFamily: 'monospace',
    color: '#0284C7',
    fontWeight: '600',
  },
});



