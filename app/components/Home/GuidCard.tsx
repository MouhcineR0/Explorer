import { Entypo } from '@expo/vector-icons'
import { LinearGradient } from 'expo-linear-gradient'
import React, { useEffect } from 'react'
import { Image, Pressable, StyleSheet, Text, View } from 'react-native'
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withSequence,
    withSpring,
    withTiming
} from 'react-native-reanimated'
import { fallbackGuideHighlight, HomeGuideHighlight } from '../../data/homeContent'

type GuidCardProps = {
    guide?: HomeGuideHighlight;
};

const GuidCard = ({ guide = fallbackGuideHighlight }: GuidCardProps) => {
    const pulseAnimation = useSharedValue(1);
    const badgeRotate = useSharedValue(0);
    const imageRotate = useSharedValue(-8);

    useEffect(() => {
        // Pulse animation for live indicator
        pulseAnimation.value = withRepeat(
            withSequence(
                withTiming(1.3, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
                withTiming(1, { duration: 1000, easing: Easing.inOut(Easing.ease) })
            ),
            -1,
            false
        );

        // Badge rotation animation
        badgeRotate.value = withRepeat(
            withSequence(
                withTiming(-5, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
                withTiming(5, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
                withTiming(0, { duration: 1500, easing: Easing.inOut(Easing.ease) })
            ),
            -1,
            false
        );

        // Subtle image rotation
        imageRotate.value = withRepeat(
            withSequence(
                withSpring(-12, { damping: 5 }),
                withSpring(-8, { damping: 5 })
            ),
            -1,
            true
        );
    }, [badgeRotate, imageRotate, pulseAnimation]);

    const pulseStyle = useAnimatedStyle(() => ({
        transform: [{ scale: pulseAnimation.value }],
    }));

    const badgeStyle = useAnimatedStyle(() => ({
        transform: [{ rotate: `${badgeRotate.value}deg` }],
    }));

    const imageStyle = useAnimatedStyle(() => ({
        transform: [{ rotate: `${imageRotate.value}deg` }],
    }));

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
            <Animated.View 
                style={[pulseStyle]}
                className='w-2 h-2 bg-yellow-300 rounded-full relative top-[1px]' 
            />
            <Text
                className='text-gray-100 tracking-[3px] text-xs'
                style={{ fontFamily: 'PoppinsMed' }}
            >
                {guide.statusLabel}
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
            {guide.name}
            </Text>
            <Text
            className='text-[26px] text-[#FDBA74]'
            style={{ fontFamily: 'PoppinsBold' }}
            >
            {guide.subtitle}
            </Text>
        </View>

        {/* description */}
        <Text
            className='mt-4 text-gray-200 w-[70%] text-[13px]'
            style={{ fontFamily: 'PoppinsMed', lineHeight: 20 }}
        >
            {guide.description}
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
            <Animated.View 
                style={[badgeStyle]}
                className='absolute -top-4 right-0 bg-[#F97316] px-3 py-1 rounded-full z-10 shadow-md shadow-black/40'
            >
                <Text
                className='text-white text-xs'
                style={{ fontFamily: 'PoppinsMed' }}
                >
                {guide.badgeLabel}
                </Text>
            </Animated.View>

            {/* guide card */}
            <Animated.View
                style={[imageStyle]}
                className='w-28 h-28 bg-[#22C55E] rounded-3xl items-center justify-center shadow-lg shadow-black/40'
            >
                <Image
                source={{ uri: guide.image }}
                resizeMode='contain'
                className='w-20 h-20'
                />
            </Animated.View>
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