import { PizzaSize, Product } from "@/app/types";
import products from "@/assets/data/products";
import Button from "@/components/Button";
import { useCart } from "@/providors/sotre";
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
const ProductDetails = () => {
  const [selectedSize, setSelectedSize] = useState<PizzaSize>("M");
  const params = useLocalSearchParams();
  const id =
    typeof params.id === "string" ? parseInt(params.id, 10) : undefined;
  const sizes: PizzaSize[] = ["S", "M", "L", "XL"];
  const { addToCart } = useCart();
  const product: Product | undefined = id
    ? products.find((p) => p.id === id)
    : undefined;
  if (!product) {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>Product not found</Text>
      </View>
    );
  }
  const selectedSizePrice: number = (() => {
    switch (selectedSize) {
      case "S":
        return product.price - 2;
      case "M":
        return product.price;
      case "L":
        return product.price + 2;
      case "XL":
        return product.price + 3;
      default:
        return product.price;
    }
  })();

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: product.image || "" }}
        style={styles.image}
        resizeMode="contain"
      />
      <Text style={styles.sizeTitle}>Select Size:</Text>
      <View style={styles.sizes}>
        {sizes.map((size) => (
          <Pressable
            key={size}
            onPressIn={() => {
              setSelectedSize(size);
            }}
            style={[
              styles.size,
              { backgroundColor: selectedSize === size ? "tomato" : "white" },
            ]}
            onPress={() => setSelectedSize(size)}
          >
            <Text
              style={[
                styles.text,
                { color: selectedSize === size ? "white" : "back" },
              ]}
            >
              {size}
            </Text>
          </Pressable>
        ))}
      </View>
      <Text style={styles.price}>Price:${selectedSizePrice.toPrecision(4)}</Text>
      <Button
        onPress={() => {
          addToCart({
            product: product,
            size: selectedSize,
            selectedSizePrice: selectedSizePrice,
            quantity: 1,
          });
        }}
        text={`Add to cart`}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    flex: 1,
    padding: 10,
  },
  image: {
    width: "100%",
    aspectRatio: 1,
  },
  price: {
    fontSize: 20,
    color: "black",
    marginTop: "auto",
    fontWeight: "bold",
  },
  sizes: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
  },
  size: {
    padding: 15,
    borderRadius: 50,
    minWidth: 60,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
  },
  text: {
    fontSize: 16,
    fontWeight: "bold",
  },
  sizeTitle: {
    fontSize: 16,
    fontWeight: 600,
    marginVertical: 10,
  },
});

export default ProductDetails;
