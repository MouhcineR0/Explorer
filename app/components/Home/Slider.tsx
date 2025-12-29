import { useEffect, useRef, useState } from 'react';
import { FlatList, ImageBackground, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

const Slider = () => {
  
  const { width } = useWindowDimensions();
  const cardWidth = width * 0.9;
  const [activeIndex, setActiveIndex] = useState(500); // Start in middle for infinite scroll
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => {
        const nextIndex = prevIndex + 1;
        flatListRef.current?.scrollToIndex({
          index: nextIndex,
          animated: true,
        });
        return nextIndex;
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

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

  // infinite scroll by repeating slides
  const infiniteSlides = Array.from({ length: 1000 }, (_, i) => ({
    ...slides[i % slides.length],
    uniqueId: i,
  }));

  return (
        <FlatList
          ref={flatListRef}
          data={infiniteSlides}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          snapToInterval={width}
          decelerationRate="fast"
          initialScrollIndex={500}
          getItemLayout={(data, index) => ({
            length: width,
            offset: width * index,
            index,
          })}
          onMomentumScrollEnd={(event) => {
            const index = Math.round(event.nativeEvent.contentOffset.x / width);
            setActiveIndex(index);
          }}
          keyExtractor={(item) => item.uniqueId.toString()}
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
                <View
                  style={{
                    backgroundColor: "#F97316",
                    alignSelf: "flex-start",
                    paddingHorizontal: 10,
                    paddingVertical: 4,
                    borderRadius: 999,
                    marginBottom: 8,
                  }}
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
                </View>

                <Text
                  style={{
                    color: "white",
                    fontSize: 26,
                    fontWeight: "800",
                    marginBottom: 4,
                  }}
                >
                  {item.title}
                </Text>

                <Text
                  style={{
                    color: "#E5E7EB",
                    fontSize: 14,
                    marginBottom: 12,
                  }}
                >
                  {item.subtitle}
                </Text>

                <View
                  style={{
                    flexDirection: "row",
                    gap: 6,
                  }}
                >
                  {slides.map((_, dotIndex) => {
                    const isActive = dotIndex === (activeIndex % slides.length);
                    return (
                      <View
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