import { CartProvider } from "@/context/CartContext";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "../../global.css";

export default function RootLayout() {
  return (
    <CartProvider>
      <StatusBar style="dark" />

      <Stack screenOptions={{ headerShown: false }} />
    </CartProvider>
  );
}
