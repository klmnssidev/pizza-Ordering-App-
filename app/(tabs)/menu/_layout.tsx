import products from "@/assets/data/products";
import { Ionicons } from '@expo/vector-icons';
import { Stack } from "expo-router";

const _layout = () => {
  return (
    <Stack>
      <Stack.Screen
        name="[id]"
        options={({ route }) => ({
          headerShown: true,
          title: (() => {
            const { id } = route.params as { id: string };
            const product = products.find(p => p.id === Number(id));
            return product?.name || "Product Details";
          })(),
        })}
      />
      <Stack.Screen 
        name="index" 
        options={{ 
          headerShown: true,
          title: 'Menu',
          headerRight: () => (
            <Ionicons name="cart" size={24} color="red" style={{ marginRight: 16 }} />
          ),
        }} 
      />
    </Stack>
  );
};

export default _layout;
