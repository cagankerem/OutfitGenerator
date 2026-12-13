# Wearther

Hava durumuna, dolaptaki parçalara ve vücut tipine göre günlük kombin öneren mobil uygulama (iOS ve Android).

Durum: erken geliştirme, sürüm `0.x`. Hafta 1, Gün 1 (altyapı) sürüyor.

## Teknoloji

- Expo SDK 58, React Native 0.88, React 19.3
- TypeScript (strict), Expo Router
- Uniwind (Tailwind CSS 4), react-native-reusables, `@expo/ui`
- Jest (`jest-expo`) ve React Native Testing Library
- ESLint 10 ve Prettier

Supabase, TanStack Query, Zustand, Sentry, PostHog ve EAS sonraki aşamalarda eklenecek.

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

Sırlar `.env.local` dosyasında tutulur ve repoya girmez. Uygulama paketine yalnızca herkese açık anahtarlar girer.

## Komutlar

| Komut                  | Ne yapar                                        |
| ---------------------- | ----------------------------------------------- |
| `npm start`            | Metro geliştirme sunucusunu başlatır            |
| `npm run ios`          | Uygulamayı iOS simülatöründe açar               |
| `npm run android`      | Uygulamayı Android emülatöründe açar            |
| `npm run lint`         | ESLint, uyarı da hata sayılır                   |
| `npm run typecheck`    | `tsc --noEmit`                                  |
| `npm run format`       | Prettier ile dosyaları biçimlendirir            |
| `npm run format:check` | Biçimi denetler, dosya değiştirmez              |
| `npm test`             | Jest testleri (iOS ve Android ortamı)           |
| `npm run check`        | Lint, tip, biçim ve testleri sırayla çalıştırır |

Bir değişiklik `npm run check` temiz geçmeden tamamlanmış sayılmaz.

## Klasörler

| Klasör        | İçerik                                         |
| ------------- | ---------------------------------------------- |
| `app/`        | Expo Router rotaları ve ekranlar               |
| `components/` | Ortak arayüz bileşenleri (`components/ui/`)    |
| `lib/`        | Tema ve yardımcı fonksiyonlar                  |
| `assets/`     | Uygulama ikonları ve görseller                 |
| `supabase/`   | Veritabanı migration'ları ve Edge Function'lar |
| `__tests__/`  | Testler                                        |

## Çalışma akışı

GitHub Flow kullanılır: `main`'den kısa ömürlü bir dal aç, PR gönder, kontroller geçince squash ile birleştir. `main`'e doğrudan push edilemez.

- PR'da `check` (lint, tip, biçim, test, commit mesajları) ve `audit` (`npm audit --audit-level=high`) kontrolleri geçmelidir.
- Commit mesajları [Conventional Commits](https://www.conventionalcommits.org) biçimindedir. `npm install` bir `commit-msg` hook'u kurar, aynı kural CI'da da denetlenir.
- Bağımlılıkları Dependabot haftalık günceller. Expo, React ve React Native sürümleri Expo SDK ile birlikte `npx expo install --fix` ile yükseltilir.

## Sürümleme ve commit

- Semantik sürüm, şu an `0.x`. Sürüm `package.json` ve `app.json` içinde aynı tutulur, bir test bunu denetler.
- Değişiklikler [CHANGELOG.md](CHANGELOG.md) içinde tutulur.
- Build numarasını EAS otomatik artırır.
