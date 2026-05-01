import { Text } from "react-native";

import { FC } from "@/constants/fakeco";

export function SectionTitle({ children }: { children: string }) {
  return (
    <Text
      style={{
        fontSize: 11,
        fontWeight: "600",
        letterSpacing: 1.2,
        color: FC.INK_3,
        paddingTop: 4,
        paddingHorizontal: 4,
        paddingBottom: 10,
        textTransform: "uppercase",
      }}
    >
      {children}
    </Text>
  );
}
