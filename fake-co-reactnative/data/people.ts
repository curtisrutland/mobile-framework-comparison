export type Person = {
  id: number;
  name: string;
  role: string;
  team: string;
  loc: string;
  tz: string;
  hue: number;
  initials: string;
  online: boolean;
  pronouns: string;
  start: string;
  sk: string[];
};

export const FAKECO_TEAMS = [
  "Engineering",
  "Design",
  "Product",
  "Marketing",
  "Operations",
  "Finance",
  "People",
] as const;

export const FAKECO_PEOPLE: Person[] = [
  { id: 1,  name: "Amara Okonkwo",        role: "Staff Engineer",          team: "Engineering", loc: "Lagos",     tz: "WAT", hue: 18,  initials: "AO", online: true,  pronouns: "she/her", start: "2021", sk: ["Distributed systems", "Go", "Kafka"] },
  { id: 2,  name: "Bjorn Halvorsen",      role: "Engineering Manager",     team: "Engineering", loc: "Oslo",      tz: "CET", hue: 220, initials: "BH", online: true,  pronouns: "he/him",  start: "2019", sk: ["Leadership", "Platform", "SRE"] },
  { id: 3,  name: "Camille Aragon",       role: "Senior Product Designer", team: "Design",      loc: "Lyon",      tz: "CET", hue: 320, initials: "CA", online: false, pronouns: "she/her", start: "2022", sk: ["Design systems", "Motion", "Research"] },
  { id: 4,  name: "Daniel Park",          role: "Product Manager",         team: "Product",     loc: "Seoul",     tz: "KST", hue: 280, initials: "DP", online: true,  pronouns: "he/him",  start: "2020", sk: ["Strategy", "Analytics", "Roadmapping"] },
  { id: 5,  name: "Elena Voskresenskaya", role: "Brand Designer",          team: "Design",      loc: "Berlin",    tz: "CET", hue: 12,  initials: "EV", online: false, pronouns: "she/her", start: "2023", sk: ["Identity", "Type", "Illustration"] },
  { id: 6,  name: "Faisal Rahman",        role: "Head of Marketing",       team: "Marketing",   loc: "Dubai",     tz: "GST", hue: 145, initials: "FR", online: true,  pronouns: "he/him",  start: "2018", sk: ["Brand", "Growth", "Comms"] },
  { id: 7,  name: "Gabriela Souza",       role: "Backend Engineer",        team: "Engineering", loc: "São Paulo", tz: "BRT", hue: 195, initials: "GS", online: true,  pronouns: "she/her", start: "2022", sk: ["Postgres", "Python", "APIs"] },
  { id: 8,  name: "Hiro Tanaka",          role: "iOS Engineer",            team: "Engineering", loc: "Tokyo",     tz: "JST", hue: 250, initials: "HT", online: false, pronouns: "he/him",  start: "2021", sk: ["Swift", "SwiftUI", "Combine"] },
  { id: 9,  name: "Ines Carvalho",        role: "People Partner",          team: "People",      loc: "Lisbon",    tz: "WET", hue: 60,  initials: "IC", online: true,  pronouns: "she/her", start: "2020", sk: ["Coaching", "L&D", "Policy"] },
  { id: 10, name: "Jamal Edwards",        role: "Finance Lead",            team: "Finance",     loc: "New York",  tz: "EST", hue: 100, initials: "JE", online: false, pronouns: "he/him",  start: "2017", sk: ["FP&A", "Modeling", "Audit"] },
  { id: 11, name: "Kalinda Iyer",         role: "Operations Manager",      team: "Operations",  loc: "Bengaluru", tz: "IST", hue: 340, initials: "KI", online: true,  pronouns: "she/her", start: "2019", sk: ["Vendors", "Workplace", "Process"] },
  { id: 12, name: "Lukas Becker",         role: "Android Engineer",        team: "Engineering", loc: "Munich",    tz: "CET", hue: 165, initials: "LB", online: true,  pronouns: "he/him",  start: "2023", sk: ["Kotlin", "Compose", "Gradle"] },
];

export const FAKECO_ME = {
  name: "Mira Levitt",
  role: "Staff Product Designer",
  team: "Design",
  loc: "Brooklyn",
  initials: "ML",
  hue: 280,
};

export const TEAM_HUES: Record<string, number> = {
  Engineering: 220,
  Design: 320,
  Product: 280,
  Marketing: 145,
  Operations: 60,
  Finance: 100,
  People: 12,
};

export function findPerson(id: number) {
  return FAKECO_PEOPLE.find((p) => p.id === id);
}
