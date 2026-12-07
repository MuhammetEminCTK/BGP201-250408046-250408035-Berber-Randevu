import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { COLORS, FONT_SIZES, RADIUS, SPACING } from '../constants/theme';

// Tekrar kullanılan buton. Köşeli, büyük harfli ve altın vurgulu.
type Variant = 'primary' | 'outline' | 'danger';

interface CustomButtonProps {
  title: string;
  onPress: () => void;
  variant?: Variant;
  disabled?: boolean;
}

export default function CustomButton({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
}: CustomButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[styles.base, VARIANT_STYLES[variant], disabled && styles.disabled]}
    >
      <Text style={[styles.text, TEXT_STYLES[variant]]}>{title}</Text>
    </Pressable>
  );
}

const VARIANT_STYLES = {
  primary: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  outline: { backgroundColor: 'transparent', borderColor: COLORS.primary },
  danger: { backgroundColor: 'transparent', borderColor: COLORS.danger },
};

const TEXT_STYLES = {
  primary: { color: COLORS.onPrimary },
  outline: { color: COLORS.primary },
  danger: { color: COLORS.danger },
};

const styles = StyleSheet.create({
  base: {
    borderWidth: 1,
    borderRadius: RADIUS.sm,
    paddingVertical: SPACING.md,
    alignItems: 'center',
    marginTop: SPACING.md,
  },
  disabled: { opacity: 0.4 },
  text: {
    fontSize: FONT_SIZES.small,
    fontWeight: '700',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
});
