import { icons } from '@/constants/icons';
import { images } from '@/constants/images';
import { Image, ScrollView, Text, View } from 'react-native';
import SearchBar from '@/components/SearchBar';
import { useRouter } from 'expo-router';

export default function Index() {
  const router = useRouter();
  return (
    <View className="z-0 flex-1 bg-primary">
      <Image source={images.bg} className="absolute w-full"></Image>
      <ScrollView
        className="flex-1 px-5"
        contentContainerStyle={{ minHeight: '100%', paddingBottom: 10 }}
      >
        <Image
          source={icons.logo}
          className="w-12 h-10 mx-auto mt-20 mb-5"
        ></Image>
        <View className="w-full">
          <SearchBar
            onPress={() => {
              router.push('/search');
            }}
            placeholder="Search for a movie"
          />
        </View>
      </ScrollView>
    </View>
  );
}
