import { Image } from 'expo-image';
import { View } from 'react-native';

import { Text } from '@/components/ui/text';

export default function StartupScreen() {
  return (
    <View className="flex-1 items-center justify-center gap-5 bg-background px-6">
      <View className="size-[88px] overflow-hidden rounded-card-lg">
        <Image source={require('@/assets/icon/icon.png')} style={{ flex: 1 }} accessible={false} />
      </View>
      <Text variant="h1" className="text-primary">
        Wearther
      </Text>
    </View>
  );
}
