import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { FontAwesome5, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import HomeScreen from '../screens/HomeScreen';
import ScanScreen from '../screens/ScanScreen';
import ResultsScreen from '../screens/ResultsScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Placeholder components for the other tabs
const PlaceholderScreen = () => <View style={{ flex: 1, backgroundColor: '#FAFAFD' }} />;

const CustomTabBarButton = ({ children, onPress }) => (
  <TouchableOpacity
    style={{
      top: -20,
      justifyContent: 'center',
      alignItems: 'center',
      ...styles.shadow
    }}
    onPress={onPress}
  >
    <LinearGradient
      colors={['#56CCF2', '#2F80ED']}
      style={{
        width: 65,
        height: 65,
        borderRadius: 35,
        justifyContent: 'center',
        alignItems: 'center'
      }}
    >
      {children}
    </LinearGradient>
  </TouchableOpacity>
);

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          position: 'absolute',
          bottom: 20,
          left: 20,
          right: 20,
          elevation: 5,
          backgroundColor: '#ffffff',
          borderRadius: 30,
          height: 70,
          ...styles.shadow
        }
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons name="home" size={26} color={focused ? '#2F80ED' : '#A0A3B1'} />
          ),
        }}
      />
      <Tab.Screen 
        name="Articles" 
        component={PlaceholderScreen} 
        options={{
          tabBarIcon: ({ focused }) => (
            <MaterialCommunityIcons name="book-open-page-variant" size={26} color={focused ? '#2F80ED' : '#A0A3B1'} />
          ),
        }}
      />
      <Tab.Screen 
        name="Scan" 
        component={ScanScreen} 
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons name="scan" size={32} color="#ffffff" />
          ),
          tabBarButton: (props) => (
            <CustomTabBarButton {...props} />
          )
        }}
      />
      <Tab.Screen 
        name="Appointment" 
        component={PlaceholderScreen} 
        options={{
          tabBarIcon: ({ focused }) => (
            <FontAwesome5 name="calendar-alt" size={24} color={focused ? '#2F80ED' : '#A0A3B1'} />
          ),
        }}
      />
      <Tab.Screen 
        name="Profile" 
        component={PlaceholderScreen} 
        options={{
          tabBarIcon: ({ focused }) => (
            <FontAwesome5 name="user" size={24} color={focused ? '#2F80ED' : '#A0A3B1'} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Tabs" component={TabNavigator} />
      <Stack.Screen name="Results" component={ResultsScreen} />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  shadow: {
    shadowColor: '#2F80ED',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 5
  }
});
