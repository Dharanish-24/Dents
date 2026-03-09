import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Alert, Image, ScrollView, Platform } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function ScanScreen({ navigation }) {
  const [permission, requestPermission] = useCameraPermissions();
  const [steps, setSteps] = useState([
    { id: 1, label: 'Front Teeth', image: null },
    { id: 2, label: 'Left Side Teeth', image: null },
    { id: 3, label: 'Right Side Teeth', image: null }
  ]);
  const [scanning, setScanning] = useState(false);

  const handleScan = async () => {
    
    // Validate if any image is taken/uploaded
    const uploadedImages = steps.filter(s => s.image).map(s => s.image);
    if (uploadedImages.length === 0) {
        Alert.alert("Missing Images", "Please upload at least one image to proceed with the scan.");
        return;
    }

    setScanning(true);
    
    try {
        const formData = new FormData();
        
        // Match steps 1, 2, 3 to their expected FastAPI fields
        const frontImg = steps.find(s => s.id === 1)?.image;
        const leftImg = steps.find(s => s.id === 2)?.image;
        const rightImg = steps.find(s => s.id === 3)?.image;

        const appendImage = async (uri, name) => {
            if (!uri) return;
            const response = await fetch(uri);
            const blob = await response.blob();
            formData.append(name, blob, `${name}.jpg`);
        };

        await appendImage(frontImg, 'front');
        await appendImage(leftImg, 'left');
        await appendImage(rightImg, 'right');

        // Use IP instead of localhost if running on physical device, adjust if needed
        const apiUrl = Platform.OS === 'web' ? 'http://localhost:8000/scan' : 'http://172.16.7.35:8000/scan';
        
        const response = await fetch(apiUrl, {
            method: 'POST',
            body: formData,
            headers: {
                // Content-Type is set automatically by fetch when using FormData
            },
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        const analysisResult = data.analysis;
        const analysisBoxes = data.boxes;

        setScanning(false);
        navigation.navigate('Results', {
            images: uploadedImages,
            analysis: analysisResult,
            boxes: analysisBoxes
        });

    } catch (error) {
        setScanning(false);
        console.error("Scan Error:", error);
        Alert.alert("Error", "Could not connect to the AI model server. Make sure it is running.");
    }
  };

  const pickImage = async (stepId) => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setSteps(steps.map(step => 
        step.id === stepId ? { ...step, image: result.assets[0].uri } : step
      ));
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Scan Teeth</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        <View style={styles.cameraContainer}>
          {(permission && permission.granted) ? (
            <CameraView style={styles.camera} facing="back">
              <View style={styles.overlay}>
                <Ionicons name="scan-outline" size={200} color="rgba(255,255,255,0.5)" />
              </View>
            </CameraView>
          ) : (
            <View style={styles.permissionContainer}>
              <Ionicons name="camera-outline" size={60} color="#555" style={{ marginBottom: 15 }} />
              <Text style={styles.permissionText}>We need your permission to use the camera</Text>
              <TouchableOpacity style={styles.btn} onPress={requestPermission}>
                <Text style={styles.btnText}>Grant Permission</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        <View style={styles.checklistContainer}>
          <Text style={styles.checklistTitle}>Input Images (Top to Upload)</Text>
          {steps.map(step => (
            <TouchableOpacity 
              key={step.id} 
              style={styles.checklistItem}
              onPress={() => pickImage(step.id)}
            >
              {step.image ? (
                <Image source={{ uri: step.image }} style={styles.uploadedThumbnail} />
              ) : (
                <View style={styles.checkbox}>
                  <Ionicons name="image-outline" size={16} color="#BDBDBD" />
                </View>
              )}
              <Text style={styles.checklistText}>{step.label}</Text>
              
              {step.image && (
                <Ionicons name="checkmark-circle" size={24} color="#4CAF50" style={{ marginLeft: 'auto' }} />
              )}
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity onPress={handleScan} disabled={scanning} style={styles.scanButtonWrapper}>
          <LinearGradient
            colors={['#56CCF2', '#2F80ED']}
            style={styles.scanButton}
          >
            {scanning ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <Text style={styles.scanButtonText}>Scan Now</Text>
            )}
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
  btn: {
    backgroundColor: '#2F80ED',
    padding: 15,
    borderRadius: 10,
    paddingHorizontal: 30,
  },
  btnText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    padding: 20,
  },
  permissionText: {
    textAlign: 'center', 
    color: '#555', 
    marginBottom: 20,
    fontSize: 16,
    fontWeight: 'bold',
  },
  cameraContainer: {
    height: 300,
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 10,
    borderRadius: 30,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 5,
    backgroundColor: '#000'
  },
  camera: {
    flex: 1,
  },
  closeImageButton: {
    position: 'absolute',
    top: 15,
    right: 15,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 20,
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 30,
    marginBottom: 15,
    paddingVertical: 10,
    backgroundColor: '#E8F0FE',
    borderRadius: 15,
  },
  uploadButtonText: {
    color: '#2F80ED',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  checklistContainer: {
    paddingHorizontal: 30,
    marginTop: 10,
  },
  checklistTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  checklistItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    backgroundColor: '#FFF',
    padding: 10,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  checkbox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
    backgroundColor: '#F5F5F5'
  },
  uploadedThumbnail: {
    width: 40,
    height: 40,
    borderRadius: 10,
    marginRight: 15,
  },
  checklistText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500'
  },
  scanButtonWrapper: {
    marginHorizontal: 30,
    marginTop: 20,
  },
  scanButton: {
    paddingVertical: 18,
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: '#2F80ED',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 3,
  },
  scanButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  }
});
