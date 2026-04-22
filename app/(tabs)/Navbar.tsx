import { Entypo, FontAwesome6, MaterialCommunityIcons, Octicons } from '@expo/vector-icons';
import { Link, usePathname } from 'expo-router';
import React from 'react';
import { Pressable, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const Navbar = () => {

const insets = useSafeAreaInsets();

    const pathname = usePathname();

    // isActive in react native
    const ColorLink = (LinkProp : string) : any => {
    return LinkProp === pathname ? "#0F3D5E" : "#94A3B8";
    }
    
    const { width } = useWindowDimensions();

  return (

      <View
        pointerEvents='box-none'
        style={{
          position: 'absolute',
          bottom: insets.bottom + 10,
          left: 0,
          right: 0,
          alignItems: 'center',
          zIndex: 50,
        }}
      >
        <View pointerEvents="box-none" className={`${width > 500 ? "w-[450px]" : "w-[90%]"} rounded-full bg-sand-50/95 border border-sand-200 flex-row justify-between items-center px-8 py-2`}>

          <Link href="/" asChild>
            <Pressable hitSlop={10}>
              <Octicons name="home-fill" size={22} color={ColorLink("/")} />
            </Pressable>
          </Link>

          <Link href="/Love" asChild>
            <Pressable hitSlop={10}>
              <Octicons name="heart-fill" size={22} color={ColorLink("/Love")} />
            </Pressable>
          </Link>

          <View  pointerEvents="box-none" className="relative bottom-6 rounded-full bg-sand-50 shadow-md p-1 border border-sand-200">
            <View className="bg-brand-900 p-3 rounded-full">
              <Link href="/Guides" asChild>
                <Pressable hitSlop={10}>
                  <Entypo name="compass" size={25} color="white" />
                </Pressable>
              </Link>
            </View>
          </View>

          <Link href={'/(tabs)/Orders' as any} asChild>
            <Pressable hitSlop={10}>
              <MaterialCommunityIcons name="airplane-takeoff" size={22} color={ColorLink("/Orders")} />
            </Pressable>
          </Link>

          <Link href={'/(tabs)/User' as any} asChild>
            <Pressable hitSlop={10}>
              <FontAwesome6 name="user" size={22} color={ColorLink("/User")} />
            </Pressable>
          </Link>

        </View>
      </View>


  )
}

export default Navbar
