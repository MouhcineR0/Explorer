import { Ionicons, MaterialIcons } from '@expo/vector-icons'
import { Link } from 'expo-router'
import React from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'

const Services = () => {

    // ghanmapihom mazal

  return (
    <View className="flex flex-col gap-2 w-full mt-3 px-6">
          <View className="flex flex-row justify-between">
            <Text className="text-lg" style={{fontFamily : "PoppinsMed"}}>What you need</Text>
            <Link href={"/Services"}>
              <Pressable>
                <Text className="text-[#F97316]" style={{fontFamily : "PoppinsMed"}}>View all</Text>
              </Pressable>
            </Link>
          </View>
          {/* services icons */}
          <View className="flex flex-row justify-between items-center mt-1 w-full">
            <View className="flex flex-col items-center gap-1">
              <View className="bg-blue-100 p-5 rounded-full">
                <MaterialIcons name="sim-card" size={27} color={"#2563EB"}/>
              </View>
              <Text style={{fontFamily : "Inter"}}>
                SIM
              </Text>
            </View>
            <View className="flex flex-col items-center gap-1">
              <View className="bg-amber-100 p-5 rounded-full">
                <Ionicons name="cash" size={27} color={"#D97706"}/>
              </View>
              <Text>
                Cash
              </Text>
            </View>
            <View className="flex flex-col items-center gap-1">
              <View className="bg-emerald-100 p-5 rounded-full">
                <MaterialIcons name="bed" size={27} color={"#059669"}/>
              </View>
              <Text>
                Stays
              </Text>
            </View>
            <View className="flex flex-col items-center gap-1">
              <View className="bg-rose-100 p-5 rounded-full">
                <MaterialIcons name="directions-car" size={27} color={"#E11D48"}/>
              </View>
              <Text>
                Ride
              </Text>
            </View>
          </View>
        </View>
  )
}

export default Services

const styles = StyleSheet.create({})