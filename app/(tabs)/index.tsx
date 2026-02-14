import { icons } from '@/constants/icons';
import { images } from '@/constants/images';
import { Image, ScrollView, Text, View } from 'react-native';

export default function Index() {
  return (
    <View className="flex-1 bg-primary">
      <Image source={images.bg} className="absolute z-0 w-full"></Image>
      <ScrollView className="flex-1 px-5">
        <Image source={icons.logo} className="w-12"></Image>
      </ScrollView>
    </View>
  );
}
