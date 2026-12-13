import { expo } from '@/app.json';
import { version } from '@/package.json';

test('Expo ve npm sürümleri eşleşir', () => {
  expect(expo.version).toBe(version);
});
