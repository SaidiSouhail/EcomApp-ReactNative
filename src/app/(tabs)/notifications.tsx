import { Ionicons } from "@expo/vector-icons";
import { Pressable, SafeAreaView, ScrollView, Text, View } from "react-native";

const alerts = [
  {
    id: "1",
    title: "Order Confirmed 🎉",
    desc: "Your Nike Sneakers order has been confirmed.",
    time: "2 min ago",
    type: "success",
  },
  {
    id: "2",
    title: "Big Sale 🔥",
    desc: "Up to 40% off on all Anime collection today only.",
    time: "1h ago",
    type: "promo",
  },
  {
    id: "3",
    title: "Payment Received 💰",
    desc: "We received your payment successfully.",
    time: "3h ago",
    type: "success",
  },
  {
    id: "4",
    title: "New Arrival 🆕",
    desc: "Streetwear 2026 collection just dropped.",
    time: "1d ago",
    type: "info",
  },
];

function getIcon(type: string) {
  switch (type) {
    case "success":
      return { name: "checkmark-circle", color: "#22C55E" };
    case "promo":
      return { name: "flash", color: "#F59E0B" };
    default:
      return { name: "notifications", color: "#3B82F6" };
  }
}

export default function Alerts() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F8FAFC" }}>
      <View
        style={{
          paddingHorizontal: 20,
          paddingTop: 28,
          paddingBottom: 10,
        }}
      >
        <Text
          style={{
            fontSize: 30,
            fontWeight: "900",
            color: "#0F172A",
          }}
        >
          Alerts
        </Text>

        <Text style={{ color: "#64748B", marginTop: 6 }}>
          Latest updates & notifications
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
      >
        {alerts.map((item) => {
          const icon = getIcon(item.type);

          return (
            <Pressable
              key={item.id}
              style={{
                flexDirection: "row",
                alignItems: "center",
                backgroundColor: "#fff",
                padding: 14,
                borderRadius: 18,
                marginBottom: 12,

                shadowColor: "#000",
                shadowOpacity: 0.05,
                shadowRadius: 10,
                elevation: 3,
              }}
            >
              <View
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 22,
                  backgroundColor: "#F1F5F9",
                  justifyContent: "center",
                  alignItems: "center",
                  marginRight: 12,
                }}
              >
                <Ionicons
                  name={icon.name as any}
                  size={22}
                  color={icon.color}
                />
              </View>

              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: 15,
                    fontWeight: "800",
                    color: "#0F172A",
                  }}
                >
                  {item.title}
                </Text>

                <Text
                  numberOfLines={2}
                  style={{
                    marginTop: 2,
                    fontSize: 13,
                    color: "#64748B",
                  }}
                >
                  {item.desc}
                </Text>
              </View>

              <Text
                style={{
                  fontSize: 11,
                  color: "#94A3B8",
                  marginLeft: 10,
                }}
              >
                {item.time}
              </Text>
            </Pressable>
          );
        })}

        <Pressable
          style={{
            marginTop: 10,
            backgroundColor: "#111827",
            padding: 14,
            borderRadius: 14,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "700" }}>
            Clear All Alerts
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
