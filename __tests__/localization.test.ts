import { createDeviceLocalization } from '@/lib/localization';

const us = {
  languageCode: 'en',
  languageTag: 'en-US',
  languageScriptCode: null,
  languageRegionCode: 'US',
  regionCode: 'US',
  currencyCode: 'USD',
  temperatureUnit: 'fahrenheit',
} as const;

const turkishInUs = { ...us, languageTag: 'tr-TR', languageCode: 'tr', languageRegionCode: 'TR' };
const englishInTurkey = {
  ...us,
  regionCode: 'TR',
  currencyCode: 'TRY',
  temperatureUnit: 'celsius',
} as const;

test('uses device preferences in order and falls back to English', () => {
  const unsupported = { ...us, languageTag: 'fr-US', languageCode: 'fr' };
  expect(createDeviceLocalization([unsupported, turkishInUs, us]).language).toBe('tr');
  expect(createDeviceLocalization([unsupported]).language).toBe('en');
});

test('uses region independently of the UI language', () => {
  const localization = createDeviceLocalization([englishInTurkey]);
  expect(localization.language).toBe('en');
  expect(localization.formatTemperature(0)).toBe('0°C');
  expect(localization.formatCurrency(24.5)).toBe(
    new Intl.NumberFormat('en-TR', { style: 'currency', currency: 'TRY' }).format(24.5),
  );

  const date = new Date('2026-12-14T12:00:00Z');
  const options = { dateStyle: 'short', timeZone: 'UTC' } as const;
  expect(localization.formatDate(date, options)).toBe(
    new Intl.DateTimeFormat('en-TR', options).format(date),
  );
});

test('converts temperature and uses the actual currency when one is supplied', () => {
  const localization = createDeviceLocalization([turkishInUs]);
  expect(localization.language).toBe('tr');
  expect(localization.formatTemperature(20)).toBe('68°F');
  expect(localization.formatCurrency(24.5, 'EUR')).toBe(
    new Intl.NumberFormat('tr-US', { style: 'currency', currency: 'EUR' }).format(24.5),
  );
});
