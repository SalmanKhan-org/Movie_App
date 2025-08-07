import { icons } from '@/assets/constants/icons'
import { updateClickCount } from '@/services/appwrite'
import { Movie } from '@/types/movie'
import { Link } from 'expo-router'
import React, { Component } from 'react'
import { Image, Text, TouchableOpacity, View } from 'react-native'

export default function MovieCard({ id, poster_path, title, vote_average, release_date }: Movie) {
    const handleClick = async()=>{
        await updateClickCount({ id, title, poster_path });
    }
    return (
        // @ts-ignore
        <Link href={`/movies/${id}`} asChild>
            <TouchableOpacity className='w-[30%] relative' onPress={handleClick}>
                <Image
                    source={{
                        uri: poster_path ? `https://image.tmdb.org/t/p/w500${poster_path}` : 'https://placeholder.co/600*400/1a1a1a/ffffff.png'
                    }}
                    className='w-full h-52 rounded-lg'
                    resizeMode='cover'
                />
                <View className='absolute top-2 right-2 bg-dark-200 p-4 rounded-full flex items-center justofy-center'>
                    <Image source={icons.play} tintColor={'#fff'} className='size-5'/>
                </View>
                <Text className='text-sm text-white font-bold mt-2' numberOfLines={1}>{title}</Text>
                <View className='flex-row items-center justify-start gap-x-1'>
                    <Image source={icons.star} className='size-4' />
                    <Text className='text-xs text-white font-bold uppercase'>{vote_average.toFixed(1)}</Text>
                </View>
                <View className='flex flex-row items-center justify-between mt-1'>
                    <Text className='text-xs font-medium text-light-300 mt-1'>{release_date?.split('-')[0]}</Text>
                    {/* <Text className='text-xs text-white font-medium uppercase'>Movie</Text> */}
                </View>
            </TouchableOpacity>
        </Link>
    )
}
