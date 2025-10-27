import PizzaLogo from "@/assets/images/pizzaLogo.png";
import { useCart } from "@/providors/sotre";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import {
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const CustomHeader = () => {
  const { items: CartItem } = useCart();
  const badge = CartItem.length === 0 ? "" : CartItem.length > 9 ? "9+" : CartItem.length.toString();

  return (
    <SafeAreaView
      style={{
        backgroundColor: "white",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Image source={PizzaLogo} style={styles.image} resizeMode="contain" />
      <View style={styles.headerText}>
        <Text style={styles.locationTitle}>Order . Now</Text>
        <TouchableOpacity style={styles.headerTitle}>
          <Text style={styles.locationName}>Nasr City</Text>
          <Ionicons style={styles.locationIcone} name="chevron-down" />
        </TouchableOpacity>
      </View>
      <View>
        <TouchableOpacity style={styles.profileButton} onPress={()=> router.push("/menu/cart")} >
       {badge !== "" &&  <Text style={{ color: "tomato", backgroundColor: "white", borderRadius: 50, padding: 4 }}>{badge}</Text>}

          <Ionicons
            name="bag-handle-outline"
            size={20}
            style={{ color: "white" }}
          />
        </TouchableOpacity>
        
      </View>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    height: 60,
    paddingHorizontal: 20,
  },
  profileButton: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "tomato",
    padding: 10,
    borderRadius: 50,
    marginRight: 10,
    gap: 5,
  },
  locationName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "black",
  },
  headerTitle: {
    flexDirection: "row",
    alignItems: "center",
  },
  locationTitle: {
    fontSize: 14,
    fontWeight: 500,
    color: "gray",
  },
  headerText: {
    flexDirection: "column",
    flex: 1,
    alignItems: "flex-start",
    justifyContent: "center",
  },
  locationIcone: {
    fontSize: 18,
    color: "gray",
  },
  image: {
    width: 80,
    height: 80,
    zIndex: 1,
    marginLeft: -10,
  },
});

export default CustomHeader;
