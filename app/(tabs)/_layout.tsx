import CustomNavBar from "@/components/CustomNavBar";
import { Tabs } from "expo-router";
import React from "react";

export default function _layout() {
  return (
    <Tabs tabBar={(props) => <CustomNavBar {...props} />}>
      <Tabs.Screen name="menu" options={{ title: "Menu", headerShown: false }} />
      <Tabs.Screen name="orders" options={{ title: "Orders", headerShown: false }} />
      <Tabs.Screen name="profile" options={{ title: "Profile", headerShown: false }} />

    </Tabs>
  );
}