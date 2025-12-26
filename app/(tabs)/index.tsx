import { MaterialIcons } from "@expo/vector-icons";
import { Link, usePathname } from "expo-router";
import { FlatList, ImageBackground, StatusBar, Text, useWindowDimensions, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// import './global.css';

export default function Index() {
  
  const insets = useSafeAreaInsets();

  const pathname = usePathname();

  // isActive in react native
  const ColorLink = (LinkProp : string) : any => {
    return LinkProp == pathname ? "#0F3D5E" : "#e5e7eb";
  }
  
  const { width } = useWindowDimensions();
  const cardWidth = width * 0.9;

 const slides = [
  {
    id: 1,
    title: "Marrakech",
    subtitle: "The Red City awaits you",
    badge: "TOP DESTINATION",
    image: require("../../assets/images/marrakech.png"),
  },
  {
    id: 2,
    title: "Sahara Desert",
    subtitle: "Endless dunes and sunsets",
    badge: "ADVENTURE",
    image: require("../../assets/images/marrakech.png"),
  },
  {
    id: 3,
    title: "Chefchaouen",
    subtitle: "The Blue Pearl of Morocco",
    badge: "CITY BREAK",
    image: require("../../assets/images/marrakech.png"),
  },
];
  return (
    <>
      {/* header problem in android */}
      <StatusBar barStyle="white-content" backgroundColor="black" />

      <View className="flex-row justify-between items-center border-b-[2px] border-b-gray-50 py-2 mt-1">
        <MaterialIcons name="travel-explore" size={39} color={"#0F3D5E"}/>
        <Link href="/Login" className="text-blue-950 " style={{fontFamily : "PoppinsMed"}}>
          <Text>Login</Text>
        </Link>
      </View>

      {/* content */}
      <View className="flex-1 justify-center items-center z-[1]">
        <FlatList
          data={slides}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: (width - cardWidth) / 2,
          }}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View
              style={{
                width: cardWidth,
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
                  }}
                >
                  {item.subtitle}
                </Text>
              </ImageBackground>
            </View>
          )}
        />
      </View>
    </>
  );
}
