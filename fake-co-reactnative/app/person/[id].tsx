import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { ScrollView, StatusBar, StyleSheet, Text, View, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Avatar } from "@/components/fakeco/avatar";
import { SectionTitle } from "@/components/fakeco/section-title";
import { FC } from "@/constants/fakeco";
import { FAKECO_PEOPLE, findPerson } from "@/data/people";

const TZ_OFFSETS: Record<string, number> = {
  WAT: 1, CET: 1, KST: 9, GST: 4, BRT: -3, JST: 9, WET: 0, EST: -5, IST: 5.5, PST: -8,
};

type IconName = keyof typeof Ionicons.glyphMap;

export default function ProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const person = findPerson(Number(id));

  if (!person) {
    return (
      <SafeAreaView edges={["top"]} style={styles.safe}>
        <Text style={{ padding: 20, color: FC.INK_2 }}>Person not found.</Text>
      </SafeAreaView>
    );
  }

  const teammates = FAKECO_PEOPLE.filter((x) => x.team === person.team && x.id !== person.id).slice(0, 6);

  return (
    <SafeAreaView edges={["top"]} style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.headerRow}>
          <Pressable onPress={() => router.back()} style={styles.iconBtn}>
            <Ionicons name="chevron-back" size={18} color={FC.INK} />
          </Pressable>
          <Text style={styles.headerTitle}>Profile</Text>
          <Pressable style={styles.iconBtn}>
            <Ionicons name="ellipsis-horizontal" size={18} color={FC.INK} />
          </Pressable>
        </View>

        {/* Identity */}
        <View style={styles.identity}>
          <Avatar name={person.name} initials={person.initials} hue={person.hue} size={88} online={person.online} />
          <Text style={styles.name}>{person.name}</Text>
          <Text style={styles.pronouns}>{person.pronouns}</Text>
          <Text style={styles.role}>{person.role}</Text>
          <View style={styles.teamPill}>
            <Ionicons name="people-outline" size={13} color={FC.INDIGO} />
            <Text style={styles.teamPillText}>{person.team}</Text>
          </View>
        </View>

        {/* Action row */}
        <View style={styles.actionRow}>
          <ActionBtn icon="chatbubble-outline" label="Message" primary />
          <ActionBtn icon="calendar-outline" label="Meet" />
          <ActionBtn icon="mail-outline" label="Email" />
          <ActionBtn icon="call-outline" label="Call" />
        </View>

        {/* Info card */}
        <View style={{ paddingHorizontal: 20 }}>
          <View style={styles.infoCard}>
            <InfoRow icon="location-outline" label="Location" value={`${person.loc} · ${person.tz}`} />
            <InfoRow icon="briefcase-outline" label="Joined" value={person.start} />
            <InfoRow icon="globe-outline" label="Working hours" value="9:00 – 17:30" last />
          </View>
        </View>

        {/* Local time */}
        <View style={{ paddingHorizontal: 20, paddingTop: 14 }}>
          <SectionTitle>Local time</SectionTitle>
          <TimeChart tz={person.tz} hue={person.hue} />
        </View>

        {/* Skills */}
        <View style={{ paddingHorizontal: 20, paddingTop: 14 }}>
          <SectionTitle>Skills & focus</SectionTitle>
          <View style={styles.skillsWrap}>
            {person.sk.map((s) => (
              <View key={s} style={styles.skillChip}>
                <Text style={styles.skillChipText}>{s}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Teammates */}
        <View style={{ paddingHorizontal: 20, paddingTop: 18 }}>
          <SectionTitle>In the same team</SectionTitle>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10 }}>
            {teammates.map((x) => {
              const first = x.name.split(" ")[0];
              const lastInitial = x.name.split(" ")[1]?.[0] ?? "";
              const roleShort = x.role.split(" ").slice(-2).join(" ");
              return (
                <Pressable
                  key={x.id}
                  onPress={() => router.push(`/person/${x.id}`)}
                  style={styles.teammateCard}
                >
                  <View style={{ alignItems: "center", marginBottom: 6 }}>
                    <Avatar name={x.name} initials={x.initials} hue={x.hue} size={40} />
                  </View>
                  <Text style={styles.teammateName} numberOfLines={1}>
                    {first} {lastInitial}.
                  </Text>
                  <Text style={styles.teammateRole} numberOfLines={1}>
                    {roleShort}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function ActionBtn({ icon, label, primary }: { icon: IconName; label: string; primary?: boolean }) {
  return (
    <Pressable
      style={[
        styles.actionBtn,
        primary
          ? { backgroundColor: FC.INDIGO, borderColor: FC.INDIGO }
          : { backgroundColor: FC.CARD, borderColor: FC.LINE },
      ]}
    >
      <Ionicons name={icon} size={18} color={primary ? "#fff" : FC.INK_2} />
      <Text style={[styles.actionLabel, { color: primary ? "#fff" : FC.INK }]}>{label}</Text>
    </Pressable>
  );
}

function InfoRow({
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
    <View style={[styles.infoRow, !last && styles.infoRowDivider]}>
      <View style={styles.infoIcon}>
        <Ionicons name={icon} size={15} color={FC.INK_2} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );
}

function TimeChart({ tz, hue }: { tz: string; hue: number }) {
  const meH = 14;
  const offset = (TZ_OFFSETS[tz] ?? 0) - TZ_OFFSETS.EST;
  const theirH = (((meH + offset) % 24) + 24) % 24;
  const work = (h: number) => h >= 9 && h < 17.5;
  const isWorking = work(theirH);
  const hourInt = Math.floor(theirH);
  const minutes = theirH % 1 ? "30" : "00";

  return (
    <View style={styles.timeCard}>
      <View style={styles.timeHeader}>
        <View>
          <Text style={styles.timeNow}>
            {String(hourInt).padStart(2, "0")}:{minutes}
          </Text>
          <Text style={styles.timeSub}>
            {tz} · {offset === 0 ? "same as you" : `${offset > 0 ? "+" : ""}${offset}h vs you`}
          </Text>
        </View>
        <View
          style={[
            styles.timeBadge,
            { backgroundColor: isWorking ? FC.OK_SOFT : FC.BG },
          ]}
        >
          <Text style={[styles.timeBadgeText, { color: isWorking ? FC.OK : FC.INK_3 }]}>
            {isWorking ? "● Working hours" : "○ After hours"}
          </Text>
        </View>
      </View>
      <View style={styles.timeBars}>
        {Array.from({ length: 24 }).map((_, h) => {
          const isWork = work(h);
          const isNow = h === hourInt;
          const bg = isNow ? FC.INDIGO : isWork ? `hsl(${hue}, 60%, 80%)` : FC.LINE;
          return <View key={h} style={[styles.timeBar, { height: isWork ? 28 : 14, backgroundColor: bg }]} />;
        })}
      </View>
      <View style={styles.timeLabels}>
        <Text style={styles.timeLabel}>00</Text>
        <Text style={styles.timeLabel}>06</Text>
        <Text style={styles.timeLabel}>12</Text>
        <Text style={styles.timeLabel}>18</Text>
        <Text style={styles.timeLabel}>24</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: FC.BG },
  scroll: { paddingBottom: 28 },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
  },
  headerTitle: { fontSize: 13, fontWeight: "600", color: FC.INK_2 },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: FC.LINE,
    backgroundColor: FC.CARD,
    alignItems: "center",
    justifyContent: "center",
  },
  identity: { paddingTop: 8, paddingBottom: 18, paddingHorizontal: 24, alignItems: "center" },
  name: { fontSize: 22, fontWeight: "700", color: FC.INK, marginTop: 12, letterSpacing: -0.4 },
  pronouns: { fontSize: 13, color: FC.INK_3, marginTop: 2 },
  role: { fontSize: 15, color: FC.INK_2, marginTop: 6 },
  teamPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 10,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: FC.INDIGO_SOFT,
  },
  teamPillText: { color: FC.INDIGO, fontSize: 12, fontWeight: "600" },
  actionRow: {
    paddingHorizontal: 20,
    paddingBottom: 18,
    flexDirection: "row",
    gap: 8,
  },
  actionBtn: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
    gap: 4,
  },
  actionLabel: { fontSize: 11.5, fontWeight: "600" },
  infoCard: {
    backgroundColor: FC.CARD,
    borderWidth: 1,
    borderColor: FC.LINE,
    borderRadius: 14,
    overflow: "hidden",
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  infoRowDivider: { borderBottomWidth: 1, borderBottomColor: FC.LINE_2 },
  infoIcon: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: FC.BG,
    alignItems: "center",
    justifyContent: "center",
  },
  infoLabel: { fontSize: 11, color: FC.INK_3, fontWeight: "500" },
  infoValue: { fontSize: 14, color: FC.INK, marginTop: 1 },
  timeCard: {
    backgroundColor: FC.CARD,
    borderWidth: 1,
    borderColor: FC.LINE,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 12,
  },
  timeHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  timeNow: { fontSize: 22, fontWeight: "700", color: FC.INK, letterSpacing: -0.4 },
  timeSub: { fontSize: 12, color: FC.INK_3, marginTop: 1 },
  timeBadge: { paddingHorizontal: 9, paddingVertical: 4, borderRadius: 999 },
  timeBadgeText: { fontSize: 11, fontWeight: "600" },
  timeBars: { flexDirection: "row", gap: 1.5, alignItems: "flex-end", height: 32 },
  timeBar: { flex: 1, borderRadius: 2 },
  timeLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 6,
  },
  timeLabel: { fontSize: 9.5, color: FC.INK_3 },
  skillsWrap: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  skillChip: {
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: FC.CARD,
    borderWidth: 1,
    borderColor: FC.LINE,
  },
  skillChipText: { fontSize: 12.5, fontWeight: "500", color: FC.INK_2 },
  teammateCard: {
    width: 96,
    padding: 10,
    backgroundColor: FC.CARD,
    borderWidth: 1,
    borderColor: FC.LINE,
    borderRadius: 12,
    alignItems: "center",
  },
  teammateName: { fontSize: 11.5, fontWeight: "600", color: FC.INK, lineHeight: 14 },
  teammateRole: { fontSize: 10, color: FC.INK_3, marginTop: 2 },
});
