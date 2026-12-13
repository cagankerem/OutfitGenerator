import { DefaultTheme, type Theme } from 'expo-router';
import { Uniwind } from 'uniwind';

// Keep React Native Reusables and the native stack on the same CSS values.
function color(name: string) {
  const value = Uniwind.getCSSVariable(`--color-${name}`);
  if (typeof value !== 'string') {
    throw new Error(`Missing color variable --color-${name}`);
  }
  return value;
}

export const THEME = {
  background: color('background'),
  foreground: color('foreground'),
  card: color('card'),
  popover: color('popover'),
  primary: color('primary'),
  secondary: color('secondary'),
  muted: color('muted'),
  accent: color('accent'),
  destructive: color('destructive'),
  border: color('border'),
  input: color('input'),
  ring: color('ring'),
  radius: Uniwind.getCSSVariable('--radius'),
};

export const NAV_THEME: Theme = {
  ...DefaultTheme,
  colors: {
    background: THEME.background,
    border: THEME.border,
    card: THEME.card,
    notification: THEME.destructive,
    primary: THEME.primary,
    text: THEME.foreground,
  },
};
