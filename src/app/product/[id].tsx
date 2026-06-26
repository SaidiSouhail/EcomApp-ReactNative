import { products } from "@/components/data/products";
import { useCart } from "@/context/CartContext";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from "react-native";

export default function ProductDetails() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { addToCart } = useCart();

  const productId = Array.isArray(id) ? id[0] : id;
  const product = products.find((p) => p.id === String(productId));

  const [selectedImage, setSelectedImage] = useState<any>(null);
  const [liked, setLiked] = useState(false);

  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    if (product?.image) setSelectedImage(product.image);
  }, [product]);

  if (!product) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Product not found</Text>
      </View>
    );
  }

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
    });

    setShowToast(true);

    setTimeout(() => {
      setShowToast(false);
    }, 1800);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F8FAFC" }}>
      <View style={{ flex: 1 }}>
        {showToast && (
          <View
            style={{
              position: "absolute",
              top: 60,
              left: 20,
              right: 20,
              backgroundColor: "#111827",
              padding: 14,
              borderRadius: 14,
              zIndex: 999,
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <Ionicons name="checkmark-circle" size={20} color="#22C55E" />
            <Text
              style={{
                color: "#fff",
                marginLeft: 10,
                fontWeight: "700",
              }}
            >
              Added to cart successfully
            </Text>
          </View>
        )}

        <ScrollView showsVerticalScrollIndicator={false}>
          <View>
            <Image
              source={selectedImage}
              style={{ width: "100%", height: 380 }}
              resizeMode="cover"
            />

            <Pressable
              onPress={() => router.back()}
              style={{
                position: "absolute",
                top: 40,
                left: 16,
                backgroundColor: "#fff",
                width: 44,
                height: 44,
                borderRadius: 22,
                justifyContent: "center",
                alignItems: "center",
                elevation: 6,
              }}
            >
              <Ionicons name="chevron-back" size={22} color="#111827" />
            </Pressable>

            <Pressable
              onPress={() => setLiked(!liked)}
              style={{
                position: "absolute",
                top: 40,
                right: 16,
                backgroundColor: "#fff",
                width: 44,
                height: 44,
                borderRadius: 22,
                justifyContent: "center",
                alignItems: "center",
                elevation: 6,
              }}
            >
              <Ionicons
                name={liked ? "heart" : "heart-outline"}
                size={22}
                color={liked ? "#EF4444" : "#111827"}
              />
            </Pressable>
          </View>

          <View style={{ padding: 20 }}>
            <Text style={{ fontSize: 28, fontWeight: "900", color: "#0F172A" }}>
              {product.name}
            </Text>

            <Text style={{ color: "#64748B", marginTop: 6 }}>
              {product.category}
            </Text>

            <Text
              style={{
                fontSize: 26,
                fontWeight: "900",
                color: "#2563EB",
                marginTop: 12,
              }}
            >
              ${product.price}
            </Text>

            <Text
              style={{
                marginTop: 16,
                color: "#475569",
                fontSize: 15,
                lineHeight: 22,
              }}
            >
              {product.description}
            </Text>

            <View style={{ height: 100 }} />
          </View>
        </ScrollView>

        <View
          style={{
            backgroundColor: "#fff",
            paddingHorizontal: 18,
            paddingTop: 12,
            paddingBottom: 50,
            borderTopLeftRadius: 22,
            borderTopRightRadius: 22,
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            elevation: 12,
            marginBottom: 10,
          }}
        >
          <View>
            <Text style={{ color: "#94A3B8", fontSize: 12 }}>Total Price</Text>
            <Text
              style={{
                fontSize: 20,
                fontWeight: "900",
                color: "#0F172A",
              }}
            >
              ${product.price}
            </Text>
          </View>

          <Pressable
            onPress={handleAddToCart}
            style={{
              backgroundColor: "#2563EB",
              paddingVertical: 14,
              paddingHorizontal: 28,
              borderRadius: 14,
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <Ionicons name="cart-outline" size={18} color="#fff" />
            <Text style={{ color: "#fff", fontWeight: "800", marginLeft: 8 }}>
              Add to Cart
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
