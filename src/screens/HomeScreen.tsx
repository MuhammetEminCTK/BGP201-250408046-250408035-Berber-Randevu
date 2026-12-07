import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import CustomButton from '../components/CustomButton';
import ServiceCard from '../components/ServiceCard';
import { COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import { MOCK_SERVICES } from '../constants/mockServices';
import { useAppointments } from '../context/AppointmentsContext';
import { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

// Ana sayfa: büyük marka başlığı, sayılar ve hizmet listesi.
export default function HomeScreen() {
  const navigation = useNavigation<Nav>();
  const { appointments } = useAppointments();
  const activeCount = appointments.filter((a) => a.status === 'Aktif').length;
  const popular = MOCK_SERVICES.slice(0, 3);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.brand}>BERBER</Text>
      <Text style={styles.headline}>Sıra sizi{'\n'}bekliyor.</Text>
      <Text style={styles.subtitle}>Hizmetini seç, uygun gün ve saati işaretle.</Text>

      <View style={styles.stats}>
        <View style={styles.stat}>
          <Text style={styles.statNumber}>{MOCK_SERVICES.length}</Text>
          <Text style={styles.statLabel}>HİZMET</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.stat}>
          <Text style={styles.statNumber}>{activeCount}</Text>
          <Text style={styles.statLabel}>AKTİF RANDEVU</Text>
        </View>
      </View>

      <CustomButton
        title="Randevu Al"
        onPress={() => navigation.navigate('MainTabs', { screen: 'Services' })}
      />

      <Text style={styles.sectionTitle}>Öne Çıkanlar</Text>
      {popular.map((service, index) => (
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
  content: { padding: SPACING.lg, paddingBottom: SPACING.xl },
  brand: {
    fontSize: FONT_SIZES.small,
    fontWeight: '700',
    letterSpacing: 6,
    color: COLORS.accent,
  },
  headline: {
    fontSize: FONT_SIZES.hero,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: SPACING.md,
    lineHeight: 46,
  },
  subtitle: { fontSize: FONT_SIZES.body, color: COLORS.textLight, marginTop: SPACING.sm },
  stats: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.lg,
    paddingVertical: SPACING.md,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  stat: { flex: 1 },
  divider: { width: 1, height: 40, backgroundColor: COLORS.border, marginHorizontal: SPACING.md },
  statNumber: { fontSize: FONT_SIZES.title, fontWeight: '700', color: COLORS.text },
  statLabel: {
    fontSize: FONT_SIZES.small,
    color: COLORS.textLight,
    letterSpacing: 1.5,
    marginTop: SPACING.xs,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.small,
    fontWeight: '700',
    color: COLORS.accent,
    letterSpacing: 3,
    marginTop: SPACING.xl,
    marginBottom: SPACING.sm,
  },
});
