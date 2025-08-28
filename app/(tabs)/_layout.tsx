import { Ionicons } from '@expo/vector-icons'
import { router, Tabs } from 'expo-router'
import React from 'react'
import { Pressable } from 'react-native'

const TabLayout = () => {
  return (
    <Tabs >
      <Tabs.Screen
        name="menu"
        options={{
          headerShown: false,
          tabBarIcon: ({ color }) => (
            <Ionicons name="home" size={24} color={color} />
          ),
          headerRight: () => (
            <Pressable onPress={() => {}} style={{ marginRight: 16 }}>
              {({ pressed }) => (
                <Ionicons
                  name={pressed ? "cart" : "cart-outline"}
                  size={24}
                  color="blue"
                />
              )}
            </Pressable>
          ),
        }}
      />
      <Tabs.Screen
        name="orders"
        options={{
          title: 'Orders',
          tabBarIcon: ({ color }) => <Ionicons name="cart" size={24} color={color} />,
          headerLeft: () => (
            <Pressable onPress={() => {router.back()}} style={{ marginLeft: 16 }}>
              {({ pressed }) => (
                <Ionicons
                  name={'chevron-back-circle-outline'}
                  size={30}
                  color="black"
                />
              )}
            </Pressable>
          ),
        }}
      />
      
    </Tabs>
  )
}

export default TabLayout