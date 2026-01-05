import { useEffect, useRef, useState } from 'react';
import { FlatList, ImageBackground, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming
} from 'react-native-reanimated';

const Slider = () => {
  
  const { width } = useWindowDimensions();
  const cardWidth = width * 0.9;
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  
  // Animated values
  const badgeScale = useSharedValue(1);
  const titleOpacity = useSharedValue(0);
  const subtitleOpacity = useSharedValue(0);

  const slides = [
    {
      id: 1,
      title: "Marrakech",
      subtitle: "The Red City awaits you",
      badge: "TOP DESTINATION",
      image: require("../../../assets/images/marrakech.png"),
    },
    {
      id: 2,
      title: "Sahara Desert",
      subtitle: "Endless dunes and sunsets",
      badge: "ADVENTURE",
      image: require("../../../assets/images/sahara.jpg"),
    },
    {
      id: 3,
      title: "Chefchaouen",
      subtitle: "The Blue Pearl of Morocco",
      badge: "CITY BREAK",
      image: require("../../../assets/images/chefchaoun.png"),
    },
  ];

  useEffect(() => {
    // Badge pulse animation
    badgeScale.value = withRepeat(
      withSequence(
        withTiming(1.1, { duration: 800, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 800, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      false
    );

    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % slides.length;
        flatListRef.current?.scrollToIndex({
          index: nextIndex,
          animated: true,
        });
        return nextIndex;
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Fade in title and subtitle when slide changes
    titleOpacity.value = 0;
    subtitleOpacity.value = 0;
    
    titleOpacity.value = withTiming(1, { duration: 600, easing: Easing.out(Easing.ease) });
    subtitleOpacity.value = withSequence(
      withTiming(0, { duration: 200 }),
      withTiming(1, { duration: 600, easing: Easing.out(Easing.ease) })
    );
  }, [activeIndex]);

  const badgeAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: badgeScale.value }],
  }));

  const titleAnimatedStyle = useAnimatedStyle(() => ({
    opacity: titleOpacity.value,
  }));

  const subtitleAnimatedStyle = useAnimatedStyle(() => ({
    opacity: subtitleOpacity.value,
  }));

  return (
    <FlatList
      ref={flatListRef}
      data={slides}
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      snapToInterval={width}
      decelerationRate="fast"
      initialScrollIndex={0}
      getItemLayout={(data, index) => ({
        length: width,
        offset: width * index,
        index,
      })}
      onMomentumScrollEnd={(event) => {
        const index = Math.round(event.nativeEvent.contentOffset.x / width);
        setActiveIndex(index % slides.length);
      }}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <View
          style={{
            width: width,
            alignItems: "center",
          }}
        >
          <ImageBackground
            source={item.image}
            style={{
              width: cardWidth,
              height: 220,
              borderRadius: 24,
              overflow: "hidden",
              padding: 16,
              justifyContent: "flex-end",
            }}
            imageStyle={{ borderRadius: 24 }}
          >
            <Animated.View
              style={[
                {
                  backgroundColor: "#F97316",
                  alignSelf: "flex-start",
                  paddingHorizontal: 10,
                  paddingVertical: 4,
                  borderRadius: 999,
                  marginBottom: 8,
                },
                badgeAnimatedStyle,
              ]}
            >
              <Text
                style={{
                  color: "white",
                  fontSize: 10,
                  fontWeight: "700",
                }}
              >
                {item.badge}
              </Text>
            </Animated.View>

            <Animated.Text
              style={[
                {
                  color: "white",
                  fontSize: 26,
                  fontWeight: "800",
                  marginBottom: 4,
                },
                titleAnimatedStyle,
              ]}
            >
              {item.title}
            </Animated.Text>

            <Animated.Text
              style={[
                {
                  color: "#E5E7EB",
                  fontSize: 14,
                  marginBottom: 12,
                },
                subtitleAnimatedStyle,
              ]}
            >
              {item.subtitle}
            </Animated.Text>

            <View
              style={{
                flexDirection: "row",
                gap: 6,
              }}
            >
              {slides.map((_, dotIndex) => {
                const isActive = dotIndex === (activeIndex % slides.length);
                return (
                  <Animated.View
                    key={dotIndex}
                    style={{
                      width: isActive ? 8 : 6,
                      height: isActive ? 8 : 6,
                      borderRadius: 999,
                      backgroundColor: isActive
                        ? "#F97316"
                        : "rgba(255,255,255,0.5)",
                    }}
                  />
                );
              })}
            </View>
          </ImageBackground>
        </View>
      )}
    />
  );
}

export default Slider

const styles = StyleSheet.create({})