import React from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import ServiceCard from '../components/ServiceCard';
import { COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import { MOCK_SERVICES } from '../constants/mockServices';
import { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

// Hizmetler ekranı. Arama ve filtre 11. haftada FlatList ile eklenecek.
export default function ServicesScreen() {
  const navigation = useNavigation<Nav>();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>HİZMETLER</Text>
      {MOCK_SERVICES.map((service, index) => (
        <ServiceCard
          key={service.id}
          service={service}
          index={index}
          onPress={() => navigation.navigate('ServiceDetail', { serviceId: service.id })}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { paddingHorizontal: SPACING.lg, paddingVertical: SPACING.md },
  title: {
    fontSize: FONT_SIZES.small,
    fontWeight: '700',
    color: COLORS.accent,
    letterSpacing: 3,
    marginBottom: SPACING.sm,
  },
});
