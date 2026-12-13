# Changelog

Bu projedeki tüm önemli değişiklikler bu dosyada tutulur. Biçim [Keep a Changelog](https://keepachangelog.com/tr-TR/1.1.0/), sürümleme [Semantik Sürümleme](https://semver.org/lang/tr/) kurallarına uyar.

## [Unreleased]

### Added

- Sistem görünümünü izleyen açık ve koyu tasarım token’ları ve Inter yazı tipi.
- Cihaz tercihlerine göre İngilizce ve Türkçe arayüz, tarih, para ve sıcaklık biçimleme.
- Özellik bazlı klasörler, ortak Supabase istemcisi ve örnek ortam değişkenleri.
- Ortak hata modeli ve aynı ekranı yeniden deneyebilen Türkçe ve İngilizce hata görünümü.
- GitHub Actions: `check` (lint, tip, biçim, test, commit mesajları) ve `audit` (`npm audit`) kontrolleri.
- Dependabot (npm ve GitHub Actions, haftalık) ve Conventional Commits denetimi (commitlint, `commit-msg` hook).
- `.nvmrc` ve `engines.node`.

### Changed

- Tip kontrolü TypeScript 7 ile çalışıyor. Expo ve ESLint TypeScript 6.0 kullanmaya devam ediyor.

## [0.1.0] - 2026-12-13

### Added

- Expo SDK 58 iskeleti: TypeScript strict, Expo Router, Uniwind, react-native-reusables ve `@expo/ui`.
- Açık ve koyu tema için temel tema dosyası ve uygulama ikonları.
- `supabase/` klasörü.
- ESLint 10, Prettier, Jest (`jest-expo`) ve React Native Testing Library.
- `npm run check` komutu: lint, tip, biçim ve testler.
- README ve bu CHANGELOG.
