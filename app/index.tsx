import { Image } from 'expo-image';
import { View } from 'react-native';

import { Text } from '@/components/ui/text';

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center gap-5 bg-background px-6">
      <Image
        source={require('@/assets/icon/icon.png')}
        style={{ width: 88, height: 88, borderRadius: 20 }}
        accessible={false}
      />
      <Text variant="h1" className="text-primary">
        Wearther
      </Text>
    </View>
  );
}
