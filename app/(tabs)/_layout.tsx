import React from "react";
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Toast from "react-native-toast-message";

export default function TabLayout() {
  return (
    <>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: "#E91E63",
          tabBarInactiveTintColor: "#888",
          tabBarStyle: {
            backgroundColor: "#fff",
            borderTopWidth: 0.5,
            borderTopColor: "#ddd",
            paddingBottom: 4,
            height: 60,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            marginBottom: 4,
          },
        }}
      >
        {/* 🏠 Home */}
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="home-outline" color={color} size={size ?? 24} />
            ),
          }}
        />

        {/* 🎸 Explore */}
        <Tabs.Screen
          name="explore"
          options={{
            title: "Explore",
            tabBarIcon: ({ color, size }) => (
              <Ionicons
                name="musical-notes-outline"
                color={color}
                size={size ?? 24}
              />
            ),
          }}
        />

        {/* 🛒 Cart */}
        <Tabs.Screen
          name="cart"
          options={{
            title: "Cart",
            tabBarIcon: ({ color, size }) => (
              <Ionicons
                name="cart-outline"
                color={color}
                size={size ?? 24}
              />
            ),
          }}
        />

        {/* 👤 Profile */}
        <Tabs.Screen
          name="profile"
          options={{
            title: "Profile",
            tabBarIcon: ({ color, size }) => (
              <Ionicons
                name="person-outline"
                color={color}
                size={size ?? 24}
              />
            ),
          }}
        />

        {/* 🧢 Route tambahan yang disembunyikan */}
        <Tabs.Screen
          name="merch"
          options={{
            href: null, // Tidak muncul di tab bar
          }}
        />
      </Tabs>
    </>
  );
}
