import SwiftUI

struct OrgView: View {
    private struct TeamCount {
        let team: String
        let count: Int
        let hue: Int
    }

    private var counts: [TeamCount] {
        FakeCoData.teams.map { t in
            TeamCount(
                team: t,
                // Synthetic counts so the bars feel populated, matching the design.
                count: FakeCoData.people.filter { $0.team == t }.count * 22 + 11,
                hue: FakeCoData.teamHues[t] ?? 280
            )
        }
    }

    private var max: Int { counts.map(\.count).max() ?? 1 }
    private var recent: [Person] { Array(FakeCoData.people.prefix(6)) }

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 0) {
                VStack(alignment: .leading, spacing: 2) {
                    Text("ORGANIZATION")
                        .font(.system(size: 12, weight: .medium))
                        .tracking(0.4)
                        .foregroundStyle(Color.fcInk3)
                    Text("Teams")
                        .font(.system(size: 28, weight: .bold))
                        .tracking(-0.5)
                        .foregroundStyle(Color.fcInk)
                }
                .padding(.horizontal, 20)
                .padding(.bottom, 8)

                hero
                headcount
                recentlyJoined
            }
            .padding(.top, 16)
            .padding(.bottom, 24)
        }
        .background(Color.fcBg)
        .toolbar(.hidden, for: .navigationBar)
    }

    private var hero: some View {
        VStack(alignment: .leading, spacing: 0) {
            Text("FAKECO, GLOBALLY")
                .font(.system(size: 11, weight: .semibold))
                .tracking(0.5)
                .foregroundStyle(Color.white.opacity(0.85))
            HStack(alignment: .lastTextBaseline, spacing: 8) {
                Text("1,248")
                    .font(.system(size: 36, weight: .bold))
                    .tracking(-1)
                Text("people · 24 offices")
                    .font(.system(size: 13))
                    .foregroundStyle(Color.white.opacity(0.85))
            }
            .foregroundStyle(.white)
            .padding(.top, 6)

            HStack(alignment: .top, spacing: 18) {
                heroStat(value: "312", label: "online now")
                heroStat(value: "+47", label: "this quarter")
                heroStat(value: "4.8", label: "avg yrs tenure")
            }
            .padding(.top, 14)
        }
        .padding(18)
        .background(
            LinearGradient(
                colors: [Color.fcIndigo, Color.fcIndigoDark],
                startPoint: .topLeading,
                endPoint: .bottomTrailing
            )
        )
        .clipShape(RoundedRectangle(cornerRadius: 16))
        .padding(.horizontal, 20)
        .padding(.vertical, 8)
    }

    private func heroStat(value: String, label: String) -> some View {
        VStack(alignment: .leading, spacing: 0) {
            Text(value).font(.system(size: 18, weight: .bold)).foregroundStyle(.white)
            Text(label).font(.system(size: 11)).foregroundStyle(Color.white.opacity(0.8))
        }
    }

    private var headcount: some View {
        VStack(alignment: .leading, spacing: 0) {
            SectionTitle(text: "Headcount by team").padding(.horizontal, 24).padding(.top, 6)
            VStack(spacing: 0) {
                ForEach(Array(counts.enumerated()), id: \.element.team) { index, c in
                    HStack(spacing: 12) {
                        Text(c.team)
                            .font(.system(size: 13, weight: .semibold))
                            .foregroundStyle(Color.fcInk)
                            .frame(width: 86, alignment: .leading)
                        GeometryReader { geo in
                            ZStack(alignment: .leading) {
                                RoundedRectangle(cornerRadius: 4)
                                    .fill(Color.fcLine2)
                                    .frame(height: 8)
                                RoundedRectangle(cornerRadius: 4)
                                    .fill(Color.avatar(hue: c.hue))
                                    .frame(width: geo.size.width * (Double(c.count) / Double(max)), height: 8)
                            }
                        }
                        .frame(height: 8)
                        Text("\(c.count)")
                            .font(.system(size: 13, weight: .semibold))
                            .foregroundStyle(Color.fcInk)
                            .frame(width: 36, alignment: .trailing)
                            .monospacedDigit()
                    }
                    .padding(.vertical, 12)
                    if index < counts.count - 1 {
                        Rectangle().fill(Color.fcLine2).frame(height: 1)
                    }
                }
            }
            .padding(.horizontal, 14)
            .background(Color.fcCard)
            .clipShape(RoundedRectangle(cornerRadius: 14))
            .overlay(RoundedRectangle(cornerRadius: 14).stroke(Color.fcLine, lineWidth: 1))
            .padding(.horizontal, 20)
        }
    }

    private var recentlyJoined: some View {
        VStack(alignment: .leading, spacing: 0) {
            SectionTitle(text: "Recently joined").padding(.horizontal, 24).padding(.top, 18)
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 10) {
                    ForEach(recent) { p in
                        NavigationLink(value: p) {
                            VStack(alignment: .leading, spacing: 0) {
                                Avatar(name: p.name, initials: p.initials, hue: p.hue, size: 44)
                                Text("\(p.firstName) \(p.lastInitial).")
                                    .font(.system(size: 13, weight: .semibold))
                                    .foregroundStyle(Color.fcInk)
                                    .padding(.top, 8)
                                    .lineLimit(1)
                                Text(p.role)
                                    .font(.system(size: 11))
                                    .foregroundStyle(Color.fcInk3)
                                    .lineLimit(1)
                                    .padding(.top, 2)
                                Text("Joined \(p.start)")
                                    .font(.system(size: 10, weight: .semibold))
                                    .foregroundStyle(Color.fcIndigo)
                                    .padding(.top, 6)
                            }
                            .frame(width: 130, alignment: .leading)
                            .padding(12)
                            .background(Color.fcCard)
                            .clipShape(RoundedRectangle(cornerRadius: 14))
                            .overlay(
                                RoundedRectangle(cornerRadius: 14).stroke(Color.fcLine, lineWidth: 1)
                            )
                        }
                        .buttonStyle(.plain)
                    }
                }
                .padding(.horizontal, 20)
            }
        }
    }
}
