import React, { useRef, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import CustomButton from '../components/CustomButton';
import FormInput, { TextInputRef } from '../components/FormInput';
import { COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import { useAuth } from '../context/AuthContext';
import {
  validateEmail,
  validateName,
  validatePassword,
  validatePasswordMatch,
} from '../utils/validation';

type AuthMode = 'signIn' | 'signUp';

function getAuthErrorMessage(error: unknown): string {
  if (typeof error !== 'object' || error === null || !('code' in error)) {
    return 'İşlem tamamlanamadı. Lütfen tekrar deneyin.';
  }

  switch (error.code) {
    case 'auth/email-already-in-use':
      return 'Bu e-posta adresi zaten kayıtlı.';
    case 'auth/invalid-email':
      return 'E-posta adresi geçersiz.';
    case 'auth/invalid-credential':
    case 'auth/user-not-found':
    case 'auth/wrong-password':
      return 'E-posta veya şifre hatalı.';
    case 'auth/weak-password':
      return 'Şifre en az 6 karakter olmalı.';
    case 'auth/too-many-requests':
      return 'Çok fazla deneme yapıldı. Bir süre sonra tekrar deneyin.';
    case 'auth/network-request-failed':
      return 'Bağlantı kurulamadı. İnternet bağlantınızı kontrol edin.';
    case 'auth/operation-not-allowed':
      return 'Firebase Console üzerinden e-posta/şifre girişini etkinleştirin.';
    default:
      return 'İşlem tamamlanamadı. Firebase ayarlarınızı ve bağlantınızı kontrol edin.';
  }
}

export default function AuthScreen() {
  const { configured, signIn, signUp } = useAuth();
  const [mode, setMode] = useState<AuthMode>('signIn');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordRepeat, setPasswordRepeat] = useState('');
  const [nameError, setNameError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [passwordRepeatError, setPasswordRepeatError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const emailRef = useRef<TextInputRef>(null);
  const passwordRef = useRef<TextInputRef>(null);
  const passwordRepeatRef = useRef<TextInputRef>(null);
  const isSignUp = mode === 'signUp';

  const handleSubmit = async () => {
    const nextNameError = isSignUp ? validateName(name) : null;
    const nextEmailError = validateEmail(email);
    const nextPasswordError = validatePassword(password);
    const nextPasswordRepeatError = isSignUp
      ? validatePasswordMatch(password, passwordRepeat)
      : null;

    setNameError(nextNameError);
    setEmailError(nextEmailError);
    setPasswordError(nextPasswordError);
    setPasswordRepeatError(nextPasswordRepeatError);
    setFormError(null);

    if (nextNameError || nextEmailError || nextPasswordError || nextPasswordRepeatError) return;

    setSubmitting(true);
    try {
      if (isSignUp) {
        await signUp(name.trim(), email.trim(), password);
      } else {
        await signIn(email.trim(), password);
      }
    } catch (error) {
      setFormError(getAuthErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  const changeMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setNameError(null);
    setEmailError(null);
    setPasswordError(null);
    setPasswordRepeatError(null);
    setFormError(null);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.eyebrow}>BERBER RANDEVU</Text>
        <Text style={styles.title}>Profilinize giriş yapın</Text>
        <Text style={styles.subtitle}>Randevularınızı ve tıraş geçmişinizi görüntüleyin.</Text>

        {!configured && (
          <Text style={styles.setupMessage}>
            Firebase bağlantısı yapılandırılmamış. Proje kökündeki .env.example dosyasını .env
            olarak kopyalayıp Firebase değerlerini ekleyin.
          </Text>
        )}

        <View style={styles.tabs}>
          <Pressable
            accessibilityRole="button"
            onPress={() => changeMode('signIn')}
            style={[styles.tab, !isSignUp && styles.activeTab]}
          >
            <Text style={[styles.tabText, !isSignUp && styles.activeTabText]}>Giriş Yap</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => changeMode('signUp')}
            style={[styles.tab, isSignUp && styles.activeTab]}
          >
            <Text style={[styles.tabText, isSignUp && styles.activeTabText]}>Kayıt Ol</Text>
          </Pressable>
        </View>

        {isSignUp && (
          <FormInput
            label="Ad Soyad"
            value={name}
            onChangeText={setName}
            error={nameError}
            autoCapitalize="words"
            autoComplete="name"
            returnKeyType="next"
            onSubmitEditing={() => emailRef.current?.focus()}
          />
        )}
        <FormInput
          label="E-posta"
          inputRef={emailRef}
          value={email}
          onChangeText={setEmail}
          error={emailError}
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="email-address"
          autoComplete="email"
          returnKeyType="next"
          onSubmitEditing={() => passwordRef.current?.focus()}
        />
        <FormInput
          label="Şifre"
          inputRef={passwordRef}
          value={password}
          onChangeText={setPassword}
          error={passwordError}
          secureTextEntry
          autoCapitalize="none"
          autoComplete={isSignUp ? 'new-password' : 'current-password'}
          returnKeyType={isSignUp ? 'next' : 'done'}
          onSubmitEditing={() =>
            isSignUp ? passwordRepeatRef.current?.focus() : void handleSubmit()
          }
        />
        {isSignUp && (
          <FormInput
            label="Şifre Tekrarı"
            inputRef={passwordRepeatRef}
            value={passwordRepeat}
            onChangeText={setPasswordRepeat}
            error={passwordRepeatError}
            secureTextEntry
            autoCapitalize="none"
            autoComplete="new-password"
            returnKeyType="done"
            onSubmitEditing={() => void handleSubmit()}
          />
        )}

        {formError && <Text style={styles.formError}>{formError}</Text>}
        <CustomButton
          title={isSignUp ? 'Kayıt Ol' : 'Giriş Yap'}
          onPress={() => void handleSubmit()}
          disabled={!configured || submitting}
        />
        {submitting && <ActivityIndicator color={COLORS.primary} style={styles.spinner} />}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { flexGrow: 1, justifyContent: 'center', padding: SPACING.lg },
  eyebrow: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.small,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: SPACING.sm,
  },
  title: { color: COLORS.text, fontSize: FONT_SIZES.title, fontWeight: '700' },
  subtitle: { color: COLORS.textLight, fontSize: FONT_SIZES.body, marginVertical: SPACING.md },
  setupMessage: {
    color: COLORS.danger,
    backgroundColor: COLORS.dangerLight,
    fontSize: FONT_SIZES.small,
    lineHeight: 20,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    marginBottom: SPACING.lg,
  },
  tab: { flex: 1, alignItems: 'center', padding: SPACING.md },
  activeTab: { borderBottomWidth: 2, borderBottomColor: COLORS.primary },
  tabText: { color: COLORS.textLight, fontSize: FONT_SIZES.body, fontWeight: '600' },
  activeTabText: { color: COLORS.primary },
  formError: { color: COLORS.danger, fontSize: FONT_SIZES.small, marginTop: SPACING.xs },
  spinner: { marginTop: SPACING.md },
});
