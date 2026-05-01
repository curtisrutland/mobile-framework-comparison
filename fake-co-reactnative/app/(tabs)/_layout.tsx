import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

import { HapticTab } from "@/components/haptic-tab";
import { FC } from "@/constants/fakeco";

type IconName = keyof typeof Ionicons.glyphMap;

const tabIcon =
  (name: IconName) =>
  ({ color, size }: { color: string; size: number }) => (
    <Ionicons name={name} size={size ?? 22} color={color} />
  );

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: FC.INDIGO,
        tabBarInactiveTintColor: FC.INK_3,
        tabBarButton: HapticTab,
        tabBarStyle: {
          backgroundColor: FC.CARD,
          borderTopColor: FC.LINE,
        },
        tabBarLabelStyle: { fontWeight: "600", fontSize: 11 },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: "People", tabBarIcon: tabIcon("people-outline") }}
      />
      <Tabs.Screen
        name="org"
        options={{ title: "Org", tabBarIcon: tabIcon("briefcase-outline") }}
      />
      <Tabs.Screen
        name="you"
        options={{ title: "You", tabBarIcon: tabIcon("person-outline") }}
      />
    </Tabs>
  );
}
