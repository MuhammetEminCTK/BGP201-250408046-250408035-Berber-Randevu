import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { IconName } from '../constants/categoryIcons';
import { COLORS, FONT_SIZES, SPACING } from '../constants/theme';

interface EmptyViewProps {
  message: string;
  icon?: IconName;
}

// "Liste boş" durumu (13. hafta)
export default function EmptyView({ message, icon = 'calendar-outline' }: EmptyViewProps) {
  return (
    <View style={styles.container}>
      <Ionicons name={icon} size={56} color={COLORS.border} />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', padding: SPACING.xl },
  text: {
    fontSize: FONT_SIZES.body,
    color: COLORS.textLight,
    textAlign: 'center',
    marginTop: SPACING.md,
  },
});
