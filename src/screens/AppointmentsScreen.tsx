import React from 'react';
import { Alert, ScrollView, StyleSheet, Text } from 'react-native';
import AppointmentCard from '../components/AppointmentCard';
import ErrorView from '../components/ErrorView';
import EmptyView from '../components/EmptyView';
import LoadingView from '../components/LoadingView';
import { COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import { useAppointments } from '../context/AppointmentsContext';

// Randevularım ekranı: randevuları listeler, iptal eder veya siler.
export default function AppointmentsScreen() {
  const {
    appointments,
    loading,
    error,
    cancelAppointment,
    deleteAppointment,
    reloadAppointments,
  } = useAppointments();

  const confirm = (title: string, message: string, action: () => void) => {
    Alert.alert(title, message, [
      { text: 'Vazgeç', style: 'cancel' },
      { text: 'Evet', onPress: action },
    ]);
  };

  const runAction = async (action: () => Promise<void>) => {
    try {
      await action();
    } catch (actionError) {
      Alert.alert(
        'İşlem tamamlanamadı',
        actionError instanceof Error ? actionError.message : 'Lütfen tekrar deneyin.',
      );
    }
  };

  if (loading) {
    return <LoadingView message="Randevular yükleniyor..." />;
  }

  if (error) {
    return <ErrorView message={error} onRetry={reloadAppointments} />;
  }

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
              void runAction(() => cancelAppointment(item.id)),
            )
          }
          onDelete={() =>
            confirm('Kaydı sil', 'Bu randevu kaydı kalıcı olarak silinecek.', () =>
              void runAction(() => deleteAppointment(item.id)),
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
