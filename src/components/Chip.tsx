import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { COLORS, FONT_SIZES, RADIUS, SPACING } from '../constants/theme';

interface ChipProps {
  label: string;
  selected: boolean;
  onPress: () => void;
}

// Saat seçimi için köşeli etiket. Seçili olduğunda altın dolgu alır.
export default function Chip({ label, selected, onPress }: ChipProps) {
  return (
    <Pressable onPress={onPress} style={[styles.chip, selected && styles.selected]}>
      <Text style={[styles.text, selected && styles.selectedText]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    width: '30%',
    flexGrow: 1,
    alignItems: 'center',
    paddingVertical: SPACING.sm + 4,
    borderWidth: 1,
    borderRadius: RADIUS.sm,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
    marginRight: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  selected: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  text: { color: COLORS.text, fontSize: FONT_SIZES.body, letterSpacing: 1 },
  selectedText: { color: COLORS.onPrimary, fontWeight: '700' },
});
