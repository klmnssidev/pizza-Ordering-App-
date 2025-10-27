import { CartItem } from '@/app/types';
import Button from '@/components/Button';
import CartList from '@/components/cartList';
import { useCart } from '@/providors/sotre';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { FlatList, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
const CartScreen = () => {
  const { items: cartItems, updateQuantity, clear } = useCart();
  const total = cartItems.reduce((sum, item) => sum + item.selectedSizePrice * item.quantity, 0);
  const updatedQuantity = (cartItem: CartItem, newQuantity: number) => {
    updateQuantity(cartItem.product.id, cartItem.size, newQuantity);
  };
  const isEmpty = cartItems.length === 0;

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <>
      {!isEmpty ? <><View style={styles.cartHeader}>
          <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Your Order</Text>
          <TouchableOpacity onPress={clear}>
            <Ionicons name="trash-outline" size={24} color="red" />
          </TouchableOpacity>
        </View><FlatList
            data={cartItems}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ padding: 10, gap: 10 }}
            renderItem={({ item }: { item: CartItem; }) => (
              <CartList cartItem={item} onPress={updatedQuantity} sizePrice={item.selectedSizePrice} />
            )} /><View style={styles.totalContainer}>
            <Text style={styles.totalText}>Total: ${total.toFixed(2)}</Text>
            <Button text={`Checkout`} onPress={() => {
              router.push("/checkoutPage");
            } } />
          </View></> : <View style={styles.emptyCart}>
            <Text>Your cart is empty</Text>
            <Button text='Order Now' onPress={() => router.push('/menu')} />
          </View>}
          </>
    </SafeAreaView>
  );
};


const styles = StyleSheet.create({
  totalContainer: {
    padding: 16,
    borderTopWidth: 4,
    borderTopColor: '#eee',
  },
  totalText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 'auto',
  },
  cartHeader:{
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    borderBottomColor: '#eee',
  },
  emptyCart: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
  },
});

export default CartScreen;
