import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { COLORS } from '../constants/theme';
import LoadingView from '../components/LoadingView';
import { useAuth } from '../context/AuthContext';
import AuthScreen from '../screens/AuthScreen';
import BookingScreen from '../screens/BookingScreen';
import ServiceDetailScreen from '../screens/ServiceDetailScreen';
import TabNavigator from './TabNavigator';
import { RootStackParamList } from './types';

// 7. hafta: Stack navigasyonu. En üstte Tab'lar, onların üstünde detay ve randevu ekranları.
const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingView message="Oturum kontrol ediliyor..." />;
  }

  if (!user) {
    return <AuthScreen />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: COLORS.background },
          headerShadowVisible: false,
          headerTitleStyle: { fontWeight: '700', color: COLORS.text },
          headerTintColor: COLORS.text,
          headerBackButtonDisplayMode: 'minimal',
        }}
      >
        <Stack.Screen name="MainTabs" component={TabNavigator} options={{ headerShown: false }} />
        <Stack.Screen
          name="ServiceDetail"
          component={ServiceDetailScreen}
          options={{ title: 'Hizmet Detayı' }}
        />
        <Stack.Screen name="Booking" component={BookingScreen} options={{ title: 'Randevu Al' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
