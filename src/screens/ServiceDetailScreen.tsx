import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import CustomButton from '../components/CustomButton';
import { COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import { MOCK_SERVICES } from '../constants/mockServices';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'ServiceDetail'>;

// Hizmet detayı: büyük fiyat, süre ve açıklama. Üstte ince bir altın çizgi.
export default function ServiceDetailScreen({ route, navigation }: Props) {
  const { serviceId } = route.params;
  const service = MOCK_SERVICES.find((s) => s.id === serviceId);

  if (!service) {
    return (
      <View style={styles.container}>
        <Text style={styles.description}>Hizmet bulunamadı.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.rule} />
      <Text style={styles.category}>{service.category.toUpperCase()}</Text>
      <Text style={styles.name}>{service.name}</Text>
      <Text style={styles.description}>{service.description}</Text>

      <View style={styles.facts}>
        <View style={styles.fact}>
          <Text style={styles.factLabel}>SÜRE</Text>
          <Text style={styles.factValue}>{service.durationMin} dk</Text>
        </View>
        <View style={styles.fact}>
          <Text style={styles.factLabel}>FİYAT</Text>
          <Text style={styles.factValue}>{service.price} ₺</Text>
        </View>
      </View>

      <CustomButton
        title="Bu Hizmet İçin Randevu Al"
        onPress={() => navigation.navigate('Booking', { serviceId: service.id })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: SPACING.lg },
  rule: { width: 48, height: 2, backgroundColor: COLORS.primary, marginBottom: SPACING.lg },
  category: {
    fontSize: FONT_SIZES.small,
    color: COLORS.accent,
    fontWeight: '700',
    letterSpacing: 3,
  },
  name: {
    fontSize: FONT_SIZES.title,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: SPACING.xs,
  },
  description: {
    fontSize: FONT_SIZES.body,
    color: COLORS.textLight,
    marginTop: SPACING.md,
    lineHeight: 22,
  },
  facts: {
    flexDirection: 'row',
    marginTop: SPACING.xl,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  fact: { flex: 1, paddingVertical: SPACING.md },
  factLabel: {
    fontSize: FONT_SIZES.small,
    color: COLORS.textLight,
    letterSpacing: 2,
  },
  factValue: {
    fontSize: FONT_SIZES.subtitle,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: SPACING.xs,
  },
});
