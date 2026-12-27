
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppointmentsProvider } from './src/context/AppointmentsContext';
import { AuthProvider } from './src/context/AuthContext';
import AppNavigator from './src/navigation/AppNavigator';

// Uygulamanın kökü: güvenli alan, paylaşılan randevu verisi ve navigasyon.
export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <AppointmentsProvider>
          <AppNavigator />
        </AppointmentsProvider>
      </AuthProvider>
      <StatusBar style="light" />
    </SafeAreaProvider>
  );
}
