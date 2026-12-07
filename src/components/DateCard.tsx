import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { COLORS, FONT_SIZES, RADIUS, SPACING } from '../constants/theme';
import { DayOption } from '../utils/dateUtils';

interface DateCardProps {
  day: DayOption;
  selected: boolean;
  disabled?: boolean; // resmi tatil: seçilemez
  onPress: () => void;
}

// Gün seçimi için dikey kutu: üstte gün adı, ortada gün numarası, altta ay (tatilse "Tatil")
export default function DateCard({ day, selected, disabled = false, onPress }: DateCardProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[styles.card, selected && styles.selected, disabled && styles.disabled]}
    >
      <Text style={[styles.dayName, selected && styles.selectedText]}>{day.label}</Text>
      <Text style={[styles.dayNumber, selected && styles.selectedText]}>{day.dayNumber}</Text>
      <Text
        style={[styles.month, selected && styles.selectedText, disabled && styles.holidayText]}
      >
        {disabled ? 'Tatil' : day.month}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 66,
    paddingVertical: SPACING.md,
    alignItems: 'center',
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
    marginRight: SPACING.sm,
  },
  selected: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  disabled: { opacity: 0.35 },
  dayName: {
    fontSize: FONT_SIZES.small,
    color: COLORS.textLight,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  dayNumber: {
    fontSize: FONT_SIZES.title,
    fontWeight: '700',
    color: COLORS.text,
    marginVertical: SPACING.xs,
  },
  month: { fontSize: FONT_SIZES.small, color: COLORS.textLight },
  holidayText: { color: COLORS.danger, fontWeight: '700' },
  selectedText: { color: COLORS.onPrimary },
});
