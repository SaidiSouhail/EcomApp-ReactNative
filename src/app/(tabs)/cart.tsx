import { useCart } from "@/context/CartContext";
import { Ionicons } from "@expo/vector-icons";
import { FlatList, Image, Pressable, Text, View } from "react-native";

export default function Cart() {
  const {
    cart,
    increaseQty,
    decreaseQty,
    removeFromCart,
    totalPrice,
    clearCart,
  } = useCart();

  return (
    <View style={{ flex: 1, backgroundColor: "#F8FAFC" }}>
      <View
        style={{
          paddingHorizontal: 16,
          paddingTop: 40,
        }}
      >
        <Text
          style={{
            fontSize: 30,
            fontWeight: "900",
            color: "#0F172A",
          }}
        >
          My Cart
        </Text>

        <Text style={{ color: "#64748B", marginTop: 6 }}>
          {cart.length} items in your cart
        </Text>
      </View>

      <FlatList
        data={cart}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          paddingTop: 20,
          paddingHorizontal: 16,
          paddingBottom: 140,
        }}
        renderItem={({ item }) => (
          <View
            style={{
              flexDirection: "row",
              backgroundColor: "#fff",
              padding: 14,
              borderRadius: 18,
              marginBottom: 12,
              alignItems: "center",

              shadowColor: "#000",
              shadowOpacity: 0.06,
              shadowRadius: 10,
              elevation: 3,
            }}
          >
            <Image
              source={item.image}
              style={{ width: 70, height: 70, borderRadius: 14 }}
            />

            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text
                numberOfLines={1}
                style={{
                  fontWeight: "800",
                  color: "#0F172A",
                }}
              >
                {item.name}
              </Text>

              <Text style={{ color: "#2563EB", marginTop: 4 }}>
                ${item.price}
              </Text>

              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginTop: 10,
                }}
              >
                <Pressable onPress={() => decreaseQty(item.id)}>
                  <Ionicons name="remove-circle" size={24} color="#64748B" />
                </Pressable>

                <Text
                  style={{
                    marginHorizontal: 10,
                    fontWeight: "800",
                    color: "#0F172A",
                  }}
                >
                  {item.quantity}
                </Text>

                <Pressable onPress={() => increaseQty(item.id)}>
                  <Ionicons name="add-circle" size={24} color="#2563EB" />
                </Pressable>
              </View>
            </View>

            <Pressable onPress={() => removeFromCart(item.id)}>
              <Ionicons name="trash" size={22} color="#EF4444" />
            </Pressable>
          </View>
        )}
      />

      <View
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,

          backgroundColor: "#fff",
          paddingHorizontal: 16,
          paddingTop: 14,
          paddingBottom: 30,

          borderTopLeftRadius: 22,
          borderTopRightRadius: 22,

          shadowColor: "#000",
          shadowOpacity: 0.08,
          shadowRadius: 12,
          elevation: 12,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
          }}
        >
          <Text style={{ fontSize: 16, fontWeight: "700" }}>Total:</Text>

          <Text
            style={{
              fontSize: 20,
              fontWeight: "900",
              color: "#2563EB",
            }}
          >
            ${totalPrice}
          </Text>
        </View>

        <Pressable
          onPress={clearCart}
          style={{
            marginTop: 12,
            backgroundColor: "#111827",
            padding: 14,
            borderRadius: 14,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "800" }}>Checkout</Text>
        </Pressable>
      </View>
    </View>
  );
}
