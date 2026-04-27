import { Tabs } from 'expo-router'
import React from 'react'

const _layout = () => {
    return (
        <Tabs
            screenOptions={{
                lazy: true,
                sceneStyle: { backgroundColor: 'transparent' },
                tabBarStyle: { display: 'none', backgroundColor: 'transparent', elevation: 0 },
            }}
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
            name="Search"
            options={{
                title: "Search",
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
            name="Orders"
            options={{
                title: "Orders",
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
            name="GuideDetails"
            options={{
                title: "Guide Details",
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
            name="AgencyDetail"
            options={{
                title: "Agency Detail",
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
        <Tabs.Screen 
            name="User"
            options={{
                title: "Profile",
                headerShown: false
            }}
        />
        <Tabs.Screen 
            name="Notifications"
            options={{
                title: "Notifications",
                headerShown: false
            }}
        />
        <Tabs.Screen 
            name="AdminDashboard"
            options={{
                title: "Admin Dashboard",
                headerShown: false
            }}
        />
    </Tabs>
  )
}

export default _layout
