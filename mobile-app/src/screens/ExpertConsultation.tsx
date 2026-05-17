import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { User, Mail, Phone, Star } from 'lucide-react-native';

const experts = [
  {
    id: 1,
    name: 'Dr. Ahmed Al-Rashid',
    specialization: 'Date Palm Diseases',
    location: 'Riyadh',
    contact: 'ahmed@agriculture.sa',
    phone: '+966 50 123 4567',
    rating: 4.8,
    reviews: 120
  },
  {
    id: 2,
    name: 'Dr. Fatima Al-Hassan',
    specialization: 'Plant Pathology',
    location: 'Jeddah',
    contact: 'fatima@agriculture.sa',
    phone: '+966 50 987 6543',
    rating: 4.9,
    reviews: 95
  },
];

export default function ExpertConsultation() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <User size={24} color="#3B82F6" />
        <Text style={styles.title}>Agricultural Experts</Text>
      </View>
      
      <FlatList
        data={experts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.specialization}>{item.specialization}</Text>
            <Text style={styles.location}>{item.location}</Text>
            
            <View style={styles.ratingContainer}>
              <Star size={16} color="#F59E0B" fill="#F59E0B" />
              <Text style={styles.rating}>{item.rating}</Text>
              <Text style={styles.reviews}>({item.reviews} reviews)</Text>
            </View>
            
            <View style={styles.contactContainer}>
              <View style={styles.contactItem}>
                <Mail size={16} color="#6B7280" />
                <Text style={styles.contactText}>{item.contact}</Text>
              </View>
              <View style={styles.contactItem}>
                <Phone size={16} color="#6B7280" />
                <Text style={styles.contactText}>{item.phone}</Text>
              </View>
            </View>
            
            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>Request Consultation</Text>
            </TouchableOpacity>
          </View>
        )}
      />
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
  card: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  specialization: {
    fontSize: 14,
    color: '#3B82F6',
    marginBottom: 5,
  },
  location: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 10,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  rating: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 5,
  },
  reviews: {
    fontSize: 14,
    color: '#6B7280',
    marginLeft: 5,
  },
  contactContainer: {
    marginBottom: 15,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  contactText: {
    fontSize: 14,
    color: '#374151',
    marginLeft: 8,
  },
  button: {
    backgroundColor: '#3B82F6',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
