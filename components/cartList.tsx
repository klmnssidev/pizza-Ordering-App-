import { CartItem } from "@/app/types";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const CartList = ({
  cartItem,
  onPress,
  sizePrice,
}: {
  cartItem: CartItem;
  onPress: (cartItem: CartItem, newQuantity: number) => void;
  sizePrice: number;
}) => {

  return (
    <View style={styles.cartItem}>
      <Image
        source={{ uri: cartItem.product.image || "" }}
        style={styles.image}
      />
      <View style={{ flex: 1, marginRight: 10 }}>
        <Text style={styles.itemName}>{cartItem.product.name}</Text>
      </View>
      <View>
        <Text style={{ fontWeight: "bold" }}>${sizePrice}</Text>
        <Text style={styles.size}>Size: {cartItem.size}</Text>
      </View>
      <View style={styles.quantityContainer}>
        <TouchableOpacity
          style={{ backgroundColor: "#eee", borderRadius: 4 }}
          onPress={() => onPress(cartItem,  cartItem.quantity + 1 && cartItem.quantity + 1)}
        >
          <Text style={styles.quantityButton}>+</Text>
        </TouchableOpacity>
        <Text style={styles.quantity}>{cartItem.quantity}</Text>
        <TouchableOpacity
          style={{ backgroundColor: "#eee", borderRadius: 4 }}
          onPress={() => onPress(cartItem, cartItem.quantity - 1 && cartItem.quantity - 1 >=1 ? cartItem.quantity - 1 : 1)}
        >
          <Text style={styles.quantityButton}>-</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
    padding: 10,
  },
  cartItem: {
    backgroundColor: "#fff",
    padding: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  itemName: {
    fontSize: 16,
    flex: 1,
    padding: 'auto'
  },
  size: {
    fontSize: 14,
    color: "#666",
  },
  image: {
    width: 50,
    height: 50,
    marginRight: 10,
  },

  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginLeft: 16,
  },
  quantityButton: {
    fontSize: 20,
    paddingHorizontal: 12,
    color: "tomato",
    justifyContent: "center",
    alignItems: "center",
    
  },
  quantity: {
    fontSize: 16,
    paddingHorizontal: 5,
  },
  totalContainer: {
    padding: 16,
    borderTopWidth: 4,
    borderTopColor: "#eee",
  },
  totalText: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: "auto",
  },
});
export default CartList;
