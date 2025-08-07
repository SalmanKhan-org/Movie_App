import { icons } from '@/assets/constants/icons';
import { fetchMovieDetails } from '@/services/api';
import { saveMovie } from '@/services/appwrite';
import useFetch from '@/services/useFetch';
import { router, useLocalSearchParams } from 'expo-router'
import React, { Component } from 'react'
import { Alert, Image, ScrollView, Text, TouchableOpacity, View } from 'react-native'

interface MovieInfoProps {
  label: string;
  value: string | number | null;
}

const MovieInfo = ({ label, value }: MovieInfoProps) => {
  return (
    <View className='flex flex-col items-start justify-center mt-5'>
      <Text className='text-light-300 font-normal text-sm'>
        {label}
      </Text>
      <Text className='text-white font-bold text-sm mt-2'>{value || 'NA'}</Text>
    </View>
  )
}

const MovieDetails = () => {
  const { id } = useLocalSearchParams();


  const { data: movie, loading } = useFetch(() => fetchMovieDetails(id as string), true)

  const handleSaveMovie = async () => {
    try {
      await saveMovie(movie); // movie should be a full movie object
      Alert.alert("Success", "Movie saved!");
    } catch (err: any) {
      Alert.alert(err.message);
    }
  }
  if (loading) return <Text className='text-white text-center mt-10'>Loading...</Text>
  return (
    <View className="flex-1 bg-primary">
      <ScrollView contentContainerStyle={{ paddingBottom: 80 }}>
        <View className='relative'>
          <Image
            source={{
              uri: movie?.poster_path
                ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                : 'https://via.placeholder.com/500x750/1a1a1a/ffffff?text=No+Image',
            }}
            style={{ width: '100%', height: 550, alignSelf: 'center' }}
            resizeMode="stretch"
          />

          <View className='absolute bottom-2 right-4 bg-dark-200 p-6 rounded-full flex items-center justofy-center'>
            <Image source={icons.play} tintColor={'#fff'} className='size-6' />
          </View>

        </View>
        <View className='flex flex-col items-start justify-center mt-5 px-5'>
          <Text className='text-xl text-white font-bold'>{movie?.title}</Text>
          <View className='flex flex-row items-center gap-x-1 mt-1 '>
            <Text className='text-light-300 text-sm'>{movie?.release_date?.split('-')[0]}</Text>
            <Text className='text-sm text-light-300'>{movie?.runtime}m</Text>
          </View>
          <View className='flex flex-row max-w-fit items-center bg-dark-200 py-2 rounded-md gap-x-1 mt-2'>
            <Image source={icons.star} className='size-4' />
            <Text className='text-xs text-white font-bold uppercase'>{movie?.vote_average.toFixed(1)}/10</Text>
            <Text className='text-sm text-light-300'>({movie?.vote_count} votes)</Text>
          </View>
          <MovieInfo label='Overview' value={movie?.overview} />
          <MovieInfo label='Genres' value={movie?.genres?.map((g: any) => g?.name).join(' - ') || 'N/A'} />
          <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
            <View style={{ marginRight: 60 }}>
              <MovieInfo label='Budget' value={`$${(movie?.budget / 1_000_000).toFixed(1)} million`} />
            </View>
            <View>
              <MovieInfo label='Revenue' value={`$${(movie?.revenue / 1_000_000).toFixed(1)} million`} />
            </View>
          </View>

          <MovieInfo label='Production Companies' value={movie?.production_companies.map((c: any) => c.name).join(' - ') || 'N/A'} />

        </View>

      </ScrollView>

      <View className='absolute bottom-5 left-0 right-0 px-5 flex-row justify-between items-center'>
        {/* Go Back Button */}
        <TouchableOpacity
          onPress={() => router.back()}
          className='bg-purple-500 rounded-lg py-3 flex-row items-center justify-center w-[48%] z-50'
        >
          <Image className='size-5 mr-1 mt-0.5 rotate-180' tintColor={'#ffffff'} source={icons.arrow} />
          <Text className='text-white font-semibold text-base'>Go Back</Text>
        </TouchableOpacity>

        {/* Save Button */}
        <TouchableOpacity
        onPress={handleSaveMovie}
          className='bg-purple-500 rounded-lg py-3 flex-row items-center justify-center w-[48%] z-50'
        >
          <Image className='size-5 mr-1 mt-0.5' tintColor={'#ffffff'} source={icons.save} />
          <Text className='text-white font-semibold text-base'>Save</Text>
        </TouchableOpacity>
      </View>


    </View>
  )
}
export default MovieDetails