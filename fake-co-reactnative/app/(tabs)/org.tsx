import { router } from "expo-router";
import { Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Avatar } from "@/components/fakeco/avatar";
import { SectionTitle } from "@/components/fakeco/section-title";
import { FC } from "@/constants/fakeco";
import { FAKECO_PEOPLE, FAKECO_TEAMS, TEAM_HUES } from "@/data/people";

export default function OrgScreen() {
  // Same synthetic counts the design uses (so the bar lengths feel populated).
  const counts = FAKECO_TEAMS.map((t) => ({
    team: t,
    count: FAKECO_PEOPLE.filter((p) => p.team === t).length * 22 + 11,
    online: FAKECO_PEOPLE.filter((p) => p.team === t && p.online).length,
    hue: TEAM_HUES[t],
  }));
  const max = Math.max(...counts.map((c) => c.count));

  return (
    <SafeAreaView edges={["top"]} style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.eyebrow}>Organization</Text>
          <Text style={styles.title}>Teams</Text>
        </View>

        {/* Hero card */}
        <View style={styles.heroWrap}>
          <View style={styles.hero}>
            <View style={styles.heroOverlay} />
            <Text style={styles.heroEyebrow}>FakeCo, globally</Text>
            <View style={styles.heroPeopleRow}>
              <Text style={styles.heroBig}>1,248</Text>
              <Text style={styles.heroCaption}>people · 24 offices</Text>
            </View>
            <View style={styles.heroStats}>
              <HeroStat value="312" label="online now" />
              <HeroStat value="+47" label="this quarter" />
              <HeroStat value="4.8" label="avg yrs tenure" />
            </View>
          </View>
        </View>

        {/* Headcount by team */}
        <View style={{ paddingHorizontal: 20 }}>
          <SectionTitle>Headcount by team</SectionTitle>
          <View style={styles.barCard}>
            {counts.map((c, i) => (
              <View
                key={c.team}
                style={[styles.barRow, i < counts.length - 1 && styles.barRowDivider]}
              >
                <Text style={styles.barLabel}>{c.team}</Text>
                <View style={styles.barTrack}>
                  <View
                    style={{
                      width: `${(c.count / max) * 100}%`,
                      height: "100%",
                      backgroundColor: `hsl(${c.hue}, 50%, 55%)`,
                      borderRadius: 999,
                    }}
                  />
                </View>
                <Text style={styles.barCount}>{c.count}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Recently joined */}
        <View style={{ paddingHorizontal: 20, paddingTop: 14 }}>
          <SectionTitle>Recently joined</SectionTitle>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 10 }}
          >
            {FAKECO_PEOPLE.slice(0, 6).map((p) => {
              const first = p.name.split(" ")[0];
              const lastInitial = p.name.split(" ")[1]?.[0] ?? "";
              return (
                <Pressable
                  key={p.id}
                  onPress={() => router.push(`/person/${p.id}`)}
                  style={styles.recentCard}
                >
                  <Avatar name={p.name} initials={p.initials} hue={p.hue} size={44} />
                  <Text style={styles.recentName}>
                    {first} {lastInitial}.
                  </Text>
                  <Text style={styles.recentRole} numberOfLines={1}>
                    {p.role}
                  </Text>
                  <Text style={styles.recentJoined}>Joined {p.start}</Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function HeroStat({ value, label }: { value: string; label: string }) {
  return (
    <View>
      <Text style={styles.heroStatValue}>{value}</Text>
      <Text style={styles.heroStatLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: FC.BG },
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 },
  eyebrow: {
    fontSize: 12,
    color: FC.INK_3,
    fontWeight: "500",
    letterSpacing: 0.4,
    textTransform: "uppercase",
  },
  title: { fontSize: 28, fontWeight: "700", color: FC.INK, letterSpacing: -0.5, marginTop: 2 },
  heroWrap: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 14 },
  hero: {
    backgroundColor: FC.INDIGO,
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 16,
    overflow: "hidden",
  },
  // Subtle darker overlay on the bottom-right to fake the original gradient.
  heroOverlay: {
    position: "absolute",
    right: 0,
    bottom: 0,
    width: "75%",
    height: "75%",
    backgroundColor: FC.INDIGO_DARK,
    opacity: 0.45,
    transform: [{ skewY: "-15deg" }],
    borderRadius: 16,
  },
  heroEyebrow: {
    color: "#fff",
    opacity: 0.8,
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  heroPeopleRow: { flexDirection: "row", alignItems: "baseline", gap: 8, marginTop: 6 },
  heroBig: { color: "#fff", fontSize: 36, fontWeight: "700", letterSpacing: -1 },
  heroCaption: { color: "#fff", opacity: 0.85, fontSize: 13 },
  heroStats: { flexDirection: "row", gap: 18, marginTop: 14 },
  heroStatValue: { color: "#fff", fontSize: 18, fontWeight: "700" },
  heroStatLabel: { color: "#fff", opacity: 0.8, fontSize: 11 },
  barCard: {
    backgroundColor: FC.CARD,
    borderWidth: 1,
    borderColor: FC.LINE,
    borderRadius: 14,
    paddingHorizontal: 14,
  },
  barRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
  },
  barRowDivider: { borderBottomWidth: 1, borderBottomColor: FC.LINE_2 },
  barLabel: { width: 86, fontSize: 13, fontWeight: "600", color: FC.INK },
  barTrack: { flex: 1, height: 8, backgroundColor: FC.LINE_2, borderRadius: 999, overflow: "hidden" },
  barCount: { width: 36, textAlign: "right", fontSize: 13, fontWeight: "600", color: FC.INK },
  recentCard: {
    width: 130,
    padding: 12,
    backgroundColor: FC.CARD,
    borderWidth: 1,
    borderColor: FC.LINE,
    borderRadius: 14,
  },
  recentName: { fontSize: 13, fontWeight: "600", color: FC.INK, marginTop: 8, lineHeight: 16 },
  recentRole: { fontSize: 11, color: FC.INK_3, marginTop: 2 },
  recentJoined: { fontSize: 10, color: FC.INDIGO, marginTop: 6, fontWeight: "600" },
});
