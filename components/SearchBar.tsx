import { icons } from '@/constants/icons';
import { Image, TextInput, View } from 'react-native';

interface Prop {
  placeholder: string;
  onPress?: () => void;
}

const SearchBar = ({ placeholder, onPress }: Prop) => {
  return (
    <View className="flex flex-row items-center gap-2 px-5 py-4 rounded-full bg-dark-200">
      <Image
        source={icons.search}
        resizeMode="contain"
        tintColor={'#ab8bff'}
      ></Image>
      <TextInput
        onPress={onPress}
        value=""
        placeholder={placeholder}
        placeholderTextColor={'#a8b5db'}
        onChangeText={() => {}}
      ></TextInput>
    </View>
  );
};

export default SearchBar;
