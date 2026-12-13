import { useLocales, type Locale } from 'expo-localization';

import type { AppLanguage } from '@/lib/translations';

type DeviceLocale = Pick<
  Locale,
  | 'languageCode'
  | 'languageTag'
  | 'languageScriptCode'
  | 'languageRegionCode'
  | 'regionCode'
  | 'currencyCode'
  | 'temperatureUnit'
>;

export function createDeviceLocalization(locales: readonly [DeviceLocale, ...DeviceLocale[]]) {
  const device = locales[0];
  const preferred = locales.find(
    ({ languageCode }) => languageCode === 'tr' || languageCode === 'en',
  );
  const language: AppLanguage = preferred?.languageCode === 'tr' ? 'tr' : 'en';
  const locale =
    device.regionCode && device.languageCode && device.regionCode !== device.languageRegionCode
      ? [device.languageCode, device.languageScriptCode, device.regionCode]
          .filter(Boolean)
          .join('-')
      : device.languageTag;
  const currency = device.currencyCode;
  const temperatureUnit = device.temperatureUnit ?? 'celsius';

  return {
    language,
    currency,
    temperatureUnit,
    formatDate(date: Date, options: Intl.DateTimeFormatOptions = { dateStyle: 'short' }) {
      return new Intl.DateTimeFormat(locale, options).format(date);
    },
    formatCurrency(amount: number, currencyCode = currency) {
      const options: Intl.NumberFormatOptions | undefined = currencyCode
        ? { style: 'currency', currency: currencyCode }
        : undefined;
      return new Intl.NumberFormat(locale, options).format(amount);
    },
    formatTemperature(celsius: number) {
      const fahrenheit = temperatureUnit === 'fahrenheit';
      const temperature = fahrenheit ? (celsius * 9) / 5 + 32 : celsius;
      const value = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(temperature);
      return `${value}°${fahrenheit ? 'F' : 'C'}`;
    },
  };
}

export function useDeviceLocalization() {
  return createDeviceLocalization(useLocales());
}
