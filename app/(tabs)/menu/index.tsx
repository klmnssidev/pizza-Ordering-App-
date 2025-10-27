import products from "@/assets/data/products";
import pizzaBannar from "@/assets/images/pizzaBannar.png";
import PizzaMneuItems from "@/components/PizzaMneuItems";
import { FlatList, Image, SafeAreaView, StyleSheet, View } from "react-native";

import { useCart } from "@/providors/sotre";

export default function Index() {
  const { items } = useCart();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
      <FlatList
        data={products}
        renderItem={({ item }) => <PizzaMneuItems product={item} />}
        numColumns={2}
        contentContainerStyle={{ gap: 10, padding: 10, paddingBottom: 100 }}
        columnWrapperStyle={{ gap: 10 }}
        keyExtractor={(item) => item.id.toString()}
        ListHeaderComponent={() => (
          <View>
            <Image style={styles.banner} source={pizzaBannar} />
          </View>
        )}
      />
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  banner: {
    width: "100%",
    height: 250,
    resizeMode: "contain",
    
  },
});
