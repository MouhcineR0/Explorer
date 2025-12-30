import { Entypo } from '@expo/vector-icons'
import { LinearGradient } from 'expo-linear-gradient'
import React from 'react'
import { Image, Pressable, StyleSheet, Text, View } from 'react-native'

const GuidCard = () => {
    return (
        <>
        <View className='mt-6 mx-5'>
            <LinearGradient
                colors={['#0F172A', '#111827', '#7C2D12']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0.6 }}
                style={styles.card}
            >
        {/* header */}
        <View className='flex-row justify-between items-center'>
            <View className='flex flex-row items-center gap-2'>
            <View className='w-2 h-2 bg-yellow-300 rounded-full relative top-[1px]' />
            <Text
                className='text-gray-100 tracking-[3px] text-xs'
                style={{ fontFamily: 'PoppinsMed' }}
            >
                LIVE GUIDES
            </Text>
            </View>
            <View className='p-2 rounded-full bg-white/10 border border-white/20'>
            <Entypo name="compass" size={22} color="white" />
            </View>
        </View>

        {/* title */}
        <View className='mt-5'>
            <Text
            className='text-white text-[26px]'
            style={{ fontFamily: 'PoppinsBold' }}
            >
            Experience
            </Text>
            <Text
            className='text-[26px] text-[#FDBA74]'
            style={{ fontFamily: 'PoppinsBold' }}
            >
            Authenticity.
            </Text>
        </View>

        {/* description */}
        <Text
            className='mt-4 text-gray-200 w-[70%] text-[13px]'
            style={{ fontFamily: 'PoppinsMed', lineHeight: 20 }}
        >
            Connect with passionate locals for tours you won't find in books.
        </Text>

    {/* CTA + image */}
    <View className='mt-4 flex-row items-end justify-between'>
            <Pressable>
            <View className='flex-row items-center bg-white rounded-full px-5 py-3 shadow-lg shadow-black/30'>
                <Text
                className='text-[#111827] text-sm mr-2'
                style={{ fontFamily: 'PoppinsMed' }}
                >
                Meet Guides
                </Text>
                <Entypo name="chevron-right" size={18} color="#111827" />
            </View>
            </Pressable>

            <View className='relative mr-1'>
            {/* concentric rings */}
            <View className='absolute -bottom-3 -left-3 w-24 h-24 rounded-full border border-white/10' />
            <View className='absolute -bottom-6 -left-6 w-32 h-32 rounded-full border border-white/5' />

            {/* badge */}
            <View className='absolute -top-4 right-0 bg-[#F97316] px-3 py-1 rounded-full z-10 shadow-md shadow-black/40'>
                <Text
                className='text-white text-xs'
                style={{ fontFamily: 'PoppinsMed' }}
                >
                Top Rated
                </Text>
            </View>

            {/* guide card */}
            <View
                className='w-28 h-28 bg-[#22C55E] rounded-3xl items-center justify-center shadow-lg shadow-black/40'
                style={{ transform: [{ rotate: '-8deg' }] }}
            >
                <Image
                source={require('../../../assets/images/guide.png')}
                resizeMode='contain'
                className='w-20 h-20'
                />
            </View>
            </View>
        </View>
        </LinearGradient>
    </View>
    </>
  )
}

export default GuidCard

const styles = StyleSheet.create({
    card: {
        borderRadius: 24,
        paddingHorizontal: 24,
        paddingVertical: 24,
        overflow: 'hidden',
    },
})