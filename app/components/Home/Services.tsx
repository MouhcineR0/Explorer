import { Ionicons, MaterialIcons } from '@expo/vector-icons'
import { Href, Link } from 'expo-router'
import React from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import Animated, { FadeInUp } from 'react-native-reanimated'

const Services = () => {

    // ghanmapihom mazal

  type Service = {
    icon : string,
    color : string, 
    bg : string, 
    label : string, 
    type : string, 
    link : Href, 
  }

  const services : Service[]= [
    { icon: 'sim-card', color: '#2563EB', bg: 'bg-blue-100', label: 'SIM', type: 'material', link : "/Agencies" },
    { icon: 'cash', color: '#D97706', bg: 'bg-amber-100', label: 'Cash', type: 'ionicon', link : "/Agencies" },
    { icon: 'bed', color: '#059669', bg: 'bg-emerald-100', label: 'Stays', type: 'material', link : "/Agencies" },
    { icon: 'directions-car', color: '#E11D48', bg: 'bg-rose-100', label: 'Ride', type: 'material', link : "/Agencies" },
  ];

  return (
    <View className="flex flex-col gap-3 w-full mt-3 px-6">
      <View className="flex flex-row justify-between items-center">
        <View>
          <Text className="text-lg" style={{ fontFamily: "PoppinsMed" }}>
            Essentials for your trip
          </Text>
          <Text className="text-gray-500 text-xs" style={{ fontFamily: "Inter" }}>
            Quick tools travelers reach for first
          </Text>
        </View>
        <Link href={"/(tabs)" as any}>
          <Pressable>
            <Text className="text-[#F97316]" style={{ fontFamily: "PoppinsMed" }}>
              View all
            </Text>
          </Pressable>
        </Link>
      </View>

      <View className="bg-white/90 border border-gray-200 rounded-2xl p-4">
        <View className="flex flex-row justify-between items-center">
          {services.map((service, index) => (
            <Animated.View
              key={service.label}
              entering={FadeInUp.duration(450).delay(80 * index)}
              className="flex flex-col items-center gap-2"
            >
              <Link href={service.link} asChild>
                <Pressable>
                  <View className={`${service.bg} p-4 rounded-2xl`}>
                    {service.type === 'material' ? (
                      <MaterialIcons name={service.icon as any} size={26} color={service.color} />
                    ) : (
                      <Ionicons name={service.icon as any} size={26} color={service.color} />
                    )}
                  </View>
                  <Text style={{ fontFamily: "Inter", textAlign: 'center', marginTop: 6, fontSize: 12 }}>
                    {service.label}
                  </Text>
                </Pressable>
              </Link>
            </Animated.View>
          ))}
        </View>
      </View>
    </View>
  )
}

export default Services

const styles = StyleSheet.create({})