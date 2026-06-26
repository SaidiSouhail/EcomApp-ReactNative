import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Image, Pressable, Text, View } from "react-native";

export default function ProductCard({ item }: any) {
  const router = useRouter();
  const [liked, setLiked] = useState(false);

  return (
    <Pressable
      onPress={() => router.push(`/product/${item.id}`)}
      style={({ pressed }) => ({
        width: "48%",
        backgroundColor: "#F1F5F9",
        borderRadius: 20,
        marginBottom: 18,
        overflow: "hidden",

        shadowColor: "#000",
        shadowOpacity: 0.06,
        shadowRadius: 14,
        shadowOffset: { width: 0, height: 8 },
        elevation: 5,

        transform: [{ scale: pressed ? 0.97 : 1 }],
      })}
    >
      <View
        style={{
          backgroundColor: "#E2E8F0",
          padding: 12,
          position: "relative",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Pressable
          onPress={() => setLiked(!liked)}
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            zIndex: 10,
            backgroundColor: "#fff",
            width: 32,
            height: 32,
            borderRadius: 16,
            justifyContent: "center",
            alignItems: "center",

            shadowColor: "#000",
            shadowOpacity: 0.12,
            shadowRadius: 6,
            elevation: 3,
          }}
        >
          <Ionicons
            name={liked ? "heart" : "heart-outline"}
            size={16}
            color={liked ? "#EF4444" : "#111827"}
          />
        </Pressable>

        <Image
          source={item.image}
          resizeMode="contain"
          style={{
            width: "100%",
            height: 140,
          }}
        />

        <View
          style={{
            position: "absolute",
            bottom: 10,
            left: 10,
            backgroundColor: "rgba(37, 99, 235, 0.95)",
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 8,
          }}
        >
          <Text
            style={{
              color: "#fff",
              fontSize: 10,
              fontWeight: "700",
            }}
          >
            {item.category}
          </Text>
        </View>
      </View>

      <View style={{ padding: 12 }}>
        <Text
          numberOfLines={1}
          style={{
            fontSize: 15,
            fontWeight: "800",
            color: "#0F172A",
          }}
        >
          {item.name}
        </Text>

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginTop: 4,
          }}
        >
          <Ionicons name="star" size={13} color="#FACC15" />
          <Text
            style={{
              marginLeft: 4,
              color: "#64748B",
              fontSize: 12,
              fontWeight: "600",
            }}
          >
            4.9
          </Text>
        </View>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: 10,
          }}
        >
          <Text
            style={{
              fontSize: 17,
              fontWeight: "900",
              color: "#2563EB",
            }}
          >
            ${item.price}
          </Text>

          <Pressable
            onPress={() => router.push(`/product/${item.id}`)}
            style={{
              backgroundColor: "#2563EB",
              paddingHorizontal: 10,
              paddingVertical: 6,
              borderRadius: 10,
              flexDirection: "row",
              alignItems: "center",

              shadowColor: "#2563EB",
              shadowOpacity: 0.2,
              shadowRadius: 6,
              elevation: 3,
            }}
          >
            <Ionicons name="bag-add-outline" size={14} color="#fff" />
            <Text
              style={{
                color: "#fff",
                fontSize: 11,
                fontWeight: "700",
                marginLeft: 4,
              }}
            >
              View
            </Text>
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}
