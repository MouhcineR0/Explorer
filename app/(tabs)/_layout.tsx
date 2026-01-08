import { Tabs } from 'expo-router'
import React from 'react'
import { StyleSheet } from 'react-native'

const _layout = () => {
    return (
        <Tabs
            sceneContainerStyle={{ backgroundColor: 'transparent' }}
            screenOptions={{ tabBarStyle: { display: 'none', backgroundColor: 'transparent', elevation: 0 } }}
        >
        <Tabs.Screen 
            name="index"
            options={{
                title: "Home",
                headerShown: false
            }}
        />
        <Tabs.Screen 
            name="Login"
            options={{
                title: "Login",
                headerShown: false
            }}
        />
        <Tabs.Screen 
            name="Love"
            options={{
                title: "Love",
                headerShown: false
            }}
        />
        <Tabs.Screen 
            name="Guides"
            options={{
                title: "Guides",
                headerShown: false
            }}
        />
        <Tabs.Screen 
            name="Agencies"
            options={{
                title: "Agencies",
                headerShown: false
            }}
        />
        <Tabs.Screen 
            name="FeaturedDetails"
            options={{
                title: "Featured Details",
                headerShown: false
            }}
        />
        <Tabs.Screen 
            name="AllFeatured"
            options={{
                title: "All Featured",
                headerShown: false
            }}
        />
    </Tabs>
  )
}

export default _layout

const styles = StyleSheet.create({})