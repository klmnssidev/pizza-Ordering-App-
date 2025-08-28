import products from "@/assets/data/products";
import PizzaMneuItems from "@/components/PizzaMneuItems";
import { FlatList, SafeAreaView } from "react-native";

export default function Index() {
  return (
    <SafeAreaView>
      <FlatList
        data={products}
        renderItem={({ item }) => <PizzaMneuItems product={item} />}
        numColumns={2}
        contentContainerStyle={{ gap: 10, padding: 10 }}
        columnWrapperStyle={{ gap: 10 }}
      />
    </SafeAreaView>
  );
}
