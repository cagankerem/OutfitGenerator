import { DarkTheme, DefaultTheme, type Theme } from 'expo-router';
import { useCSSVariable, useUniwind } from 'uniwind';

export function useNavigationTheme(): Theme {
  const { theme } = useUniwind();
  const base = theme === 'dark' ? DarkTheme : DefaultTheme;
  const [background, border, card, notification, primary, text] = useCSSVariable([
    '--color-background',
    '--color-border',
    '--color-card',
    '--color-destructive',
    '--color-primary',
    '--color-foreground',
  ]);

  return {
    ...base,
    colors: {
      background: String(background ?? base.colors.background),
      border: String(border ?? base.colors.border),
      card: String(card ?? base.colors.card),
      notification: String(notification ?? base.colors.notification),
      primary: String(primary ?? base.colors.primary),
      text: String(text ?? base.colors.text),
    },
  };
}
