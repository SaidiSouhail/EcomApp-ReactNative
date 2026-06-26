import { categories } from "@/components/data/categories";
import { products } from "@/components/data/products";
import ProductCard from "@/components/home/ProductCard";
import { Ionicons } from "@expo/vector-icons";
import { useMemo, useState } from "react";
import {
  FlatList,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

export default function Home() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      const matchSearch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase());

      const matchCategory = selectedCategory
        ? item.category === selectedCategory
        : true;

      return matchSearch && matchCategory;
    });
  }, [search, selectedCategory]);

  const isEmpty = filteredProducts.length === 0;

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#F8FAFC" }}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <View style={{ paddingHorizontal: 20, paddingTop: 26 }}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Text
            style={{
              fontSize: 30,
              fontWeight: "900",
              color: "#0F172A",
            }}
          >
            Discover
          </Text>

          <Pressable>
            <Ionicons name="notifications-outline" size={22} color="#111827" />
          </Pressable>
        </View>

        <View
          style={{
            marginTop: 16,
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: "#fff",
            borderRadius: 16,
            paddingHorizontal: 14,
            height: 52,
            elevation: 2,
          }}
        >
          <Ionicons name="search" size={18} color="#94A3B8" />

          <TextInput
            placeholder="Search products..."
            value={search}
            onChangeText={setSearch}
            placeholderTextColor="#94A3B8"
            autoCorrect={false}
            autoCapitalize="none"
            style={{
              flex: 1,
              marginLeft: 10,
              fontSize: 14,
              color: "#0F172A",
            }}
          />
        </View>

        <Text
          style={{
            marginTop: 18,
            fontSize: 18,
            fontWeight: "800",
            color: "#0F172A",
          }}
        >
          Categories
        </Text>

        <FlatList
          horizontal
          data={[{ id: "all", name: "All" }, ...categories]}
          keyExtractor={(item) => item.id.toString()}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            paddingTop: 12,
            paddingBottom: 6,
          }}
          renderItem={({ item }) => {
            const isActive =
              selectedCategory === item.name ||
              (!selectedCategory && item.name === "All");

            return (
              <Pressable
                onPress={() =>
                  item.name === "All"
                    ? setSelectedCategory(null)
                    : setSelectedCategory(item.name)
                }
                style={{
                  marginRight: 10,
                  paddingVertical: 8,
                  paddingHorizontal: 14,
                  borderRadius: 20,
                  backgroundColor: isActive ? "#2563EB" : "#E2E8F0",
                }}
              >
                <Text
                  style={{
                    color: isActive ? "#fff" : "#0F172A",
                    fontWeight: "700",
                    fontSize: 13,
                  }}
                >
                  {item.name}
                </Text>
              </Pressable>
            );
          }}
        />

        <View style={{ height: 18 }} />

        <Text
          style={{
            fontSize: 18,
            fontWeight: "800",
            color: "#0F172A",
          }}
        >
          Featured Products
        </Text>
      </View>

      {isEmpty ? (
        <View
          style={{
            marginTop: 70,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Ionicons name="search-outline" size={60} color="#CBD5E1" />

          <Text
            style={{
              marginTop: 12,
              fontSize: 18,
              fontWeight: "800",
              color: "#0F172A",
            }}
          >
            No items found
          </Text>

          <Text
            style={{
              marginTop: 6,
              fontSize: 13,
              color: "#64748B",
              textAlign: "center",
            }}
          >
            Try another search keyword
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredProducts}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          scrollEnabled={false}
          columnWrapperStyle={{
            justifyContent: "space-between",
            paddingHorizontal: 16,
          }}
          contentContainerStyle={{
            paddingTop: 10,
            paddingBottom: 120,
          }}
          renderItem={({ item }) => (
            <View
              style={{
                width: "48%",
                marginTop: 14,
              }}
            >
              <ProductCard item={item} />
            </View>
          )}
        />
      )}
    </ScrollView>
  );
}
