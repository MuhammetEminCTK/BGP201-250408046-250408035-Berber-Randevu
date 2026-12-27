import React from 'react';
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import CustomButton from '../components/CustomButton';
import { COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import { useAppointments } from '../context/AppointmentsContext';
import { useAuth } from '../context/AuthContext';
import { isBeforeToday, parseDisplayDate } from '../utils/dateUtils';

export default function ProfileScreen() {
  const { user, signOutUser } = useAuth();
  const { appointments, loading, error, reloadAppointments } = useAppointments();
  const history = appointments
    .filter((appointment) => appointment.status === 'Aktif' && isBeforeToday(appointment.date))
    .sort((first, second) => {
      const firstDate = parseDisplayDate(first.date)?.getTime() ?? 0;
      const secondDate = parseDisplayDate(second.date)?.getTime() ?? 0;
      return secondDate - firstDate;
    });

  const handleSignOut = async () => {
    try {
      await signOutUser();
    } catch (signOutError) {
      Alert.alert(
        'Çıkış yapılamadı',
        signOutError instanceof Error ? signOutError.message : 'Lütfen tekrar deneyin.',
      );
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Profilim</Text>
      <View style={styles.profileCard}>
        <Text style={styles.name}>{user?.displayName || 'Kullanıcı'}</Text>
        <Text style={styles.email}>{user?.email}</Text>
      </View>

      <Text style={styles.sectionTitle}>Geçmiş Tıraş Günleri</Text>
      {loading ? (
        <ActivityIndicator color={COLORS.primary} style={styles.loading} />
      ) : error ? (
        <View>
          <Text style={styles.error}>{error}</Text>
          <CustomButton title="Tekrar Dene" variant="outline" onPress={reloadAppointments} />
        </View>
      ) : history.length === 0 ? (
        <Text style={styles.empty}>Henüz geçmiş tıraş gününüz bulunmuyor.</Text>
      ) : (
        history.map((appointment) => (
          <View key={appointment.id} style={styles.historyCard}>
            <Text style={styles.service}>{appointment.serviceName}</Text>
            <Text style={styles.date}>
              {appointment.date} · {appointment.time}
            </Text>
            <Text style={styles.price}>{appointment.price} ₺</Text>
          </View>
        ))
      )}

      <CustomButton title="Çıkış Yap" variant="outline" onPress={() => void handleSignOut()} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.md, paddingBottom: SPACING.xl },
  title: {
    color: COLORS.text,
    fontSize: FONT_SIZES.title,
    fontWeight: '700',
    marginBottom: SPACING.md,
  },
  profileCard: {
    backgroundColor: COLORS.card,
    borderLeftWidth: 2,
    borderLeftColor: COLORS.primary,
    padding: SPACING.md,
    marginBottom: SPACING.xl,
  },
  name: { color: COLORS.text, fontSize: FONT_SIZES.subtitle, fontWeight: '700' },
  email: { color: COLORS.textLight, fontSize: FONT_SIZES.body, marginTop: SPACING.xs },
  sectionTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZES.subtitle,
    fontWeight: '700',
    marginBottom: SPACING.md,
  },
  loading: { marginVertical: SPACING.lg },
  error: { color: COLORS.danger, fontSize: FONT_SIZES.body },
  empty: { color: COLORS.textLight, fontSize: FONT_SIZES.body, marginVertical: SPACING.md },
  historyCard: {
    backgroundColor: COLORS.card,
    borderLeftWidth: 2,
    borderLeftColor: COLORS.primary,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
  },
  service: { color: COLORS.text, fontSize: FONT_SIZES.body, fontWeight: '600' },
  date: { color: COLORS.textLight, fontSize: FONT_SIZES.small, marginTop: SPACING.xs },
  price: { color: COLORS.primary, fontSize: FONT_SIZES.small, marginTop: SPACING.xs },
});
