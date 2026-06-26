import { categories } from "@/components/data/categories";
import { products } from "@/components/data/products";
import CategoryChip from "@/components/home/CategoryChip";
import ProductCard from "@/components/home/ProductCard";
import { SafeAreaView, ScrollView, Text, View } from "react-native";

const LEFT = 16;

function Section({ title, children }: any) {
  return (
    <View style={{ marginTop: 26 }}>
      <Text
        style={{
          fontSize: 18,
          fontWeight: "900",
          color: "#0F172A",
          paddingLeft: LEFT,
          marginBottom: 12,
        }}
      >
        {title}
      </Text>

      {children}
    </View>
  );
}

export default function Explore() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F6F8FC" }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{ padding: 22, paddingTop: 38 }}>
          <Text
            style={{
              fontSize: 34,
              fontWeight: "900",
              color: "#0F172A",
              marginTop: 6,
            }}
          >
            Explore
          </Text>

          <Text style={{ marginTop: 6, fontSize: 14, color: "#64748B" }}>
            Discover premium styles & trending drops ✨
          </Text>
        </View>

        <Section title="Browse Categories">
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              paddingLeft: LEFT,
              paddingRight: 10,
            }}
          >
            {categories.map((item) => (
              <View key={item.id} style={{ marginRight: 10 }}>
                <CategoryChip item={item} />
              </View>
            ))}
          </ScrollView>
        </Section>

        <Section title="🔥 Trending Now">
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              paddingLeft: LEFT,
              paddingRight: 10,
            }}
          >
            {products.slice(0, 5).map((item) => (
              <View key={item.id} style={{ width: 170, marginRight: 14 }}>
                <ProductCard item={item} />
              </View>
            ))}
          </ScrollView>
        </Section>

        <Section title="🆕 New Arrivals">
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              paddingLeft: LEFT,
              paddingRight: 10,
            }}
          >
            {products.slice(5, 10).map((item) => (
              <View key={item.id} style={{ width: 170, marginRight: 14 }}>
                <ProductCard item={item} />
              </View>
            ))}
          </ScrollView>
        </Section>

        <Section title="⭐ Top Picks">
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              paddingLeft: LEFT,
              paddingRight: 22,
              marginBottom: 40,
            }}
          >
            {products.slice(10, 14).map((item) => (
              <View key={item.id} style={{ width: 170, marginRight: 14 }}>
                <ProductCard item={item} />
              </View>
            ))}
          </ScrollView>
        </Section>
      </ScrollView>
    </SafeAreaView>
  );
}
