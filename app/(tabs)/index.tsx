import { FontAwesome6, MaterialCommunityIcons, MaterialIcons, Octicons } from "@expo/vector-icons";
import { Link, usePathname } from "expo-router";
import { Pressable, Text, useWindowDimensions, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// import './global.css';

export default function Index() {
  
  const insets = useSafeAreaInsets();

  const pathname = usePathname();

  // isActive in react native
  const ColorLink = (LinkProp : string) : any => {
    return LinkProp == pathname ? "#0F3D5E" : "#e5e7eb";
  }
  
  const { width } = useWindowDimensions();

  return (
    <SafeAreaView className="p-2 bg-[#FAF9F6]" style={{flex: 1}}>
      {/* header problem in android */}
      {/* <StatusBar barStyle="white-content" backgroundColor="black" /> */}
      
      {/* navigation bottom */}

      <View className="absolute  bottom-4 z-10" style={{
          position: 'absolute',
          bottom: insets.bottom + 10, // safe distance from navigation bar
          left: 0,
          right: 0,
          alignItems: 'center'
        }}>
        <View className={`${width > 500 ? "w-[450px]" :  "w-[90%]"} rounded-xl bg-white/95 h-3 flex-row justify-between items-center px-8 py-9`}>
          <View>
            <Link href={"/"} asChild>
              <Pressable>
                <Octicons name="home-fill" size={22} color={ColorLink("/")}/>
              </Pressable>
            </Link>
          </View>
          <View>
            <Link href={"/Love"}>
              {/* <Pressable> */}
                <Octicons name="heart-fill" size={22} color={ColorLink("/Love")}/>
              {/* </Pressable> */}
            </Link>
          </View>
          <View>
            <View className="relative bottom-4 rounded-full bg-white shadow-md p-1">
              <View className="bg-[#0F3D5E] p-3 rounded-full">
                <Link href={"/Login"}>
                  <Octicons name="plus" size={20}  color={"white"}
                    className=""/>
                </Link>
              </View>
            </View>
          </View>
          <View>
            <Link href={"/Login"}>
              <MaterialCommunityIcons name="airplane-takeoff" size={22}  color={ColorLink("/Orders")}/>
            </Link>
          </View>
          <View>
            <Link href={"/Login"}>
              <FontAwesome6 name="user" size={22}  color={ColorLink("/User")}/>
            </Link>
          </View>
        </View>
      </View>

      <View className="flex-row justify-between items-center border-b-[2px] border-b-gray-50 py-2 mt-1">
        <MaterialIcons name="travel-explore" size={39} color={"#0F3D5E"}/>
        <Link href="/Login" className="text-blue-950 " style={{fontFamily : "PoppinsMed"}}>
          <Text>Login</Text>
        </Link>
      </View>

      {/* content */}
      <View className="flex-1 justify-center items-center z-[1]">
        <Text>Main Content</Text>
      </View>
    </SafeAreaView>
  );
}
