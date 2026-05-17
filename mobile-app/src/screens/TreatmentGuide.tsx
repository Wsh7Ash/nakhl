import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { BookOpen } from 'lucide-react-native';

export default function TreatmentGuide() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <BookOpen size={24} color="#3B82F6" />
        <Text style={styles.title}>Treatment Guide</Text>
      </View>
      
      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Red Weevil</Text>
          <Text style={styles.sectionText}>
            Red Weevil is the most destructive pest of date palms. Early detection is critical for saving the tree.
          </Text>
          
          <Text style={styles.subsectionTitle}>Symptoms:</Text>
          <Text style={styles.sectionText}>
            • Holes in the trunk{'\n'}
            • Oozing sap from trunk{'\n'}
            • Wilting of central fronds{'\n'}
            • Yellowing of leaves
          </Text>
          
          <Text style={styles.subsectionTitle}>Treatment:</Text>
          <Text style={styles.sectionText}>
            1. Install pheromone traps around the tree{'\n'}
            2. Inject insecticide into trunk holes{'\n'}
            3. Remove and destroy infested material{'\n'}
            4. Monitor tree weekly for 3 months
          </Text>
          
          <Text style={styles.subsectionTitle}>Prevention:</Text>
          <Text style={styles.sectionText}>
            • Regular inspection of trees{'\n'}
            • Avoid mechanical damage to trunk{'\n'}
            • Maintain good sanitation around trees
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#F3F4F6',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 12,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subsectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 5,
  },
  sectionText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#374151',
  },
});
