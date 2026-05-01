import { Ionicons } from "@expo/vector-icons";
import { Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Avatar } from "@/components/fakeco/avatar";
import { SectionTitle } from "@/components/fakeco/section-title";
import { FC } from "@/constants/fakeco";
import { FAKECO_ME } from "@/data/people";

type IconName = keyof typeof Ionicons.glyphMap;

export default function YouScreen() {
  return (
    <SafeAreaView edges={["top"]} style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>Profile</Text>
            <Text style={styles.title}>You</Text>
          </View>
          <Pressable style={styles.iconBtn}>
            <Ionicons name="notifications-outline" size={18} color={FC.INK_2} />
          </Pressable>
        </View>

        {/* Identity card */}
        <View style={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 14 }}>
          <View style={styles.idCard}>
            <Avatar
              name={FAKECO_ME.name}
              initials={FAKECO_ME.initials}
              hue={FAKECO_ME.hue}
              size={64}
              online
            />
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.idName}>{FAKECO_ME.name}</Text>
              <Text style={styles.idRole}>{FAKECO_ME.role}</Text>
              <Text style={styles.idLoc}>
                {FAKECO_ME.team} · {FAKECO_ME.loc}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={FC.INK_3} />
          </View>
        </View>

        {/* Quick actions grid */}
        <View style={{ paddingHorizontal: 20, paddingBottom: 6 }}>
          <SectionTitle>Quick actions</SectionTitle>
          <View style={styles.grid}>
            <QuickTile icon="qr-code-outline" title="My badge" sub="Show QR" tone="indigo" />
            <QuickTile icon="calendar-outline" title="Time off" sub="14 days left" />
            <QuickTile icon="document-text-outline" title="Expenses" sub="2 pending" />
            <QuickTile icon="star-outline" title="Kudos" sub="Send recognition" />
          </View>
        </View>

        {/* Settings */}
        <View style={{ paddingHorizontal: 20, paddingTop: 14 }}>
          <SectionTitle>Account</SectionTitle>
          <View style={styles.settingsCard}>
            <SettingRow icon="notifications-outline" label="Notifications" value="On" />
            <SettingRow icon="globe-outline" label="Language" value="English (US)" />
            <SettingRow icon="briefcase-outline" label="Working hours" value="9:00 – 17:30" />
            <SettingRow icon="people-outline" label="Reporting to" value="B. Halvorsen" last />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function QuickTile({
  icon,
  title,
  sub,
  tone,
}: {
  icon: IconName;
  title: string;
  sub: string;
  tone?: "indigo";
}) {
  const indigo = tone === "indigo";
  return (
    <Pressable
      style={[
        styles.quick,
        indigo
          ? { backgroundColor: FC.INDIGO, borderColor: FC.INDIGO }
          : { backgroundColor: FC.CARD, borderColor: FC.LINE },
      ]}
    >
      <View
        style={[
          styles.quickIcon,
          { backgroundColor: indigo ? "rgba(255,255,255,0.18)" : FC.BG },
        ]}
      >
        <Ionicons name={icon} size={17} color={indigo ? "#fff" : FC.INK_2} />
      </View>
      <Text style={[styles.quickTitle, { color: indigo ? "#fff" : FC.INK }]}>{title}</Text>
      <Text
        style={[
          styles.quickSub,
          { color: indigo ? "rgba(255,255,255,0.8)" : FC.INK_3 },
        ]}
      >
        {sub}
      </Text>
    </Pressable>
  );
}

function SettingRow({
  icon,
  label,
  value,
  last,
}: {
  icon: IconName;
  label: string;
  value: string;
  last?: boolean;
}) {
  return (
    <View style={[styles.settingRow, !last && styles.settingRowDivider]}>
      <Ionicons name={icon} size={17} color={FC.INK_2} />
      <Text style={styles.settingLabel}>{label}</Text>
      <Text style={styles.settingValue}>{value}</Text>
      <Ionicons name="chevron-forward" size={14} color={FC.INK_3} />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: FC.BG },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  eyebrow: {
    fontSize: 12,
    color: FC.INK_3,
    fontWeight: "500",
    letterSpacing: 0.4,
    textTransform: "uppercase",
  },
  title: { fontSize: 28, fontWeight: "700", color: FC.INK, letterSpacing: -0.5, marginTop: 2 },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: FC.LINE,
    backgroundColor: FC.CARD,
    alignItems: "center",
    justifyContent: "center",
  },
  idCard: {
    backgroundColor: FC.CARD,
    borderWidth: 1,
    borderColor: FC.LINE,
    borderRadius: 16,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  idName: { fontSize: 17, fontWeight: "700", color: FC.INK, letterSpacing: -0.3 },
  idRole: { fontSize: 13, color: FC.INK_2, marginTop: 2 },
  idLoc: { fontSize: 12, color: FC.INK_3, marginTop: 2 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  quick: {
    flexBasis: "48%",
    flexGrow: 1,
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
  },
  quickIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  quickTitle: { fontSize: 14, fontWeight: "600" },
  quickSub: { fontSize: 11.5, marginTop: 2 },
  settingsCard: {
    backgroundColor: FC.CARD,
    borderWidth: 1,
    borderColor: FC.LINE,
    borderRadius: 14,
    overflow: "hidden",
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  settingRowDivider: { borderBottomWidth: 1, borderBottomColor: FC.LINE_2 },
  settingLabel: { flex: 1, fontSize: 14, color: FC.INK, fontWeight: "500" },
  settingValue: { fontSize: 13, color: FC.INK_3 },
});
