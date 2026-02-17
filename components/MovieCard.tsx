import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { Link } from 'expo-router';
import { icons } from '@/constants/icons';

type MovieCardProps = {
  item: Movie;
};

const MovieCard = ({ item }: MovieCardProps) => {
  const { id, poster_path, title, vote_average, release_date } = item;
  return (
    <Link href={`/movies/${id}`} asChild>
      <TouchableOpacity className="w-[30%]">
        <Image
          source={{
            uri: poster_path
              ? `https://image.tmdb.org/t/p/w500${poster_path}`
              : `https://placehold.co/600x400/1a1a1a/ffffff.png`,
          }}
          className="w-full rounded-lg h-52"
          resizeMode="cover"
        ></Image>
        <Text className="text-sm text-white" numberOfLines={1}>
          {title}
        </Text>
        <View className="flex-row items-center gap-1">
          <Image source={icons.star} className="size-4"></Image>
          <Text className="text-white ">{Math.round(vote_average / 2)}</Text>
        </View>
        <View>
          <Text className="mt-1 text-xs text-light-300 fon-medium">
            {release_date?.split('-')[0]}
          </Text>
        </View>
      </TouchableOpacity>
    </Link>
  );
};

export default MovieCard;

const styles = StyleSheet.create({});
