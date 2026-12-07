import React from 'react';
import { Alert, ScrollView, StyleSheet, Text } from 'react-native';
import AppointmentCard from '../components/AppointmentCard';
import EmptyView from '../components/EmptyView';
import { COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import { useAppointments } from '../context/AppointmentsContext';

// Randevularım ekranı: randevuları listeler, iptal eder veya siler.
export default function AppointmentsScreen() {
  const { appointments, cancelAppointment, deleteAppointment } = useAppointments();

  const confirm = (title: string, message: string, action: () => void) => {
    Alert.alert(title, message, [
      { text: 'Vazgeç', style: 'cancel' },
      { text: 'Evet', onPress: action },
    ]);
  };

  if (appointments.length === 0) {
    return <EmptyView message="Henüz randevunuz yok. Hizmetler sekmesinden randevu alabilirsiniz." />;
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Randevularım</Text>
      {appointments.map((item) => (
        <AppointmentCard
          key={item.id}
          appointment={item}
          onCancel={() =>
            confirm('Randevu iptali', 'Bu randevuyu iptal etmek istiyor musunuz?', () =>
              cancelAppointment(item.id),
            )
          }
          onDelete={() =>
            confirm('Kaydı sil', 'Bu randevu kaydı kalıcı olarak silinecek.', () =>
              deleteAppointment(item.id),
            )
          }
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.md },
  title: {
    fontSize: FONT_SIZES.title,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
});
