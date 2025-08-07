import { icons } from '@/assets/constants/icons';
import { images } from '@/assets/constants/images';
import MovieCard from '@/components/MovieCard';
import TrendingCard from '@/components/TrendingCard';
import { getFavoriteMovies, getSavedMovies } from '@/services/appwrite';
import useFetch from '@/services/useFetch';
import { useFocusEffect } from 'expo-router';
import React from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Text,
  View,
  ListRenderItemInfo,
} from 'react-native';

export default function Saved() {
  const { data: savedMovies, loading, error, refetch } = useFetch(getSavedMovies, true);
  const { data: favoriteMovies, loading: favLoading, error: favError, refetch: refetchFavorites } = useFetch(getFavoriteMovies, true);

  const loadingState = loading || favLoading;
  const errorState = error || favError;

  useFocusEffect(
    React.useCallback(() => {
      refetch();
      refetchFavorites();
    }, [])
  );

  const renderHeader = () => (
    <View className="w-full flex items-center justify-center mt-20 mb-10">
      <Image source={icons.logo} className="w-12 h-10 "  />
    </View>
  );

  const renderPopularMovies = () => (
    favoriteMovies && favoriteMovies.length > 0 && (
      <View className="mt-5">
        <Text className="text-lg text-white font-bold mb-3">Popular Movies</Text>
        <FlatList
          data={favoriteMovies}
          keyExtractor={(item) => item.movie_id.toString()}
          renderItem={({ item, index }) => (
            <TrendingCard movie={item} index={index} />
          )}
          horizontal
          showsHorizontalScrollIndicator={false}
          ItemSeparatorComponent={() => <View className="w-2" />}
        />
      </View>
    )
  );

  const renderEmpty = () => (
    <View className="flex flex-row items-center justify-center mt-10">
      <Text className="text-white">No Movies saved</Text>
    </View>
  );

  const renderMovieCard = ({ item }: ListRenderItemInfo<any>) => (
    <MovieCard
      id={item.movie_id}
      title={item.title}
      poster_path={item.poster_url}
      vote_average={item.vote_average}
      release_date={item.release_date}
    />
  );

  if (loadingState) {
    return (
      <View className="flex-1 bg-primary justify-center items-center">
        <ActivityIndicator size="large" color="#000fff" />
      </View>
    );
  }

  if (errorState) {
    return (
      <View className="flex-1 bg-primary justify-center items-center">
        <Text className="text-white text-center">Error fetching movies</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-primary">
      <Image source={images.bg} className="absolute z-0 w-full" resizeMode='stretch' />

      <View className='px-2'>
        <FlatList
        data={savedMovies ?? []}
        keyExtractor={(item) => item.movie_id.toString()}
        ListHeaderComponent={
          <>
            {renderHeader()}
            {renderPopularMovies()}
            <Text className="text-lg text-white font-bold mt-5 mb-3">Saved Movies</Text>
          </>
        }
        renderItem={renderMovieCard}
        numColumns={3}
        columnWrapperStyle={{
          justifyContent: 'flex-start',
          gap: 20,
          marginRight: 5,
          marginBottom: 10
        }}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={{ paddingBottom: 100 }}
      />
      </View>
    </View>
  );
}
