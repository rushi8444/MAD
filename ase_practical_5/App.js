import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';

export default function App() {
  const [direction, setDirection] = useState('row');

  const toggleDirection = () => {
    setDirection((prev) => (prev === 'row' ? 'column' : 'row'));
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Practical Header Badge */}
        <View style={styles.badgeContainer}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>PRACTICAL NO. 5</Text>
          </View>
        </View>

        {/* Expected Title */}
        <Text style={styles.mainHeading}>Responsive Flexbox Layout</Text>

        {/* 1. ROW LAYOUT & GAP (flexDirection: 'row', justifyContent: 'space-between') */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>1. Horizontal Row & Spacing (gap / space-between)</Text>
          <View style={styles.rowContainer}>
            <View style={[styles.box, styles.boxBlue]}>
              <Text style={styles.boxText}>Box 1</Text>
            </View>
            <View style={[styles.box, styles.boxGreen]}>
              <Text style={styles.boxText}>Box 2</Text>
            </View>
            <View style={[styles.box, styles.boxOrange]}>
              <Text style={styles.boxText}>Box 3</Text>
            </View>
          </View>
        </View>

        {/* 2. PROPORTIONAL FLEX DISTRIBUTION (flex: 1 vs flex: 2) */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>2. Proportional Sizing (flex: 1 vs flex: 2)</Text>
          <View style={styles.flexRatioContainer}>
            <View style={[styles.ratioBox, styles.ratioBox1]}>
              <Text style={styles.boxText}>flex: 1 (33%)</Text>
            </View>
            <View style={[styles.ratioBox, styles.ratioBox2]}>
              <Text style={styles.boxText}>flex: 2 (67%)</Text>
            </View>
          </View>
        </View>

        {/* 3. ALIGNMENT (justifyContent: 'center', alignItems: 'center') */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>3. Alignment (justifyContent & alignItems)</Text>
          <View style={styles.alignmentBox}>
            <View style={styles.centeredPill}>
              <Text style={styles.centeredPillText}>Centered along Main & Cross Axis</Text>
            </View>
          </View>
        </View>

        {/* 4. DYNAMIC TOGGLE (Interactive flexDirection demonstration) */}
        <View style={styles.sectionCard}>
          <View style={styles.toggleHeader}>
            <Text style={styles.sectionTitle}>4. Interactive Direction Switch</Text>
            <TouchableOpacity style={styles.toggleButton} onPress={toggleDirection}>
              <Text style={styles.toggleButtonText}>Switch to {direction === 'row' ? 'column' : 'row'}</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.directionStatus}>
            Current <Text style={styles.boldText}>flexDirection</Text>: <Text style={styles.activeValue}>{direction}</Text>
          </Text>
          <View style={[styles.dynamicContainer, { flexDirection: direction }]}>
            <View style={[styles.dynamicItem, styles.bgSky]}>
              <Text style={styles.dynamicItemText}>Item A</Text>
            </View>
            <View style={[styles.dynamicItem, styles.bgIndigo]}>
              <Text style={styles.dynamicItemText}>Item B</Text>
            </View>
            <View style={[styles.dynamicItem, styles.bgPurple]}>
              <Text style={styles.dynamicItemText}>Item C</Text>
            </View>
          </View>
        </View>

        {/* BOTTOM FOOTER AS REQUIRED BY EXPECTED OUTPUT */}
        <View style={styles.footerContainer}>
          <Text style={styles.footerTitle}>Layout adjusts according to screen size</Text>
          <Text style={styles.footerSubtitle}>
            The elements are properly aligned and spaced using Flexbox properties.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  scrollContent: {
    paddingVertical: 40,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  badgeContainer: {
    alignItems: 'center',
    marginBottom: 8,
  },
  badge: {
    backgroundColor: '#E0F2FE',
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#BAE6FD',
  },
  badgeText: {
    color: '#0284C7',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
  },
  mainHeading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0F172A',
    textAlign: 'center',
    marginBottom: 20,
  },
  sectionCard: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#334155',
    marginBottom: 12,
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  box: {
    flex: 1,
    height: 60,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxBlue: {
    backgroundColor: '#38BDF8',
  },
  boxGreen: {
    backgroundColor: '#34D399',
  },
  boxOrange: {
    backgroundColor: '#FB923C',
  },
  boxText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 12,
  },
  flexRatioContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  ratioBox: {
    height: 50,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ratioBox1: {
    flex: 1,
    backgroundColor: '#6366F1',
  },
  ratioBox2: {
    flex: 2,
    backgroundColor: '#8B5CF6',
  },
  alignmentBox: {
    height: 90,
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
  },
  centeredPill: {
    backgroundColor: '#0284C7',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  centeredPillText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  toggleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  toggleButton: {
    backgroundColor: '#0F172A',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  toggleButtonText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
  },
  directionStatus: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 10,
  },
  boldText: {
    fontWeight: 'bold',
  },
  activeValue: {
    color: '#0284C7',
    fontWeight: 'bold',
  },
  dynamicContainer: {
    gap: 8,
    backgroundColor: '#F8FAFC',
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  dynamicItem: {
    flex: 1,
    minHeight: 40,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  bgSky: {
    backgroundColor: '#0EA5E9',
  },
  bgIndigo: {
    backgroundColor: '#6366F1',
  },
  bgPurple: {
    backgroundColor: '#A855F7',
  },
  dynamicItemText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 12,
  },
  footerContainer: {
    width: '100%',
    maxWidth: 380,
    marginTop: 8,
    padding: 18,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    alignItems: 'center',
  },
  footerTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
    textAlign: 'center',
    marginBottom: 4,
  },
  footerSubtitle: {
    fontSize: 12,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 18,
  },
});




