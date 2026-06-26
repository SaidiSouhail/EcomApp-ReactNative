import { Ionicons } from "@expo/vector-icons";
import { Image, Pressable, ScrollView, Text, View } from "react-native";

export default function Profile() {
  return (
    <View className="flex-1 bg-[#F8FAFC]">
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="px-5 pt-12">
          <Text className="text-3xl font-extrabold text-slate-900">
            Profile
          </Text>

          <Text className="text-slate-500 mt-1">
            Manage your account & settings
          </Text>
        </View>

        <View className="mx-4 mt-6 bg-white rounded-2xl p-5 shadow-sm">
          <View className="flex-row items-center">
            <Image
              source={{
                uri: "https://i.pravatar.cc/150?img=12",
              }}
              className="w-16 h-16 rounded-full mr-4"
            />

            <View className="flex-1">
              <Text className="text-lg font-bold text-slate-900">Alex</Text>

              <Text className="text-slate-500 mt-1">alex@gmail.com</Text>

              <View className="flex-row items-center mt-2">
                <Ionicons name="star" size={14} color="#FACC15" />
                <Text className="ml-1 text-slate-500 text-sm">
                  Premium Member
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View className="px-4 mt-6 space-y-3">
          <ProfileItem icon="person-outline" label="Edit Profile" />
          <ProfileItem icon="bag-outline" label="My Orders" />
          <ProfileItem icon="heart-outline" label="Favorites" color="#EF4444" />
          <ProfileItem icon="settings-outline" label="Settings" />
        </View>

        <Pressable className="mx-4 mt-8 bg-slate-900 py-4 rounded-xl items-center">
          <Text className="text-white font-bold">Logout</Text>
        </Pressable>

        <View className="h-10" />
      </ScrollView>
    </View>
  );
}

function ProfileItem({
  icon,
  label,
  color = "#2563EB",
}: {
  icon: any;
  label: string;
  color?: string;
}) {
  return (
    <Pressable className="flex-row items-center bg-white p-4 rounded-xl shadow-sm">
      <Ionicons name={icon} size={20} color={color} />

      <Text className="flex-1 ml-3 text-slate-900 font-semibold">{label}</Text>

      <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
    </Pressable>
  );
}
