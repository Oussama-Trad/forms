/**
 * App.js – Root component of the QHSE React Native application.
 * Sets up the navigation container and the main navigator.
 */
import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <NavigationContainer>
      {/* Control the status bar appearance globally */}
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <AppNavigator />
    </NavigationContainer>
  );
}
