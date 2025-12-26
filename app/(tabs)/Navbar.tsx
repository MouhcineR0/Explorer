import { FontAwesome6, MaterialCommunityIcons, Octicons } from '@expo/vector-icons';
import { Link, usePathname } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const Navbar = () => {

const insets = useSafeAreaInsets();

    const pathname = usePathname();

    // isActive in react native
    const ColorLink = (LinkProp : string) : any => {
    return LinkProp == pathname ? "#0F3D5E" : "#e5e7eb";
    }
    
    const { width } = useWindowDimensions();

  return (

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

  )
}

export default Navbar

const styles = StyleSheet.create({})