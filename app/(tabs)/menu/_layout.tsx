import products from "@/assets/data/products";
import CostomHeader from "@/components/costomHeader";
import { Ionicons } from "@expo/vector-icons";
import { router, Stack } from "expo-router";
import { TouchableOpacity } from "react-native";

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
            <TouchableOpacity
              onPress={() => {
                router.back();
              }}
              style={{ marginLeft: 16 }}
            >
              <Ionicons
                name={"chevron-back-circle-outline"}
                size={30}
                color="tomato"
              />
            </TouchableOpacity>
          ),
        })}
      />
      <Stack.Screen
        name="index"
        options={{
          headerShown: true,
          header: () => {
            return <CostomHeader />;
          },
        }}
        
      />
       <Stack.Screen
        name="cart"
        options={{
          headerShown: false,
          presentation: 'modal'
        }}
        
      />
    </Stack>
  );
};

export default _layout;
