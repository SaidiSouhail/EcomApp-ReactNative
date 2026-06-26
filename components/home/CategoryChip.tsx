import { useState } from "react";
import { Pressable, Text } from "react-native";

export default function CategoryChip({ item }: any) {
  const [active, setActive] = useState(false);

  return (
    <Pressable
      onPress={() => setActive(!active)}
      style={{
        marginRight: 10,
        borderRadius: 999,
        backgroundColor: active ? "#2563EB" : "#F1F5F9",

        paddingHorizontal: 16,
        paddingVertical: 10,

        borderWidth: 1,
        borderColor: active ? "#2563EB" : "#E2E8F0",

        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",

        shadowColor: "#000",
        shadowOpacity: active ? 0.12 : 0.05,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
        elevation: active ? 4 : 2,
      }}
    >
      <Text
        style={{
          fontSize: 13,
          fontWeight: "700",
          color: active ? "#fff" : "#0F172A",
        }}
        numberOfLines={1}
      >
        {item.name}
      </Text>
    </Pressable>
  );
}
