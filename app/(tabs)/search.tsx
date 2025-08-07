import { icons } from '@/assets/constants/icons';
import { images } from '@/assets/constants/images'
import MovieCard from '@/components/MovieCard';
import SearchBar from '@/components/SearchBar';
import { fetchMovies } from '@/services/api';
import { updateSearchCount } from '@/services/appwrite';
import useFetch from '@/services/useFetch';
import { Movie } from '@/types/movie';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react'
import { Text, View, Image, FlatList, ActivityIndicator } from 'react-native'

export default function Search() {
  const [searchTerm, setSearchTerm] = React.useState('');

  // Fetch movies using the custom useFetch hook
  const { data: movies,
    loading: moviesLoading,
    error: moviesError, refetch: loadMovies, reset } = useFetch<Movie[]>(
      () => fetchMovies(searchTerm), false
    )

  useEffect(() => {
    const timeOutId = setTimeout(async () => {
      if (searchTerm.trim()) {
        await loadMovies();
      } else {
        reset();
      }
    }, 500)

    return () => clearTimeout(timeOutId);
  }, [searchTerm]);

  useEffect(() => {
      if (movies && movies[0]) {
          updateSearchCount(searchTerm, movies[0]);
        }
  },[movies]);
  return (
    <View className="flex-1  bg-primary">
      <Image source={images.bg} className="absolute z-0 w-full " resizeMode='cover' />

      <FlatList
        data={movies ?? []}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <MovieCard id={item.id}
            title={item.title}
            poster_path={item.poster_path}
            vote_average={item.vote_average}
            release_date={item.release_date} />
        )}
        numColumns={3}
        columnWrapperStyle={{
          justifyContent: 'flex-start',
          gap: 16,
          marginVertical: 16
        }}
        className="px-2"
        contentContainerStyle={{ marginBottom: 100 }}
        scrollEnabled={true}

        ListHeaderComponent={
          <>
            <View className="w-full flex flex-row  justify-center mt-20">
              <Image source={icons.logo} className="w-12 h-10 " />
            </View>
            <View className='my-5'>
              <SearchBar
                placeholder='Search Movies Here...'
                value={searchTerm}
                onChangeText={(text: string) => setSearchTerm(text)}
              />
            </View>

            {moviesLoading && (
              <ActivityIndicator size={'large'} color={'#000fff'} className='my-1' />
            )}

            {moviesError && (
              <Text className='text-red-500 px-5 my-3'>
                Error fetching movies: {moviesError}
              </Text>
            )}

            {!moviesLoading && !moviesError && searchTerm.trim() && movies && movies.length > 0 && (
              <Text className='text-xl text-white font-bold '>
                Search Results for{' '}
                <Text className='text-purple-500'>{searchTerm}</Text>
              </Text>
            )}

          </>
        }

        ListEmptyComponent={
          !moviesLoading && !moviesError && searchTerm.trim() ? (
            <Text className='text-white text-center mt-10'>
              No movies found for "{searchTerm.trim()}"</Text>
          ) : null
        }
      />
    </View>
  )
}

