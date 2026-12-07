import { ViewStyle } from 'react-native';

// Tüm renkler, boşluklar ve yazı boyutları burada tutulur.
// Ekranlarda renk/boyut tek tek yazılmaz, bu dosyadan alınır.
// Tasarım: koyu berber dükkânı teması, altın vurgu, köşeli kutular, gölgesiz.

export const COLORS = {
  primary: '#C9A35B', // altın (butonlar, seçili öğeler)
  primaryLight: '#2A2418', // altının çok koyu tonu (ikon zemini)
  accent: '#C9A35B', // altın vurgu (başlık etiketleri)
  onPrimary: '#0D0F12', // altın üstündeki yazı rengi
  background: '#0D0F12', // neredeyse siyah zemin
  card: '#161A20', // kart ve kutu zemini
  text: '#F3EEE3', // krem yazı
  textLight: '#8A8F98', // ikincil yazı
  border: '#2B3038', // ince çizgiler
  white: '#F3EEE3', // krem (eski adıyla; yazı için)
  whiteSoft: 'rgba(243,238,227,0.7)',
  success: '#7BC47F',
  successLight: '#15241A',
  danger: '#E06C5F',
  dangerLight: '#2A1714',
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const FONT_SIZES = {
  small: 12,
  body: 15,
  subtitle: 18,
  title: 26,
  hero: 40,
} as const;

// Köşeler keskin: en fazla 2 piksel yuvarlama
export const RADIUS = {
  sm: 0,
  md: 2,
  lg: 2,
  pill: 2,
} as const;

// Gölge yerine ince çizgi kullanılıyor; bu stil yalnızca gerektiğinde kullanılır
export const SHADOW: { card: ViewStyle } = {
  card: {},
};
