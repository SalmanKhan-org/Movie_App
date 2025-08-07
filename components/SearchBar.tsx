import { icons } from '@/assets/constants/icons'
import React, { Component } from 'react'
import { Image, Text, TextInput, View } from 'react-native'
interface SearchBarProps {
  placeholder?: string;
  onChangeText?: (text: string) => void;
  value?: string;
}
export default function  SearchBar({placeholder ,  value, onChangeText}: SearchBarProps) { 
  return (
      <View className='flex flex-row items-center bg-dark-200 rounded-full px-5 py-2'>
        <Image source={icons.search} className='
        size-5 ' resizeMode='contain'  tintColor={'#ab8bff'}/>
        <TextInput 
        placeholder={placeholder}
        value={value}
        placeholderTextColor='#a8b5db'
        onChangeText={onChangeText}
        className='flex-1 ml-2 text-white'
        /> 
      </View>
    )
}

