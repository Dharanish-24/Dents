import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome5, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

const INSTRUCTION_TEXT = "Hello! Prithvi PK";

const HomeScreen = ({ navigation }) => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 100 }}>
      {/* Header */}
      <LinearGradient colors={['#2F80ED', '#56CCF2']} style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.greetingText}>Hello!</Text>
            <Text style={styles.nameText}>Prithvi PK</Text>
          </View>
          <View style={styles.avatarContainer}>
            <Image 
              source={{ uri: 'https://i.pravatar.cc/100?img=11' }} 
              style={styles.avatar} 
            />
          </View>
        </View>
      </LinearGradient>

      {/* Action Grid */}
      <View style={styles.actionGrid}>
        <TouchableOpacity style={styles.actionCard} onPress={() => navigation.navigate('Scan')}>
          <LinearGradient colors={['#e0c3fc', '#8ec5fc']} style={styles.iconBg}>
            <Ionicons name="scan" size={24} color="#5e35b1" />
          </LinearGradient>
          <Text style={styles.actionText}>AI Dental{'\n'}Check-up</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard}>
          <LinearGradient colors={['#ffd3a5', '#fd6585']} style={styles.iconBg}>
            <FontAwesome5 name="trophy" size={24} color="#e64a19" />
          </LinearGradient>
          <Text style={styles.actionText}>Challenges</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard}>
          <LinearGradient colors={['#a18cd1', '#fbc2eb']} style={styles.iconBg}>
            <MaterialCommunityIcons name="clipboard-text" size={24} color="#4a148c" />
          </LinearGradient>
          <Text style={styles.actionText}>Results</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard}>
          <LinearGradient colors={['#84fab0', '#8fd3f4']} style={styles.iconBg}>
            <FontAwesome5 name="stethoscope" size={24} color="#00695c" />
          </LinearGradient>
          <Text style={styles.actionText}>Book{'\n'}Appointment</Text>
        </TouchableOpacity>
      </View>

      {/* Products Section */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Products</Text>
        <TouchableOpacity><Text style={styles.seeAllText}>See all</Text></TouchableOpacity>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.productsScroll}>
        {[1, 2, 3].map((item, index) => (
          <View key={index} style={styles.productCard}>
            <View style={styles.productImagePlaceholder}>
              <Ionicons name="cart" size={40} color="#CFD8DC" />
            </View>
            <Text style={styles.productName}>Dental Floss</Text>
            <Text style={styles.productPrice}>$5.00</Text>
          </View>
        ))}
      </ScrollView>

      {/* Latest Appointment */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Latest Appointment</Text>
      </View>
      <View style={styles.doctorCard}>
        <Image 
          source={{ uri: 'https://i.pravatar.cc/100?img=13' }} 
          style={styles.doctorAvatar} 
        />
        <View style={styles.doctorInfo}>
          <Text style={styles.doctorName}>Dr. Sarah Jenkins</Text>
          <Text style={styles.doctorSpecialty}>Orthodontist</Text>
          <Text style={styles.appointmentTime}>Today, 10:00 AM</Text>
        </View>
        <TouchableOpacity style={styles.callButton}>
          <Ionicons name="call" size={20} color="#2F80ED" />
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFD',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 40,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greetingText: {
    fontSize: 16,
    color: '#E0E0E0',
    fontFamily: 'System',
  },
  nameText: {
    fontSize: 24,
    color: '#FFF',
    fontWeight: 'bold',
    marginTop: 5,
  },
  avatarContainer: {
    borderWidth: 2,
    borderColor: '#FFF',
    borderRadius: 25,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 10,
    marginTop: -20,
    justifyContent: 'space-between',
  },
  actionCard: {
    width: '45%',
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 20,
    marginHorizontal: 5,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
    alignItems: 'center',
  },
  iconBg: {
    width: 60,
    height: 60,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  actionText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 20,
    marginBottom: 10,
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
  },
  seeAllText: {
    fontSize: 14,
    color: '#2F80ED',
  },
  productsScroll: {
    paddingLeft: 20,
  },
  productCard: {
    backgroundColor: '#FFF',
    borderRadius: 15,
    padding: 15,
    marginRight: 15,
    width: 120,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
    alignItems: 'center',
  },
  productImagePlaceholder: {
    width: 80,
    height: 80,
    backgroundColor: '#F5F7FA',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  productName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  productPrice: {
    fontSize: 12,
    color: '#2F80ED',
    marginTop: 5,
    fontWeight: 'bold',
  },
  doctorCard: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
    marginBottom: 20,
  },
  doctorAvatar: {
    width: 60,
    height: 60,
    borderRadius: 15,
  },
  doctorInfo: {
    flex: 1,
    marginLeft: 15,
  },
  doctorName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  doctorSpecialty: {
    fontSize: 13,
    color: '#7f8c8d',
    marginTop: 3,
  },
  appointmentTime: {
    fontSize: 12,
    color: '#2F80ED',
    fontWeight: 'bold',
    marginTop: 5,
  },
  callButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E8F0FE',
    justifyContent: 'center',
    alignItems: 'center',
  }
});

export default HomeScreen;
