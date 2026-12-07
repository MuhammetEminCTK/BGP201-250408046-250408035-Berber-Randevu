import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import CustomButton from '../components/CustomButton';
import ServiceCard from '../components/ServiceCard';
import { COLORS, FONT_SIZES, RADIUS, SPACING } from '../constants/theme';
import { MOCK_SERVICES } from '../constants/mockServices';
import { useAppointments } from '../context/AppointmentsContext';
import { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

// Ana sayfa: büyük marka başlığı, sayılar ve hizmet listesi.
export default function HomeScreen() {
  const navigation = useNavigation<Nav>();
  const { appointments } = useAppointments();
  const [searchQuery, setSearchQuery] = useState('');
  const activeCount = appointments.filter((a) => a.status === 'Aktif').length;
  const normalizedQuery = searchQuery.trim().toLocaleLowerCase('tr');
  const popular = normalizedQuery
    ? MOCK_SERVICES.filter((service) =>
        `${service.name} ${service.category} ${service.description}`
          .toLocaleLowerCase('tr')
          .includes(normalizedQuery),
      )
    : MOCK_SERVICES.slice(0, 3);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.brand}>BERBER</Text>
      <Text style={styles.headline}>Sıra sizi{'\n'}bekliyor.</Text>
      <Text style={styles.subtitle}>Hizmetini seç, uygun gün ve saati işaretle.</Text>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={COLORS.textLight} />
        <TextInput
          style={styles.searchInput}
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Hizmet ara..."
          placeholderTextColor={COLORS.textLight}
          returnKeyType="search"
          autoCapitalize="none"
          accessibilityLabel="Hizmet arama"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity
            onPress={() => setSearchQuery('')}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Aramayı temizle"
          >
            <Ionicons name="close-circle" size={20} color={COLORS.textLight} />
          </TouchableOpacity>
        )}
      </View>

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

      <Text style={styles.sectionTitle}>
        {normalizedQuery ? 'Arama Sonuçları' : 'Öne Çıkanlar'}
      </Text>
      {popular.length > 0 ? (
        popular.map((service, index) => (
          <ServiceCard
            key={service.id}
            service={service}
            index={index}
            onPress={() => navigation.navigate('ServiceDetail', { serviceId: service.id })}
          />
        ))
      ) : (
        <Text style={styles.emptyText}>Bu arama ile eşleşen hizmet bulunamadı.</Text>
      )}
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.lg,
    minHeight: 48,
    paddingHorizontal: SPACING.md,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
  },
  searchInput: {
    flex: 1,
    height: 48,
    marginHorizontal: SPACING.sm,
    color: COLORS.text,
    fontSize: FONT_SIZES.body,
  },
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
  emptyText: {
    paddingVertical: SPACING.lg,
    color: COLORS.textLight,
    fontSize: FONT_SIZES.body,
  },
});
