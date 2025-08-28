import products from "@/assets/data/products";
import { Ionicons } from "@expo/vector-icons";
import { router, Stack } from "expo-router";
import { Pressable } from "react-native";

const _layout = () => {
  return (
    <Stack>
      <Stack.Screen
        name="[id]"
        options={({ route }) => ({
          headerShown: true,
          title: (() => {
            const { id } = route.params as { id: string };
            const product = products.find((p) => p.id === Number(id));
            return product?.name || "Product Details";
          })(),
          headerLeft: () => (
            <Pressable onPress={() => {router.back()}} style={{ marginLeft: 16 }}>
              {({ pressed }) => (
                <Ionicons
                  name={pressed ? 'chevron-back-circle' : 'chevron-back-circle-outline'}
                  size={30}
                  color="black"
                />
              )}
            </Pressable>
          )
        })}
      />
      <Stack.Screen
        name="index"
        options={{
          headerShown: true,
          title: "Menu",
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
    </Stack>
  );
};

export default _layout;
