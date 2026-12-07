import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import { Service } from '../types';

interface ServiceCardProps {
  service: Service;
  index: number; // liste sırası: 01, 02, 03 ...
  onPress: () => void;
}

// Hizmet satırı: solda numara, ortada ad ve bilgi, sağda fiyat. Kart değil, çizgili satır.
export default function ServiceCard({ service, index, onPress }: ServiceCardProps) {
  const number = String(index + 1).padStart(2, '0');
  return (
    <Pressable style={styles.row} onPress={onPress}>
      <Text style={styles.number}>{number}</Text>
      <View style={styles.info}>
        <Text style={styles.name}>{service.name}</Text>
        <Text style={styles.meta}>
          {service.category.toUpperCase()} · {service.durationMin} DK
        </Text>
      </View>
      <Text style={styles.price}>{service.price} ₺</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  number: {
    width: 40,
    fontSize: FONT_SIZES.subtitle,
    fontWeight: '700',
    color: COLORS.accent,
  },
  info: { flex: 1 },
  name: { fontSize: FONT_SIZES.body, fontWeight: '600', color: COLORS.text },
  meta: {
    fontSize: FONT_SIZES.small,
    color: COLORS.textLight,
    marginTop: SPACING.xs,
    letterSpacing: 1,
  },
  price: { fontSize: FONT_SIZES.subtitle, fontWeight: '700', color: COLORS.text },
});
