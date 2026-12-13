# Changelog

Bu projedeki tüm önemli değişiklikler bu dosyada tutulur. Biçim [Keep a Changelog](https://keepachangelog.com/tr-TR/1.1.0/), sürümleme [Semantik Sürümleme](https://semver.org/lang/tr/) kurallarına uyar.

## [Unreleased]

### Added

- GitHub Actions: `check` (lint, tip, biçim, test, commit mesajları) ve `audit` (`npm audit`) kontrolleri.
- Dependabot (npm ve GitHub Actions, haftalık) ve Conventional Commits denetimi (commitlint, `commit-msg` hook).
- `.nvmrc` ve `engines.node`.

## [0.1.0] - 2026-12-13

### Added

- Expo SDK 58 iskeleti: TypeScript strict, Expo Router, Uniwind, react-native-reusables ve `@expo/ui`.
- Açık ve koyu tema için temel tema dosyası ve uygulama ikonları.
- `supabase/` klasörü.
- ESLint 10, Prettier, Jest (`jest-expo`) ve React Native Testing Library.
- `npm run check` komutu: lint, tip, biçim ve testler.
- README ve bu CHANGELOG.
