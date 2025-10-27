import { useAuth } from "@/providors/authProvidors";
import { Redirect, Stack } from "expo-router";
import React from "react";

const AuthLayout = () => {
  const {session} = useAuth();
  
  if (session) {
    return <Redirect href={"/(tabs)/menu"} />;
  }
  return (
    <Stack>
      <Stack.Screen
        name="SignIn"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="SignUp"
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
};

export default AuthLayout;
