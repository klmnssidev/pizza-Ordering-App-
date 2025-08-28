import { Product } from "@/app/types";
import products from "@/assets/data/products";
import Button from "@/components/Button";
import { useCart } from '@/providors/sotre';
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

const ProductDetails = () => {
  const [selectedSize, setSelectedSize] = useState("M");
  const { id } = useLocalSearchParams();
  const sizes = ["S", "M", "L", "XL"];
  const addToCart = useCart();
  const product: Product | undefined = products.find(
    (p) => p.id === Number(id)
  );

  if (!product) {
    return (
      <View>
        <Text>Product not found</Text>
      </View>
    );
  }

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
              { backgroundColor: selectedSize === size ? "gray" : "white" },
            ]}
            onPress={() => setSelectedSize(size)}
          >
            <Text
              style={[
                styles.text,
                { color: selectedSize === size ? "white" : "black" },
              ]}
            >
              {size}
            </Text>
          </Pressable>
        ))}
      </View>
      <Text style={styles.price}>Price:${product.price}</Text>
      <Button
        onPress={() => {
         addToCart
        }}
        text="Add to cart"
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
