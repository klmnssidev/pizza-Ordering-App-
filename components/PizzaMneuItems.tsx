
import { Product } from "@/app/types";
import { Image, StyleSheet, Text, View } from "react-native";
const PizzaMneuItems = ({product}: {product: Product}) => {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: product.image || '' }}
        style={styles.pizzaImage}
        resizeMode="contain"
      />
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.price}>${product.price}</Text>
    </View>
  );
};

export default PizzaMneuItems;

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: "white",
    flex: 1,
    maxWidth: "50%",
  },

  pizzaImage: {
    width: "100%",
    aspectRatio: 1,
    marginVertical: 10,
  },

  price: {
    color: "blue",
    fontWeight: 600,
    fontSize: 16,
    marginTop: 8,
  },
  name: {
    fontWeight: 600,
    fontSize: 18,
  },
});
