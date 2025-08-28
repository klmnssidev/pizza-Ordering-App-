import { Stack } from "expo-router";
import { Text } from "react-native";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="/(tabs)menu/index"
        options={{
          headerShown: false,
          headerLeft: () => (
            <Text style={{ marginLeft: 10, color: "red" }}>Left</Text>
          ),
        }}
      />
    </Stack>
  );
}
