# Erkek Berberi Randevu Sistemi

**Öğrenci:** Ad Soyad – 250408032
**Ders:** BGP 201 Mobil Programlama – Dönem Projesi
**Kategori:** Hizmet ve Randevu

## Uygulamanın amacı
Erkek berberi müşterilerinin hizmetleri (saç kesimi, sakal tıraşı, sakal tasarımı vb.)
görüntüleyip gün ve saat seçerek randevu almasını, randevularını görmesini, iptal etmesini
ve silmesini sağlayan React Native mobil uygulaması. Resmi tatil günleri randevuya kapalıdır.

## Özellik listesi (haftalara göre)
- [x] Hafta 4–5: en az 5 ekran, ortak tema dosyası (`src/constants/theme.ts`), tekrar kullanılan bileşenler
- [x] Hafta 6: `useState` + `useContext` ile paylaşılan randevu verisi (`AppointmentsContext`)
- [x] Hafta 7: Stack + Bottom Tab navigasyonu
- [x] Hafta 9: Randevu formu, ad/telefon doğrulama, hatalı girişte uyarı, klavyede sonraki alana geçiş
- [x] Hafta 10: Nager.Date resmi tatil API'si, yükleniyor ve hata durumları, pull-to-refresh
- [ ] Hafta 11: FlatList ile arama ve filtreleme
- [x] Hafta 12: Firebase kimlik doğrulama ve Firestore (ekleme, listeleme, güncelleme, silme)
- [ ] Hafta 13: Boş liste durumları, (bonus) kamera/galeri

## Ekranlar
Ana Sayfa, Hizmetler, Hizmet Detayı, Randevu Al, Randevularım, Profil.

## Kullanılan kütüphaneler ve API'ler
- React Native (Expo SDK 58), TypeScript
- React Navigation (native-stack, bottom-tabs)
- @expo/vector-icons
- **API:** [Nager.Date](https://date.nager.at) – Türkiye resmi tatilleri (`/api/v3/PublicHolidays/{yıl}/TR`)

## Kurulum ve çalıştırma
```bash
npm install
npx expo start
```
Telefonda Expo Go ile QR kodunu okutun veya Android emülatöründe `a` tuşuna basın.

## Firebase kurulumu
1. Firebase Console'da bir proje ve web uygulaması oluşturun.
2. Authentication > Sign-in method bölümünden **E-posta/Şifre** girişini etkinleştirin.
3. Firestore Database oluşturun ve proje kökündeki `firestore.rules` içeriğini Firestore Rules bölümüne yayımlayın.
4. `.env.example` dosyasını `.env` olarak kopyalayın ve Firebase web uygulaması ayarlarıyla değerleri doldurun.
5. `npx expo start -c` ile uygulamayı yeniden başlatın.

Kullanıcılar e-posta ve şifreyle kayıt olur; profil bilgileri yalnızca giriş yapan kullanıcıya gösterilir.
Randevular `appointments` koleksiyonunda kullanıcı UID'sine göre saklanır. Tarihi geçmiş ve iptal
edilmemiş randevular profilin tıraş geçmişinde görünür.

## Klasör yapısı
```
src/
├── screens/      # her ekran ayrı dosya
├── components/   # tekrar kullanılan bileşenler
├── navigation/   # AppNavigator, TabNavigator, types
├── context/      # AuthContext, AppointmentsContext
├── services/     # firebase.ts, holidayApi.ts
├── hooks/        # useHolidays
├── types/        # veri modelleri
├── utils/        # validation.ts, dateUtils.ts
└── constants/    # theme.ts, mockServices.ts, categoryIcons.ts
```

## Ekran görüntüleri
`docs/` klasörüne eklenecek (en az 5 adet).

## Demo videosu
`docs/` klasörüne eklenecek (2–3 dakika).

## Yapay zekâ kullanım beyanı
Bu projenin kodu geliştirme sürecinde Claude (Anthropic) yardımıyla hazırlandı. Önceki bir
kadın kuaförü projemin yapısı ve kodu temel alınarak erkek berberi temasına uyarlandı; hizmet
verileri, renkler ve metinler bu proje için değiştirildi. Hafta 4–5, 6, 7, 9 ve 10 kodları bu
şekilde hazırlandı.

Konuyu seçmek, her dosyanın ne yaptığını incelemek, projeyi çalıştırıp denemek, tasarım
kararlarını vermek ve GitHub'a yüklemek bana aittir.
