import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Platform, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Import your screens here
import SimpleHomeScreen from './screens/SimpleHomeScreen';
import SimpleWriterScreen from './screens/SimpleWriterScreen';
import SimpleProfileScreen from './screens/SimpleProfileScreen';
import SimpleSettingsScreen from './screens/SimpleSettingsScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: [
          styles.headerBase,
          Platform.OS === 'web' ? styles.headerWeb : styles.headerNative,
        ],
        headerTitleStyle: styles.headerTitle,
        tabBarStyle: [
          styles.tabBarBase,
          Platform.OS === 'web' ? styles.tabBarWeb : styles.tabBarNative,
        ],
        tabBarActiveTintColor: '#667eea',
        tabBarInactiveTintColor: '#a0aec0',
        tabBarShowLabel: true,
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
          marginTop: 4,
        },
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={SimpleHomeScreen} 
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
          headerShown: false,
        }}
      />
      <Tab.Screen 
        name="Profile" 
        component={SimpleProfileScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" size={size} color={color} />
          ),
          headerShown: false,
        }}
      />
      <Tab.Screen 
        name="Settings" 
        component={SimpleSettingsScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="settings-outline" size={size} color={color} />
          ),
          headerShown: false,
        }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: [
            styles.headerBase,
            Platform.OS === 'web' ? styles.headerWeb : styles.headerNative,
          ],
          headerTitleStyle: styles.headerTitle,
        }}
      >
        <Stack.Screen 
          name="Main" 
          component={TabNavigator}
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Writer" 
          component={SimpleWriterScreen}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  headerBase: {
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e1e1e1',
  },
  // New boxShadow syntax for web (SDK 53 compatible)
  headerWeb: {
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
  },
  // Native shadow properties (still supported on native platforms)
  headerNative: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 4, // Android
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  tabBarBase: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderTopWidth: 0,
    paddingBottom: Platform.OS === 'ios' ? 20 : 5,
    paddingTop: 10,
    height: Platform.OS === 'ios' ? 90 : 60,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    position: 'absolute',
  },
  // Enhanced shadow for modern look
  tabBarWeb: {
    boxShadow: '0 -10px 30px rgba(0, 0, 0, 0.1)',
  },
  tabBarNative: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -5,
    },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 20,
  },
});