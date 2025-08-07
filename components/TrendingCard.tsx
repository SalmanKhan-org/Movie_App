import { Link } from 'expo-router'
import React, { Component } from 'react'
import { Image, Text, TouchableOpacity, View } from 'react-native'
import MaskedView from '@react-native-masked-view/masked-view';
import { images } from '@/assets/constants/images';
import { icons } from '@/assets/constants/icons';
import { TrendingCardProps, TrendingMovie } from '@/types/movie';
import { updateClickCount } from '@/services/appwrite';



const TrendingCard: React.FC<TrendingCardProps> = ({ movie, index }) => {
      const handleClick = async()=>{
            await updateClickCount({ id:movie.movie_id, title:movie.title, poster_path:movie.poster_url });
        }
    return (
        <Link href={`/movies/${movie.movie_id}`} asChild>
            <TouchableOpacity className='w-36 relative pl-2' onPress={handleClick}>
                <Image
                    source={{
                        uri: movie.poster_url ? `https://image.tmdb.org/t/p/w500${movie?.poster_url}` : 'https://placeholder.co/600*400/1a1a1a/ffffff.png'
                    }}
                    className='w-full h-48 rounded-lg'
                    resizeMode='cover'
                />
                <View className='absolute top-1 right-2 bg-dark-200 p-4 rounded-full flex items-center justofy-center'>
                    <Image source={icons.play} tintColor={'#fff'} className='size-5' />
                </View>
                <View className='absolute bottom-9 -left-3.5 px-2 py-1 rounded-full '>
                    <MaskedView
                        maskElement={
                            <Text className='text-white font-bold text-6xl'>
                                {index + 1}
                            </Text>
                        }
                    >
                        <Image
                            source={images.rankingGradient}
                            className='size-14'
                            resizeMode='cover'
                        />
                    </MaskedView>
                </View>
                <Text className='text-sm text-white font-bold mt-2' numberOfLines={2}>{movie.title}</Text>

            </TouchableOpacity>
        </Link>
    )
}

export default TrendingCard;

