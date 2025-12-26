import { Tabs } from 'expo-router'
import React from 'react'
import { StyleSheet } from 'react-native'

const _layout = () => {
  return (
    <Tabs screenOptions={{tabBarStyle : {display : "none"}}}>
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
    </Tabs>
  )
}

export default _layout

const styles = StyleSheet.create({})