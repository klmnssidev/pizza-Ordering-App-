import { Product } from "@/app/types";
import { useRouter } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
const PizzaMneuItems = ({ product }: { product: Product }) => {
  const router = useRouter();
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => router.push(`/menu/${product.id}`)}
    >
      <Image
        source={{ uri: product.image || "" }}
        style={styles.pizzaImage}
        resizeMode="contain"
      />
      <Text style={styles.name}>{product.name}</Text>
      <View style={styles.priceContainer}>
        <Text style={styles.priceText}>Started From:</Text>
        <Text style={styles.price}>${product.price}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default PizzaMneuItems;

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: "rgba(255, 99, 71, 0.1 rgba(0, 0, 0, 0.1)",
    flex: 1,
    maxWidth: "50%",
  },

  priceContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 10,
  },

  priceText: {
    color: "gray",
    fontSize: 12,
    fontWeight: "500",
  },

  pizzaImage: {
    width: "100%",
    aspectRatio: 1,
    marginVertical: 10,
  },

  price: {
    color: "tomato",
    fontWeight: "bold",
    fontSize: 14,
  },
  name: {
    fontWeight: "bold",
    fontSize: 16,
    fontFamily: "Inter_Bold",
  },
});
