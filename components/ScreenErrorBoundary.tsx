import type { ErrorBoundaryProps } from 'expo-router';
import { Pressable, ScrollView } from 'react-native';

import { Text } from '@/components/ui/text';
import { toAppError } from '@/lib/errors';
import { useDeviceLocalization } from '@/lib/localization';
import { errorMessages } from '@/lib/translations';

export function ScreenErrorBoundary({ error, retry }: ErrorBoundaryProps) {
  const { language } = useDeviceLocalization();
  const copy = errorMessages[language];

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentInsetAdjustmentBehavior="automatic"
      contentContainerClassName="grow justify-center gap-6 px-6 py-12"
    >
      <Text role="alert" variant="title" className="text-center">
        {copy[toAppError(error).code]}
      </Text>
      <Pressable
        role="button"
        className="min-h-[52px] items-center justify-center rounded-control bg-primary px-6 py-3"
        onPress={retry}
      >
        <Text variant="button" className="text-center text-primary-foreground">
          {copy.retry}
        </Text>
      </Pressable>
    </ScrollView>
  );
}
