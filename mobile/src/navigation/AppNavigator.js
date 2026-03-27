/**
 * AppNavigator.js – Central navigation configuration.
 *
 * Stack:
 *   Login  →  Home (tabs)
 *               ├─ Home        (form list)
 *               ├─ RecordAudio (mic + upload)
 *               └─ FormDetail  (via param, not tab)
 *
 * Requires:
 *   npm install @react-navigation/native @react-navigation/native-stack \
 *               @react-navigation/bottom-tabs \
 *               react-native-screens react-native-safe-area-context
 */
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import LoginScreen      from '../views/LoginScreen';
import HomeScreen       from '../views/HomeScreen';
import RecordAudioScreen from '../views/RecordAudioScreen';
import FormDetailScreen from '../views/FormDetailScreen';

const Stack = createNativeStackNavigator();
const Tab   = createBottomTabNavigator();

/**
 * Bottom tab bar shown after login.
 * Add icons via expo-vector-icons in production.
 */
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#0057B7',
        tabBarInactiveTintColor: '#8E8E93',
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ tabBarLabel: 'Forms' }}
      />
      <Tab.Screen
        name="RecordAudio"
        component={RecordAudioScreen}
        options={{ tabBarLabel: 'Record' }}
      />
    </Tab.Navigator>
  );
}

/**
 * Root stack navigator.
 * Initial route is Login; after auth navigates to MainTabs.
 */
export default function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="Login"      component={LoginScreen} />
      <Stack.Screen name="MainTabs"   component={MainTabs}   />
      {/* FormDetail is a modal-style stack screen, accessible from HomeScreen */}
      <Stack.Screen
        name="FormDetail"
        component={FormDetailScreen}
        options={{ headerShown: true, title: 'Form Detail' }}
      />
    </Stack.Navigator>
  );
}
