import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import { Appointment } from '../types';
import CustomButton from './CustomButton';

interface AppointmentCardProps {
  appointment: Appointment;
  onCancel: () => void; // durumu "İptal" yapar
  onDelete: () => void; // kaydı tamamen kaldırır
}

// Randevu kutusu: sol kenarda durum çizgisi (aktif altın, iptal gri)
export default function AppointmentCard({ appointment, onCancel, onDelete }: AppointmentCardProps) {
  const isActive = appointment.status === 'Aktif';
  return (
    <View style={[styles.card, isActive ? styles.cardActive : styles.cardCancelled]}>
      <View style={styles.row}>
        <Text style={styles.name}>{appointment.serviceName}</Text>
        <Text style={[styles.status, isActive ? styles.statusActive : styles.statusCancelled]}>
          {appointment.status.toUpperCase()}
        </Text>
      </View>
      <Text style={styles.meta}>
        {appointment.date} · {appointment.time} · {appointment.price} ₺
      </Text>
      <Text style={styles.meta}>
        {appointment.customerName} · {appointment.phone}
      </Text>
      {appointment.note.length > 0 && <Text style={styles.note}>Not: {appointment.note}</Text>}
      {isActive ? (
        <CustomButton title="Randevuyu İptal Et" variant="outline" onPress={onCancel} />
      ) : (
        <CustomButton title="Kaydı Sil" variant="danger" onPress={onDelete} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    padding: SPACING.md,
    borderLeftWidth: 2,
    marginBottom: SPACING.md,
  },
  cardActive: { borderLeftColor: COLORS.primary },
  cardCancelled: { borderLeftColor: COLORS.border, opacity: 0.75 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { fontSize: FONT_SIZES.subtitle, fontWeight: '600', color: COLORS.text, flex: 1 },
  status: { fontSize: FONT_SIZES.small, fontWeight: '700', letterSpacing: 1.5 },
  statusActive: { color: COLORS.success },
  statusCancelled: { color: COLORS.danger },
  meta: { fontSize: FONT_SIZES.small, color: COLORS.textLight, marginTop: SPACING.xs },
  note: { fontSize: FONT_SIZES.small, color: COLORS.textLight, marginTop: SPACING.sm },
});
