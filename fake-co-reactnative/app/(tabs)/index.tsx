import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Avatar } from "@/components/fakeco/avatar";
import { FC } from "@/constants/fakeco";
import { FAKECO_PEOPLE, FAKECO_TEAMS, type Person } from "@/data/people";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export default function DirectoryScreen() {
  const [query, setQuery] = useState("");
  const [activeTeam, setActiveTeam] = useState<string>("All");

  const groups = useMemo(() => {
    const filtered = FAKECO_PEOPLE.filter((p) => {
      if (activeTeam !== "All" && p.team !== activeTeam) return false;
      if (!query) return true;
      const q = query.toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        p.role.toLowerCase().includes(q) ||
        p.team.toLowerCase().includes(q)
      );
    }).sort((a, b) => a.name.localeCompare(b.name));

    const map: Record<string, Person[]> = {};
    for (const p of filtered) {
      const k = p.name[0].toUpperCase();
      (map[k] ??= []).push(p);
    }
    return map;
  }, [query, activeTeam]);

  const letters = Object.keys(groups);
  const teams = ["All", ...FAKECO_TEAMS];
  const onlineNow = FAKECO_PEOPLE.filter((p) => p.online).length;

  return (
    <SafeAreaView edges={["top"]} style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.eyebrow}>FakeCo · 1,248 people</Text>
            <Text style={styles.title}>Directory</Text>
          </View>
          <Pressable style={styles.iconBtn}>
            <Ionicons name="qr-code-outline" size={18} color={FC.INK_2} />
          </Pressable>
        </View>

        {/* Search */}
        <View style={styles.searchRow}>
          <Ionicons name="search" size={18} color={FC.INK_3} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search name, role, team"
            placeholderTextColor={FC.INK_3}
            style={styles.searchInput}
          />
          <Ionicons name="options-outline" size={18} color={FC.INK_3} />
        </View>

        {/* Team chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {teams.map((t) => {
            const active = activeTeam === t;
            return (
              <Pressable
                key={t}
                onPress={() => setActiveTeam(t)}
                style={[styles.chip, active && styles.chipActive]}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>{t}</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Stat strip */}
        <View style={styles.statStrip}>
          <StatTile label="On now" value={String(onlineNow)} accent />
          <StatTile label="In your team" value="34" />
          <StatTile label="New this Q" value="12" />
        </View>

        {/* Grouped list */}
        <View style={styles.listRow}>
          <View style={styles.listCol}>
            {letters.map((L) => (
              <View key={L} style={styles.group}>
                <Text style={styles.groupLetter}>{L}</Text>
                <View style={styles.card}>
                  {groups[L].map((p, i) => (
                    <Pressable
                      key={p.id}
                      onPress={() => router.push(`/person/${p.id}`)}
                      style={[styles.personRow, i > 0 && styles.personRowDivider]}
                    >
                      <Avatar name={p.name} initials={p.initials} hue={p.hue} size={42} online={p.online} />
                      <View style={styles.personMain}>
                        <Text style={styles.personName} numberOfLines={1}>
                          {p.name}
                        </Text>
                        <Text style={styles.personMeta} numberOfLines={1}>
                          {p.role} · {p.team}
                        </Text>
                      </View>
                      <Text style={styles.personTz}>{p.tz}</Text>
                      <Ionicons name="chevron-forward" size={16} color={FC.INK_3} />
                    </Pressable>
                  ))}
                </View>
              </View>
            ))}
            {letters.length === 0 && (
              <Text style={styles.empty}>No matches for "{query}"</Text>
            )}
          </View>

          {/* Section index rail */}
          <View style={styles.rail}>
            {ALPHABET.map((L) => {
              const has = !!groups[L];
              return (
                <Text
                  key={L}
                  style={[
                    styles.railLetter,
                    { color: has ? FC.INDIGO : FC.INK_3, opacity: has ? 1 : 0.3 },
                  ]}
                >
                  {L}
                </Text>
              );
            })}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function StatTile({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <View
      style={[
        styles.statTile,
        accent
          ? { backgroundColor: FC.INDIGO_SOFT, borderColor: "transparent" }
          : { backgroundColor: FC.CARD, borderColor: FC.LINE },
      ]}
    >
      <Text style={[styles.statLabel, { color: accent ? FC.INDIGO : FC.INK_3 }]}>{label}</Text>
      <Text style={[styles.statValue, { color: accent ? FC.INDIGO : FC.INK }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: FC.BG },
  scrollContent: { paddingBottom: 24 },
  headerRow: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  eyebrow: {
    fontSize: 12,
    color: FC.INK_3,
    fontWeight: "500",
    letterSpacing: 0.4,
    textTransform: "uppercase",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: FC.INK,
    letterSpacing: -0.5,
    marginTop: 2,
  },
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
  searchRow: {
    marginHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: FC.CARD,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: FC.LINE,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: FC.INK,
    padding: 0,
  },
  chipsRow: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 14,
    gap: 6,
  },
  chip: {
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: FC.CARD,
    borderWidth: 1,
    borderColor: FC.LINE,
  },
  chipActive: { backgroundColor: FC.INK, borderColor: FC.INK },
  chipText: { fontSize: 13, fontWeight: "500", color: FC.INK_2 },
  chipTextActive: { color: "#fff" },
  statStrip: {
    paddingHorizontal: 20,
    paddingBottom: 16,
    flexDirection: "row",
    gap: 10,
  },
  statTile: {
    flex: 1,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  statLabel: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 0.3,
    textTransform: "uppercase",
  },
  statValue: { fontSize: 20, fontWeight: "700", marginTop: 2, letterSpacing: -0.4 },
  listRow: {
    flexDirection: "row",
  },
  listCol: { flex: 1, paddingHorizontal: 20 },
  group: { marginBottom: 14 },
  groupLetter: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 1.2,
    color: FC.INK_3,
    paddingHorizontal: 4,
    paddingTop: 4,
    paddingBottom: 8,
  },
  card: {
    backgroundColor: FC.CARD,
    borderWidth: 1,
    borderColor: FC.LINE,
    borderRadius: 14,
    overflow: "hidden",
  },
  personRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  personRowDivider: { borderTopWidth: 1, borderTopColor: FC.LINE_2 },
  personMain: { flex: 1, minWidth: 0 },
  personName: { fontSize: 15, fontWeight: "600", color: FC.INK, lineHeight: 19 },
  personMeta: { fontSize: 12.5, color: FC.INK_3, marginTop: 2 },
  personTz: { fontSize: 11, color: FC.INK_3, marginRight: 4 },
  empty: { padding: 40, textAlign: "center", color: FC.INK_3, fontSize: 14 },
  rail: {
    paddingHorizontal: 6,
    paddingTop: 4,
    alignItems: "center",
  },
  railLetter: { fontSize: 9.5, fontWeight: "600", lineHeight: 12 },
});
