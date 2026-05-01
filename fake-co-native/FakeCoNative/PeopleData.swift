import Foundation

struct Person: Identifiable, Hashable {
    let id: Int
    let name: String
    let role: String
    let team: String
    let loc: String
    let tz: String
    let hue: Int
    let initials: String
    let online: Bool
    let pronouns: String
    let start: String
    let skills: [String]

    var letter: String { String(name.prefix(1)).uppercased() }
    var subLine: String { "\(role) · \(team)" }
    var firstName: String { String(name.split(separator: " ").first ?? "") }
    var lastInitial: String {
        let parts = name.split(separator: " ")
        return parts.count > 1 ? String(parts[1].prefix(1)) : ""
    }
}

enum FakeCoData {
    static let teams = [
        "Engineering", "Design", "Product", "Marketing", "Operations", "Finance", "People",
    ]

    static let teamHues: [String: Int] = [
        "Engineering": 220, "Design": 320, "Product": 280,
        "Marketing": 145, "Operations": 60, "Finance": 100, "People": 12,
    ]

    static let me = (
        name: "Mira Levitt",
        role: "Staff Product Designer",
        team: "Design",
        loc: "Brooklyn",
        initials: "ML",
        hue: 280
    )

    static let people: [Person] = [
        .init(id: 1,  name: "Amara Okonkwo",        role: "Staff Engineer",          team: "Engineering", loc: "Lagos",     tz: "WAT", hue: 18,  initials: "AO", online: true,  pronouns: "she/her", start: "2021", skills: ["Distributed systems", "Go", "Kafka"]),
        .init(id: 2,  name: "Bjorn Halvorsen",      role: "Engineering Manager",     team: "Engineering", loc: "Oslo",      tz: "CET", hue: 220, initials: "BH", online: true,  pronouns: "he/him",  start: "2019", skills: ["Leadership", "Platform", "SRE"]),
        .init(id: 3,  name: "Camille Aragon",       role: "Senior Product Designer", team: "Design",      loc: "Lyon",      tz: "CET", hue: 320, initials: "CA", online: false, pronouns: "she/her", start: "2022", skills: ["Design systems", "Motion", "Research"]),
        .init(id: 4,  name: "Daniel Park",          role: "Product Manager",         team: "Product",     loc: "Seoul",     tz: "KST", hue: 280, initials: "DP", online: true,  pronouns: "he/him",  start: "2020", skills: ["Strategy", "Analytics", "Roadmapping"]),
        .init(id: 5,  name: "Elena Voskresenskaya", role: "Brand Designer",          team: "Design",      loc: "Berlin",    tz: "CET", hue: 12,  initials: "EV", online: false, pronouns: "she/her", start: "2023", skills: ["Identity", "Type", "Illustration"]),
        .init(id: 6,  name: "Faisal Rahman",        role: "Head of Marketing",       team: "Marketing",   loc: "Dubai",     tz: "GST", hue: 145, initials: "FR", online: true,  pronouns: "he/him",  start: "2018", skills: ["Brand", "Growth", "Comms"]),
        .init(id: 7,  name: "Gabriela Souza",       role: "Backend Engineer",        team: "Engineering", loc: "São Paulo", tz: "BRT", hue: 195, initials: "GS", online: true,  pronouns: "she/her", start: "2022", skills: ["Postgres", "Python", "APIs"]),
        .init(id: 8,  name: "Hiro Tanaka",          role: "iOS Engineer",            team: "Engineering", loc: "Tokyo",     tz: "JST", hue: 250, initials: "HT", online: false, pronouns: "he/him",  start: "2021", skills: ["Swift", "SwiftUI", "Combine"]),
        .init(id: 9,  name: "Ines Carvalho",        role: "People Partner",          team: "People",      loc: "Lisbon",    tz: "WET", hue: 60,  initials: "IC", online: true,  pronouns: "she/her", start: "2020", skills: ["Coaching", "L&D", "Policy"]),
        .init(id: 10, name: "Jamal Edwards",        role: "Finance Lead",            team: "Finance",     loc: "New York",  tz: "EST", hue: 100, initials: "JE", online: false, pronouns: "he/him",  start: "2017", skills: ["FP&A", "Modeling", "Audit"]),
        .init(id: 11, name: "Kalinda Iyer",         role: "Operations Manager",      team: "Operations",  loc: "Bengaluru", tz: "IST", hue: 340, initials: "KI", online: true,  pronouns: "she/her", start: "2019", skills: ["Vendors", "Workplace", "Process"]),
        .init(id: 12, name: "Lukas Becker",         role: "Android Engineer",        team: "Engineering", loc: "Munich",    tz: "CET", hue: 165, initials: "LB", online: true,  pronouns: "he/him",  start: "2023", skills: ["Kotlin", "Compose", "Gradle"]),
    ]

    static func find(_ id: Int) -> Person? {
        people.first { $0.id == id }
    }
}
