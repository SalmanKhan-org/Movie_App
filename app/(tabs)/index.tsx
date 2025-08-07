import { icons } from "@/assets/constants/icons";
import { images } from "@/assets/constants/images";
import MovieCard from "@/components/MovieCard";
import SearchBar from "@/components/SearchBar";
import useFetch from "@/services/useFetch";
import { Movie } from "@/types/movie";
import { useFocusEffect, useRouter } from "expo-router";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Text,
  View,
  ListRenderItemInfo,
} from "react-native";
import { fetchMovies } from "../../services/api";
import "../global.css"; // Import global styles
import { getTrendingMovies } from "@/services/appwrite";
import TrendingCard from "../../components/TrendingCard";
import React from "react";

export default function Index() {
  const router = useRouter();

  const {
    data: trendingMovies,
    loading: trendingMoviesLoading,
    error: trendingMoviesError,
    refetch
  } = useFetch(getTrendingMovies, true);

  const {
    data: movies,
    loading: moviesLoading,
    error: moviesError,
  } = useFetch<Movie[]>(() => fetchMovies(""), true);

  useFocusEffect(
      React.useCallback(() => {
        refetch();
      }, [])
    );
  const loadingState = trendingMoviesLoading || moviesLoading;
  const errorState = trendingMoviesError || moviesError;

  const renderHeader = () => (
    <>
      <Image source={images.bg} className="absolute z-0 w-full" resizeMode="stretch" />
      <View className="w-full flex items-center justify-center mt-20 mb-10">
        <Image source={icons.logo} className="w-12 h-10 " />
      </View>
      <SearchBar placeholder="Search For a Movie" />
      {trendingMovies && trendingMovies.length > 0 && (
        <View className="mt-10">
          <Text className="text-lg text-white font-bold mt-5 mb-3">Popular Movies</Text>
          <FlatList
            data={trendingMovies}
            keyExtractor={(item) => item.movie_id.toString()}
            renderItem={({ item, index }) => (
              <TrendingCard movie={item} index={index} />
            )}
            horizontal
            showsHorizontalScrollIndicator={false}
            ItemSeparatorComponent={() => <View className="w-2" />}
          />
        </View>
      )}
      <Text className="text-lg text-white font-bold mt-5 mb-3">Latest Movies</Text>
    </>
  );

  const renderMovieItem = ({ item }: ListRenderItemInfo<Movie>) => (
    <MovieCard
      id={item.id}
      title={item.title}
      poster_path={item.poster_path}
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
    <View className="flex-1 bg-primary px-2">
      <FlatList
        data={movies ?? []}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderMovieItem}
        numColumns={3}
        columnWrapperStyle={{
          justifyContent: "flex-start",
          gap: 20,
          marginRight: 5,
          marginBottom: 10,
        }}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
