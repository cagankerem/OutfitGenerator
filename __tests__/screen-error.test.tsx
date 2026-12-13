import { useLocales, type Locale } from 'expo-localization';
import { fireEvent, renderRouter, screen } from 'expo-router/testing-library';
import { Text } from 'react-native';

import * as layout from '@/app/_layout';
import { AppError } from '@/lib/errors';

// Jest does not run Metro's CSS transform.
jest.mock('../global.css', () => ({}));
jest.mock('@/lib/theme', () => ({
  useNavigationTheme: () => jest.requireActual('expo-router').DefaultTheme,
}));
jest.mock('expo-font', () => ({ useFonts: () => [true] }));

jest.mock('expo-localization', () => ({ useLocales: jest.fn() }));

test.each([
  ['tr-TR', new AppError('network'), 'İnternet bağlantını kontrol et.', 'Tekrar dene'],
  ['en-US', new Error('private@example.com'), 'This screen couldn’t load.', 'Try again'],
] as const)(
  'ekran hatasından aynı rotada kurtulabilir (%s)',
  async (locale, error, message, retry) => {
    jest
      .mocked(useLocales)
      .mockReturnValue([{ languageCode: locale.split('-')[0], languageTag: locale } as Locale]);

    let shouldFail = true;
    function ExampleScreen() {
      if (shouldFail) throw error;
      return <Text>Ready</Text>;
    }

    await renderRouter({ _layout: layout, example: ExampleScreen }, { initialUrl: '/example' });
    expect(screen.getByText(message)).toBeVisible();
    expect(screen.queryByText(error.message)).toBeNull();

    shouldFail = false;
    await fireEvent.press(screen.getByRole('button', { name: retry }));
    expect(screen.getByText('Ready')).toBeVisible();
    expect(screen).toHavePathname('/example');
  },
);
