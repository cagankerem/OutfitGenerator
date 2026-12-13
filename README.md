# Wearther

Hava durumuna, dolaptaki parçalara ve vücut tipine göre günlük kombin öneren mobil uygulama (iOS ve Android).

Durum: erken geliştirme, sürüm `0.x`. Hafta 1, Gün 1 (altyapı) sürüyor.

## Teknoloji

- Expo SDK 58, React Native 0.88, React 19.3
- TypeScript (strict), Expo Router
- Uniwind (Tailwind CSS 4), react-native-reusables, `@expo/ui`
- Jest (`jest-expo`) ve React Native Testing Library
- ESLint 10 ve Prettier

Supabase istemcisi ilk kullanımda oluşturulur. Başlangıç ekranı veritabanı bağlantısı olmadan çalışır.

## Gereksinimler

- Node.js 22.13 veya üstü (`.nvmrc` 24'ü gösterir)
- npm
- iOS simülatörü için Xcode, Android emülatörü için Android Studio
- Yerel iOS derlemesi Xcode 26.4 veya üstünü ister. Expo Go ile çalıştırmak için gerekmez.

## Kurulum

```sh
npm ci
npm start
```

`npm start` Metro'yu başlatır. Simülatörde açmak için `npm run ios` veya `npm run android` kullan.

### Supabase istemcisi

Supabase kullanan bir özelliği çalıştırırken `.env.example` dosyasını `.env.local` olarak kopyala.
`EXPO_PUBLIC_SUPABASE_URL` ve `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` alanlarını doldur.
İstemci yalnızca `sb_publishable_` ile başlayan herkese açık anahtarı kabul eder.
`EXPO_PUBLIC_` değerleri uygulama paketinde görünür. Sunucu anahtarlarını bu alanlara yazma.

Özellikler ortak istemciye `@/lib/supabase` içindeki `getSupabase()` ile erişir.
Oturum saklama ve otomatik yenileme bu aşamada kapalıdır.

### Tema ve yerelleştirme

Uygulama cihazın açık veya koyu görünüm ayarını izler. Renk, tipografi, boşluk ve köşe değerleri `global.css` dosyasında tanımlıdır. Inter yazı tipleri Expo Go'da da kullanılabilmeleri için açılışta uygulama paketinden yüklenir.

Arayüz cihazın dil sırasındaki ilk desteklenen dili kullanır (Türkçe veya İngilizce). İkisi de yoksa İngilizceye döner. Tarih, para ve sıcaklık göstermek için `useDeviceLocalization()` içindeki biçimleyicileri kullan. Fiyatın para birimi biliniyorsa onu `formatCurrency` çağrısında belirt.

## Komutlar

| Komut                  | Ne yapar                                        |
| ---------------------- | ----------------------------------------------- |
| `npm start`            | Metro geliştirme sunucusunu başlatır            |
| `npm run ios`          | Uygulamayı iOS simülatöründe açar               |
| `npm run android`      | Uygulamayı Android emülatöründe açar            |
| `npm run lint`         | ESLint, uyarı da hata sayılır                   |
| `npm run typecheck`    | TypeScript 7 ile tip kontrolü                   |
| `npm run format`       | Prettier ile dosyaları biçimlendirir            |
| `npm run format:check` | Biçimi denetler, dosya değiştirmez              |
| `npm test`             | Jest testleri (iOS ve Android ortamı)           |
| `npm run check`        | Lint, tip, biçim ve testleri sırayla çalıştırır |

Bir değişiklik `npm run check` temiz geçmeden tamamlanmış sayılmaz.

Tip kontrolü için `npm run typecheck` kullan. Bu komut, `typescript-native` adıyla kurulan TypeScript 7'yi çalıştırır. Expo ve `typescript-eslint` için ana `typescript` paketi 6.0 sürümünde kalır. Her iki araç da TypeScript 7'yi desteklediğinde tek pakete dön ve Dependabot'taki TypeScript ana sürüm kısıtını kaldır.

## Klasörler

| Klasör        | İçerik                                               |
| ------------- | ---------------------------------------------------- |
| `app/`        | Expo Router rotaları ve kök yerleşimi                |
| `features/`   | Özelliğe ait ekranlar, hook'lar ve veri işlemleri    |
| `components/` | Ortak arayüz bileşenleri (`components/ui/`)          |
| `lib/`        | Supabase istemcisi, hata modeli, tema ve yardımcılar |
| `assets/`     | Uygulama ikonları ve görseller                       |
| `supabase/`   | Veritabanı migration'ları ve Edge Function'lar       |
| `__tests__/`  | Testler                                              |

### Ekran hataları

Expo Router, ekranda render sırasında oluşan hataları `ScreenErrorBoundary` ile yakalar.
Kullanıcı kısa bir Türkçe veya İngilizce mesaj görür ve aynı ekranı yeniden deneyebilir.
Asenkron işlemlerde ve olay işleyicilerinde hatayı çağrı yerinde ele al.
`toAppError` ortak hata kodunu üretir. Ham servis mesajlarını kullanıcıya gösterme.

## Çalışma akışı

GitHub Flow kullanılır: `main`'den kısa ömürlü bir dal aç, PR gönder, kontroller geçince squash ile birleştir. `main`'e doğrudan push edilemez.

- PR'da `check` (lint, tip, biçim, test, commit mesajları) ve `audit` (`npm audit --audit-level=high`) kontrolleri geçmelidir.
- Commit mesajları [Conventional Commits](https://www.conventionalcommits.org) biçimindedir. `npm install` bir `commit-msg` hook'u kurar, aynı kural CI'da da denetlenir.
- Bağımlılıkları Dependabot haftalık günceller. Expo, React ve React Native sürümleri Expo SDK ile birlikte `npx expo install --fix` ile yükseltilir.

## Sürümleme ve commit

- Semantik sürüm, şu an `0.x`. Sürüm `package.json` ve `app.json` içinde aynı tutulur, bir test bunu denetler.
- Değişiklikler [CHANGELOG.md](CHANGELOG.md) içinde tutulur.
- Build numarasını EAS otomatik artırır.
