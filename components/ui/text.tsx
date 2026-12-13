// Adapted from React Native Reusables' Uniwind Text component (MIT, see LICENSE).
import { Slot } from '@rn-primitives/slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { createContext, useContext, type ComponentProps } from 'react';
import { Text as RNText } from 'react-native';

import { cn } from '@/lib/utils';

const textVariants = cva('text-foreground', {
  variants: {
    variant: {
      default: 'type-body',
      title: 'type-title',
      button: 'type-button',
      h1: 'type-brand text-center',
    },
  },
});

type TextProps = ComponentProps<typeof RNText> &
  VariantProps<typeof textVariants> & { asChild?: boolean };

export const TextClassContext = createContext<string | undefined>(undefined);

export function Text({ className, asChild = false, variant = 'default', ...props }: TextProps) {
  const textClass = useContext(TextClassContext);
  const Component = asChild ? Slot : RNText;

  return (
    <Component
      className={cn(textVariants({ variant }), textClass, className)}
      role={variant === 'h1' ? 'heading' : undefined}
      {...props}
    />
  );
}
