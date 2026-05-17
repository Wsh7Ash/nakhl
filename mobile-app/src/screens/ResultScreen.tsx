import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { AlertTriangle, CheckCircle, Info } from 'lucide-react-native';

interface Props {
  route: any;
}

export default function ResultScreen({ route }: Props) {
  const { imageUri } = route.params;
  
  // Simulated detection result - in production, this would come from TensorFlow Lite
  const result = {
    disease: 'red_weevil',
    confidence: 0.92,
    severity: 'critical',
    treatment: 'Apply pheromone traps and inject insecticide into trunk immediately'
  };

  const diseases = {
    red_weevil: { name: 'Red Weevil', color: '#EF4444' },
    bayoud: { name: 'Bayoud Disease', color: '#F59E0B' },
    diplodia: { name: 'Diplodia Disease', color: '#F97316' },
    healthy: { name: 'Healthy', color: '#10B981' }
  };

  const diseaseInfo = diseases[result.disease as keyof typeof diseases];

  return (
    <View style={styles.container}>
      <Image source={{ uri: imageUri }} style={styles.image} />
      
      <View style={styles.resultContainer}>
        <View style={[styles.diseaseHeader, { backgroundColor: diseaseInfo.color }]}>
          {result.severity === 'critical' ? (
            <AlertTriangle size={32} color="white" />
          ) : (
            <CheckCircle size={32} color="white" />
          )}
          <Text style={styles.diseaseName}>{diseaseInfo.name}</Text>
        </View>
        
        <View style={styles.confidenceContainer}>
          <Text style={styles.confidenceLabel}>Confidence</Text>
          <Text style={styles.confidenceValue}>{(result.confidence * 100).toFixed(0)}%</Text>
        </View>
        
        <View style={styles.treatmentContainer}>
          <Info size={24} color="#3B82F6" />
          <Text style={styles.treatmentLabel}>Treatment</Text>
          <Text style={styles.treatmentText}>{result.treatment}</Text>
        </View>
        
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>View Full Treatment Guide</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={[styles.button, styles.secondaryButton]}>
          <Text style={styles.buttonText}>Consult Expert</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  image: {
    width: '100%',
    height: '50%',
    resizeMode: 'cover',
  },
  resultContainer: {
    flex: 1,
    padding: 20,
  },
  diseaseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
  },
  diseaseName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginLeft: 12,
  },
  confidenceContainer: {
    backgroundColor: '#F3F4F6',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    alignItems: 'center',
  },
  confidenceLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  confidenceValue: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#333',
  },
  treatmentContainer: {
    backgroundColor: '#EFF6FF',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
  },
  treatmentLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E40AF',
    marginTop: 10,
    marginBottom: 5,
  },
  treatmentText: {
    fontSize: 14,
    color: '#1E3A8A',
    lineHeight: 20,
  },
  button: {
    backgroundColor: '#3B82F6',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  secondaryButton: {
    backgroundColor: '#10B981',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
