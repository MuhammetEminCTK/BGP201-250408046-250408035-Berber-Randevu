import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import CustomButton from './CustomButton';

interface ErrorViewProps {
  message: string;
  onRetry?: () => void;
}

// "Hata" durumu (13. hafta)
export default function ErrorView({ message, onRetry }: ErrorViewProps) {
  return (
    <View style={styles.container}>
      <Ionicons name="alert-circle-outline" size={48} color={COLORS.danger} />
      <Text style={styles.text}>{message}</Text>
      {onRetry && <CustomButton title="Tekrar Dene" variant="outline" onPress={onRetry} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: SPACING.lg },
  text: {
    fontSize: FONT_SIZES.body,
    color: COLORS.text,
    textAlign: 'center',
    marginVertical: SPACING.md,
  },
});
