import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function ResultsScreen({ route, navigation }) {
  const { images, analysis, boxes } = route.params || {};

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>AI Analysis Results</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        <View style={styles.resultCard}>
            <View style={styles.iconContainer}>
                <Ionicons name="medical" size={40} color="#2F80ED" />
            </View>
            <Text style={styles.resultTitle}>Checkup Complete</Text>
            <Text style={styles.analysisText}>{analysis || "No issues detected. Your teeth look incredibly healthy!"}</Text>
        </View>

        <Text style={styles.sectionTitle}>Images Analyzed</Text>
        <View style={styles.imagesGrid}>
          {images && images.map((imgUrl, index) => {
             const label = index === 0 ? "Front" : index === 1 ? "Left" : "Right";
             const imageBoxes = boxes ? boxes[label] : [];
                 
             return (
                 <View key={index} style={styles.imageWrapper}>
                     <View style={styles.thumbnailContainer}>
                         <Image source={{ uri: imgUrl }} style={styles.thumbnail} />
                         {imageBoxes && imageBoxes.map((box, bIdx) => (
                             <View key={`box-${bIdx}`} style={[styles.boundingBox, {
                                 left: `${box.x * 100}%`,
                                 top: `${box.y * 100}%`,
                                 width: `${box.w * 100}%`,
                                 height: `${box.h * 100}%`,
                             }]}>
                                 <Text style={styles.boxLabel}>{box.label}</Text>
                             </View>
                         ))}
                     </View>
                     <Text style={styles.imageLabel}>{label}</Text>
                 </View>
             );
          })}
          {(!images || images.length === 0) && (
             <Text style={styles.noImagesText}>No images were provided.</Text>
          )}
        </View>

        <TouchableOpacity onPress={() => navigation.navigate('Appointment')} style={styles.appointmentButtonWrapper}>
          <LinearGradient
            colors={['#56CCF2', '#2F80ED']}
            style={styles.appointmentButton}
          >
            <Text style={styles.appointmentButtonText}>Book Dentist Appointment</Text>
          </LinearGradient>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFD',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0'
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 15,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100,
  },
  resultCard: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    shadowColor: '#2F80ED',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 5,
    marginBottom: 30,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E8F0FE',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  resultTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  analysisText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'left',
    lineHeight: 24,
    alignSelf: 'flex-start',
    width: '100%'
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    marginLeft: 5,
  },
  imagesGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  imageWrapper: {
    width: '30%',
    alignItems: 'center',
  },
  thumbnailContainer: {
    width: '100%',
    aspectRatio: 1,
    marginBottom: 8,
    position: 'relative'
  },
  thumbnail: {
    width: '100%',
    height: '100%',
    borderRadius: 15,
    backgroundColor: '#E0E0E0',
  },
  boundingBox: {
    position: 'absolute',
    borderWidth: 2,
    borderColor: '#FF3B30',
    borderRadius: 4,
    backgroundColor: 'rgba(255, 59, 48, 0.2)',
    justifyContent: 'flex-start',
  },
  boxLabel: {
    color: '#FFF',
    backgroundColor: '#FF3B30',
    fontSize: 8,
    fontWeight: 'bold',
    paddingHorizontal: 3,
    position: 'absolute',
    top: -12,
    left: -2,
    overflow: 'hidden',
    borderRadius: 2
  },
  imageLabel: {
    fontSize: 14,
    color: '#777',
    fontWeight: '600',
  },
  noImagesText: {
    fontSize: 15,
    color: '#999',
    fontStyle: 'italic',
    padding: 10,
  },
  appointmentButtonWrapper: {
    marginTop: 10,
  },
  appointmentButton: {
    paddingVertical: 18,
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: '#2F80ED',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 3,
  },
  appointmentButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  }
});
