import SwiftUI

struct ProfileView: View {
    let person: Person
    @Environment(\.dismiss) private var dismiss

    private static let tzOffsets: [String: Double] = [
        "WAT": 1, "CET": 1, "KST": 9, "GST": 4, "BRT": -3,
        "JST": 9, "WET": 0, "EST": -5, "IST": 5.5, "PST": -8,
    ]

    private var localHour: Double {
        let me = 14.0
        let offset = (Self.tzOffsets[person.tz] ?? 0) - Self.tzOffsets["EST"]!
        return ((me + offset).truncatingRemainder(dividingBy: 24) + 24)
            .truncatingRemainder(dividingBy: 24)
    }

    private var working: Bool { localHour >= 9 && localHour < 17.5 }

    private var localTimeText: String {
        let h = Int(localHour)
        let m = localHour.truncatingRemainder(dividingBy: 1) != 0 ? "30" : "00"
        return String(format: "%02d:%@", h, m)
    }

    private var tzLine: String {
        let offset = (Self.tzOffsets[person.tz] ?? 0) - Self.tzOffsets["EST"]!
        if offset == 0 { return "\(person.tz) · same as you" }
        let sign = offset > 0 ? "+" : ""
        let formatted = offset.truncatingRemainder(dividingBy: 1) == 0
            ? "\(Int(offset))"
            : String(format: "%g", offset)
        return "\(person.tz) · \(sign)\(formatted)h vs you"
    }

    private var teammates: [Person] {
        FakeCoData.people
            .filter { $0.team == person.team && $0.id != person.id }
            .prefix(6)
            .map { $0 }
    }

    var body: some View {
        ScrollView {
            VStack(spacing: 0) {
                header
                identity
                actionRow
                infoCard
                localTimeBlock
                skillsBlock
                teammatesBlock
            }
            .padding(.bottom, 28)
        }
        .background(Color.fcBg)
        .toolbar(.hidden, for: .navigationBar)
        .toolbar(.hidden, for: .tabBar)
    }

    private var header: some View {
        HStack {
            Button { dismiss() } label: {
                Image(systemName: "chevron.left")
                    .font(.system(size: 17, weight: .medium))
                    .foregroundStyle(Color.fcInk)
                    .frame(width: 36, height: 36)
                    .background(Color.fcCard)
                    .overlay(Circle().stroke(Color.fcLine, lineWidth: 1))
                    .clipShape(Circle())
            }
            .buttonStyle(.plain)
            Spacer()
            Text("Profile")
                .font(.system(size: 13, weight: .semibold))
                .foregroundStyle(Color.fcInk2)
            Spacer()
            Button {} label: {
                Image(systemName: "ellipsis")
                    .font(.system(size: 17))
                    .foregroundStyle(Color.fcInk)
                    .frame(width: 36, height: 36)
                    .background(Color.fcCard)
                    .overlay(Circle().stroke(Color.fcLine, lineWidth: 1))
                    .clipShape(Circle())
            }
            .buttonStyle(.plain)
        }
        .padding(.horizontal, 16)
        .padding(.top, 12)
        .padding(.bottom, 8)
    }

    private var identity: some View {
        VStack(spacing: 0) {
            Avatar(name: person.name, initials: person.initials, hue: person.hue, size: 88, online: person.online)
                .padding(.bottom, 12)
            Text(person.name)
                .font(.system(size: 22, weight: .bold))
                .foregroundStyle(Color.fcInk)
                .tracking(-0.4)
            Text(person.pronouns)
                .font(.system(size: 13))
                .foregroundStyle(Color.fcInk3)
                .padding(.top, 2)
            Text(person.role)
                .font(.system(size: 15))
                .foregroundStyle(Color.fcInk2)
                .padding(.top, 6)
            HStack(spacing: 6) {
                Image(systemName: "person.2")
                    .font(.system(size: 11, weight: .semibold))
                Text(person.team)
                    .font(.system(size: 12, weight: .semibold))
            }
            .foregroundStyle(Color.fcIndigo)
            .padding(.horizontal, 10)
            .padding(.vertical, 5)
            .background(Color.fcIndigoSoft)
            .clipShape(Capsule())
            .padding(.top, 10)
        }
        .padding(.horizontal, 24)
        .padding(.bottom, 18)
    }

    private var actionRow: some View {
        HStack(spacing: 8) {
            actionButton(icon: "bubble.left", label: "Message", primary: true)
            actionButton(icon: "calendar", label: "Meet", primary: false)
            actionButton(icon: "envelope", label: "Email", primary: false)
            actionButton(icon: "phone", label: "Call", primary: false)
        }
        .padding(.horizontal, 20)
        .padding(.bottom, 18)
    }

    private func actionButton(icon: String, label: String, primary: Bool) -> some View {
        Button {} label: {
            VStack(spacing: 4) {
                Image(systemName: icon)
                    .font(.system(size: 16))
                Text(label)
                    .font(.system(size: 11.5, weight: .semibold))
            }
            .frame(maxWidth: .infinity)
            .padding(.vertical, 11)
            .foregroundStyle(primary ? Color.white : Color.fcInk)
            .background(primary ? Color.fcIndigo : Color.fcCard)
            .clipShape(RoundedRectangle(cornerRadius: 12))
            .overlay(
                RoundedRectangle(cornerRadius: 12)
                    .stroke(primary ? Color.fcIndigo : Color.fcLine, lineWidth: 1)
            )
        }
        .buttonStyle(.plain)
    }

    private var infoCard: some View {
        VStack(spacing: 0) {
            infoRow(icon: "mappin.and.ellipse", label: "Location", value: "\(person.loc) · \(person.tz)")
            Rectangle().fill(Color.fcLine2).frame(height: 1)
            infoRow(icon: "briefcase", label: "Joined", value: person.start)
            Rectangle().fill(Color.fcLine2).frame(height: 1)
            infoRow(icon: "globe", label: "Working hours", value: "9:00 – 17:30")
        }
        .background(Color.fcCard)
        .clipShape(RoundedRectangle(cornerRadius: 14))
        .overlay(RoundedRectangle(cornerRadius: 14).stroke(Color.fcLine, lineWidth: 1))
        .padding(.horizontal, 20)
    }

    private func infoRow(icon: String, label: String, value: String) -> some View {
        HStack(spacing: 12) {
            Image(systemName: icon)
                .font(.system(size: 14))
                .foregroundStyle(Color.fcInk2)
                .frame(width: 30, height: 30)
                .background(Color.fcBg)
                .clipShape(RoundedRectangle(cornerRadius: 8))
            VStack(alignment: .leading, spacing: 1) {
                Text(label)
                    .font(.system(size: 11, weight: .medium))
                    .foregroundStyle(Color.fcInk3)
                Text(value)
                    .font(.system(size: 14))
                    .foregroundStyle(Color.fcInk)
            }
            Spacer()
        }
        .padding(.horizontal, 14)
        .padding(.vertical, 11)
    }

    private var localTimeBlock: some View {
        VStack(spacing: 0) {
            SectionTitle(text: "Local time").padding(.horizontal, 24).padding(.top, 18)
            VStack(alignment: .leading, spacing: 12) {
                HStack(alignment: .top) {
                    VStack(alignment: .leading, spacing: 1) {
                        Text(localTimeText)
                            .font(.system(size: 22, weight: .bold))
                            .tracking(-0.4)
                            .foregroundStyle(Color.fcInk)
                        Text(tzLine)
                            .font(.system(size: 12))
                            .foregroundStyle(Color.fcInk3)
                    }
                    Spacer()
                    Text(working ? "● Working hours" : "○ After hours")
                        .font(.system(size: 11, weight: .semibold))
                        .foregroundStyle(working ? Color.fcOk : Color.fcInk3)
                        .padding(.horizontal, 9)
                        .padding(.vertical, 4)
                        .background(working ? Color.fcOkSoft : Color.fcBg)
                        .clipShape(Capsule())
                }
                HStack(alignment: .bottom, spacing: 1.5) {
                    ForEach(0..<24, id: \.self) { h in
                        let isWork = h >= 9 && h < 18
                        let isNow = h == Int(localHour)
                        RoundedRectangle(cornerRadius: 2)
                            .fill(
                                isNow ? Color.fcIndigo
                                : isWork ? Color.avatar(hue: person.hue).opacity(0.6)
                                : Color.fcLine
                            )
                            .frame(height: isWork ? 28 : 14)
                            .frame(maxWidth: .infinity)
                    }
                }
                .frame(height: 32)
                HStack {
                    Text("00").font(.system(size: 9.5))
                    Spacer()
                    Text("06").font(.system(size: 9.5))
                    Spacer()
                    Text("12").font(.system(size: 9.5))
                    Spacer()
                    Text("18").font(.system(size: 9.5))
                    Spacer()
                    Text("24").font(.system(size: 9.5))
                }
                .foregroundStyle(Color.fcInk3)
            }
            .padding(.horizontal, 14)
            .padding(.vertical, 14)
            .background(Color.fcCard)
            .clipShape(RoundedRectangle(cornerRadius: 14))
            .overlay(RoundedRectangle(cornerRadius: 14).stroke(Color.fcLine, lineWidth: 1))
            .padding(.horizontal, 20)
        }
    }

    private var skillsBlock: some View {
        VStack(spacing: 0) {
            SectionTitle(text: "Skills & focus").padding(.horizontal, 24).padding(.top, 18)
            FlowLayout(spacing: 6) {
                ForEach(person.skills, id: \.self) { s in
                    Text(s)
                        .font(.system(size: 12.5, weight: .medium))
                        .foregroundStyle(Color.fcInk2)
                        .padding(.horizontal, 11)
                        .padding(.vertical, 6)
                        .background(Color.fcCard)
                        .clipShape(Capsule())
                        .overlay(Capsule().stroke(Color.fcLine, lineWidth: 1))
                }
            }
            .padding(.horizontal, 20)
        }
    }

    private var teammatesBlock: some View {
        VStack(spacing: 0) {
            SectionTitle(text: "In the same team").padding(.horizontal, 24).padding(.top, 18)
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 10) {
                    ForEach(teammates) { x in
                        NavigationLink(value: x) {
                            VStack(spacing: 2) {
                                Avatar(name: x.name, initials: x.initials, hue: x.hue, size: 40)
                                    .padding(.bottom, 6)
                                Text(x.firstName)
                                    .font(.system(size: 11.5, weight: .semibold))
                                    .foregroundStyle(Color.fcInk)
                                    .lineLimit(1)
                                Text(x.role)
                                    .font(.system(size: 10))
                                    .foregroundStyle(Color.fcInk3)
                                    .lineLimit(1)
                            }
                            .frame(width: 96)
                            .padding(10)
                            .background(Color.fcCard)
                            .clipShape(RoundedRectangle(cornerRadius: 12))
                            .overlay(
                                RoundedRectangle(cornerRadius: 12).stroke(Color.fcLine, lineWidth: 1)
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

// Wrap-flow container — used for the skill chips. iOS 16+ has Layout protocol
// support; this is the smallest viable wrapping FlowLayout implementation.
struct FlowLayout: Layout {
    var spacing: CGFloat = 6

    func sizeThatFits(proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) -> CGSize {
        let width = proposal.width ?? .infinity
        let rows = layoutRows(subviews: subviews, width: width)
        let h = rows.last.map { $0.maxY } ?? 0
        return CGSize(width: width.isFinite ? width : rows.map { $0.maxX }.max() ?? 0, height: h)
    }

    func placeSubviews(in bounds: CGRect, proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) {
        let rows = layoutRows(subviews: subviews, width: bounds.width)
        for row in rows {
            for placement in row.placements {
                placement.view.place(
                    at: CGPoint(x: bounds.minX + placement.x, y: bounds.minY + placement.y),
                    anchor: .topLeading,
                    proposal: ProposedViewSize(placement.size)
                )
            }
        }
    }

    private struct Placement {
        let view: LayoutSubview
        let x: CGFloat
        let y: CGFloat
        let size: CGSize
    }

    private struct Row {
        var placements: [Placement] = []
        var maxX: CGFloat = 0
        var maxY: CGFloat = 0
    }

    private func layoutRows(subviews: Subviews, width: CGFloat) -> [Row] {
        var rows: [Row] = [Row()]
        var x: CGFloat = 0
        var y: CGFloat = 0
        var rowHeight: CGFloat = 0

        for sv in subviews {
            let s = sv.sizeThatFits(.unspecified)
            if x + s.width > width && x > 0 {
                rows[rows.count - 1].maxX = x - spacing
                rows[rows.count - 1].maxY = y + rowHeight
                y += rowHeight + spacing
                x = 0
                rowHeight = 0
                rows.append(Row())
            }
            rows[rows.count - 1].placements.append(.init(view: sv, x: x, y: y, size: s))
            x += s.width + spacing
            rowHeight = max(rowHeight, s.height)
        }
        rows[rows.count - 1].maxX = max(0, x - spacing)
        rows[rows.count - 1].maxY = y + rowHeight
        return rows
    }
}
