import { icons } from '@/constants/icons';
import { images } from '@/constants/images';
import {
  ActivityIndicator,
  FlatList,
  Image,
  ScrollView,
  Text,
  View,
} from 'react-native';
import SearchBar from '@/components/SearchBar';
import { useRouter } from 'expo-router';
import { useFetch } from '@/hooks/useFetch';
import { fetchMovies } from '@/services/api';
import MovieCard from '@/components/MovieCard';

export default function Index() {
  const router = useRouter();
  const {
    data: movies,
    loading: moviesLoading,
    error: moviesError,
  } = useFetch(() => fetchMovies({ query: '' }));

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

        {moviesLoading ? (
          <ActivityIndicator></ActivityIndicator>
        ) : moviesError ? (
          <Text>Error: {moviesError.message}</Text>
        ) : (
          <View className="flex-1">
            <SearchBar
              onPress={() => {
                router.push('/search');
              }}
              placeholder="Search for a movie"
            />
            <>
              <Text className="mt-5 mb-3 text-lg text-white">
                Latest Movies
              </Text>
              <FlatList
                data={movies}
                renderItem={({ item }) => <MovieCard item={item} />}
                keyExtractor={(item) => item.id.toString()}
                numColumns={3}
                columnWrapperStyle={{
                  justifyContent: 'flex-start',
                  gap: 20,
                  marginBottom: 10,
                  paddingRight: 5,
                }}
                className="pb-32 mt-2"
                scrollEnabled={false}
              ></FlatList>
            </>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
