import { Stack } from 'expo-router';
import React from 'react';
import { AuthProvider } from '../providors/authProvidors';


function AppLayout() {

  return (
    <AuthProvider >
      <Stack>
        <Stack.Screen
          name="(Auth)"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="(tabs)"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen 
          name="checkoutPage" 
          options={{ 
            headerShown: false 
          }} 
        />
        <Stack.Screen 
          name="index" 
          options={{ 
            headerShown: false 
          }} 
        />
      </Stack>
    </AuthProvider>
  )
}

export default AppLayout
