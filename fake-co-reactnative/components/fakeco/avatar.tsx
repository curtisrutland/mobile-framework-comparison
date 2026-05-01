import { Text, View } from "react-native";

import { FC, avatarColor } from "@/constants/fakeco";

type Props = {
  name?: string;
  initials?: string;
  hue?: number;
  size?: number;
  online?: boolean;
};

export function Avatar({ name = "", initials, hue = 280, size = 40, online }: Props) {
  const ini =
    initials ??
    name
      .split(" ")
      .map((s) => s[0])
      .slice(0, 2)
      .join("");
  const dot = Math.round(size * 0.28);
  return (
    <View style={{ width: size, height: size }}>
      <View
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: avatarColor(hue),
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text
          style={{
            color: "#fff",
            fontWeight: "600",
            fontSize: Math.round(size * 0.38),
            letterSpacing: 0.2,
          }}
        >
          {ini}
        </Text>
      </View>
      {online !== undefined && (
        <View
          style={{
            position: "absolute",
            right: -1,
            bottom: -1,
            width: dot,
            height: dot,
            borderRadius: dot / 2,
            backgroundColor: online ? FC.OK : "#bcbac0",
            borderWidth: 2.5,
            borderColor: "#fff",
          }}
        />
      )}
    </View>
  );
}
