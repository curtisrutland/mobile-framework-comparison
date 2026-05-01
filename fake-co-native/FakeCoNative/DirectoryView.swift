import SwiftUI

struct DirectoryView: View {
    @State private var query = ""
    @State private var activeTeam = "All"

    private let alphabet = Array("ABCDEFGHIJKLMNOPQRSTUVWXYZ").map { String($0) }

    private var filtered: [Person] {
        FakeCoData.people
            .filter { p in
                if activeTeam != "All" && p.team != activeTeam { return false }
                if query.isEmpty { return true }
                let q = query.lowercased()
                return p.name.lowercased().contains(q)
                    || p.role.lowercased().contains(q)
                    || p.team.lowercased().contains(q)
            }
            .sorted { $0.name < $1.name }
    }

    private var groups: [(letter: String, people: [Person])] {
        Dictionary(grouping: filtered, by: \.letter)
            .sorted { $0.key < $1.key }
            .map { (letter: $0.key, people: $0.value) }
    }

    private var availableLetters: Set<String> { Set(filtered.map(\.letter)) }
    private var onlineCount: Int { FakeCoData.people.filter(\.online).count }

    var body: some View {
        ScrollView {
            VStack(spacing: 0) {
                header
                searchBar
                chips
                stats
                listAndRail
            }
            .padding(.top, 16)
            .padding(.bottom, 24)
        }
        .background(Color.fcBg)
        .toolbar(.hidden, for: .navigationBar)
    }

    private var header: some View {
        HStack(alignment: .center) {
            VStack(alignment: .leading, spacing: 2) {
                Text("FAKECO · 1,248 PEOPLE")
                    .font(.system(size: 12, weight: .medium))
                    .tracking(0.4)
                    .foregroundStyle(Color.fcInk3)
                Text("Directory")
                    .font(.system(size: 28, weight: .bold))
                    .foregroundStyle(Color.fcInk)
                    .tracking(-0.5)
            }
            Spacer()
            Button {} label: {
                Image(systemName: "qrcode")
                    .font(.system(size: 17))
                    .foregroundStyle(Color.fcInk2)
                    .frame(width: 38, height: 38)
                    .background(Color.fcCard)
                    .overlay(Circle().stroke(Color.fcLine, lineWidth: 1))
                    .clipShape(Circle())
            }
            .buttonStyle(.plain)
        }
        .padding(.horizontal, 20)
        .padding(.bottom, 14)
    }

    private var searchBar: some View {
        HStack(spacing: 8) {
            Image(systemName: "magnifyingglass")
                .font(.system(size: 16))
                .foregroundStyle(Color.fcInk3)
            TextField("Search name, role, team", text: $query)
                .font(.system(size: 15))
                .textInputAutocapitalization(.never)
                .autocorrectionDisabled()
            Image(systemName: "line.3.horizontal.decrease")
                .font(.system(size: 16))
                .foregroundStyle(Color.fcInk3)
        }
        .padding(.horizontal, 12)
        .padding(.vertical, 10)
        .background(Color.fcCard)
        .clipShape(RoundedRectangle(cornerRadius: 12))
        .overlay(RoundedRectangle(cornerRadius: 12).stroke(Color.fcLine, lineWidth: 1))
        .padding(.horizontal, 20)
    }

    private var chips: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 6) {
                ForEach(["All"] + FakeCoData.teams, id: \.self) { t in
                    chip(t)
                }
            }
            .padding(.horizontal, 20)
        }
        .padding(.vertical, 14)
    }

    @ViewBuilder
    private func chip(_ t: String) -> some View {
        let active = activeTeam == t
        Button {
            activeTeam = t
        } label: {
            Text(t)
                .font(.system(size: 13, weight: .semibold))
                .foregroundStyle(active ? Color.white : Color.fcInk2)
                .padding(.horizontal, 13)
                .padding(.vertical, 7)
                .background(active ? Color.fcInk : Color.fcCard)
                .clipShape(Capsule())
                .overlay(Capsule().stroke(active ? Color.fcInk : Color.fcLine, lineWidth: 1))
        }
        .buttonStyle(.plain)
    }

    private var stats: some View {
        HStack(spacing: 10) {
            statTile(label: "On now", value: "\(onlineCount)", accent: true)
            statTile(label: "In your team", value: "34", accent: false)
            statTile(label: "New this Q", value: "12", accent: false)
        }
        .padding(.horizontal, 20)
        .padding(.bottom, 16)
    }

    private func statTile(label: String, value: String, accent: Bool) -> some View {
        VStack(alignment: .leading, spacing: 2) {
            Text(label.uppercased())
                .font(.system(size: 11, weight: .semibold))
                .tracking(0.3)
                .foregroundStyle(accent ? Color.fcIndigo : Color.fcInk3)
            Text(value)
                .font(.system(size: 20, weight: .bold))
                .tracking(-0.4)
                .foregroundStyle(accent ? Color.fcIndigo : Color.fcInk)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(.horizontal, 12)
        .padding(.vertical, 10)
        .background(accent ? Color.fcIndigoSoft : Color.fcCard)
        .clipShape(RoundedRectangle(cornerRadius: 12))
        .overlay(
            RoundedRectangle(cornerRadius: 12).stroke(
                accent ? Color.clear : Color.fcLine, lineWidth: 1
            )
        )
    }

    private var listAndRail: some View {
        HStack(alignment: .top, spacing: 0) {
            VStack(spacing: 10) {
                if groups.isEmpty {
                    Text("No matches for \"\(query)\"")
                        .font(.system(size: 14))
                        .foregroundStyle(Color.fcInk3)
                        .padding(40)
                }
                ForEach(groups, id: \.letter) { group in
                    groupCard(group: group)
                }
            }
            .padding(.horizontal, 20)

            VStack(spacing: 1) {
                ForEach(alphabet, id: \.self) { L in
                    let has = availableLetters.contains(L)
                    Text(L)
                        .font(.system(size: 9.5, weight: .semibold))
                        .foregroundStyle(has ? Color.fcIndigo : Color.fcInk3)
                        .opacity(has ? 1 : 0.3)
                }
            }
            .padding(.horizontal, 6)
            .padding(.top, 4)
        }
    }

    private func groupCard(group: (letter: String, people: [Person])) -> some View {
        VStack(alignment: .leading, spacing: 0) {
            Text(group.letter)
                .font(.system(size: 11, weight: .semibold))
                .tracking(1.2)
                .foregroundStyle(Color.fcInk3)
                .padding(.horizontal, 4)
                .padding(.bottom, 8)

            VStack(spacing: 0) {
                ForEach(Array(group.people.enumerated()), id: \.element.id) { index, p in
                    NavigationLink(value: p) {
                        personRow(p)
                    }
                    .buttonStyle(.plain)
                    if index < group.people.count - 1 {
                        Rectangle()
                            .fill(Color.fcLine2)
                            .frame(height: 1)
                    }
                }
            }
            .background(Color.fcCard)
            .clipShape(RoundedRectangle(cornerRadius: 14))
            .overlay(
                RoundedRectangle(cornerRadius: 14)
                    .stroke(Color.fcLine, lineWidth: 1)
            )
        }
    }

    private func personRow(_ p: Person) -> some View {
        HStack(spacing: 12) {
            Avatar(name: p.name, initials: p.initials, hue: p.hue, size: 42, online: p.online)
            VStack(alignment: .leading, spacing: 2) {
                Text(p.name)
                    .font(.system(size: 15, weight: .semibold))
                    .foregroundStyle(Color.fcInk)
                Text(p.subLine)
                    .font(.system(size: 12))
                    .foregroundStyle(Color.fcInk3)
                    .lineLimit(1)
                    .truncationMode(.tail)
            }
            Spacer(minLength: 0)
            Text(p.tz)
                .font(.system(size: 11))
                .foregroundStyle(Color.fcInk3)
                .padding(.trailing, 4)
            Image(systemName: "chevron.right")
                .font(.system(size: 13, weight: .medium))
                .foregroundStyle(Color.fcInk3)
        }
        .padding(.horizontal, 14)
        .padding(.vertical, 11)
        .contentShape(Rectangle())
    }
}
