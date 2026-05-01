import SwiftUI

struct YouView: View {
    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 0) {
                header
                identityCard
                quickActions
                settings
            }
            .padding(.top, 16)
            .padding(.bottom, 24)
        }
        .background(Color.fcBg)
    }

    private var header: some View {
        HStack(alignment: .center) {
            VStack(alignment: .leading, spacing: 2) {
                Text("PROFILE")
                    .font(.system(size: 12, weight: .medium))
                    .tracking(0.4)
                    .foregroundStyle(Color.fcInk3)
                Text("You")
                    .font(.system(size: 28, weight: .bold))
                    .tracking(-0.5)
                    .foregroundStyle(Color.fcInk)
            }
            Spacer()
            Button {} label: {
                Image(systemName: "bell")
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
        .padding(.bottom, 8)
    }

    private var identityCard: some View {
        HStack(spacing: 14) {
            Avatar(initials: FakeCoData.me.initials, hue: FakeCoData.me.hue, size: 64, online: true)
            VStack(alignment: .leading, spacing: 2) {
                Text(FakeCoData.me.name)
                    .font(.system(size: 17, weight: .bold))
                    .tracking(-0.3)
                    .foregroundStyle(Color.fcInk)
                Text(FakeCoData.me.role)
                    .font(.system(size: 13))
                    .foregroundStyle(Color.fcInk2)
                Text("\(FakeCoData.me.team) · \(FakeCoData.me.loc)")
                    .font(.system(size: 12))
                    .foregroundStyle(Color.fcInk3)
            }
            Spacer()
            Image(systemName: "chevron.right")
                .font(.system(size: 13, weight: .medium))
                .foregroundStyle(Color.fcInk3)
        }
        .padding(18)
        .background(Color.fcCard)
        .clipShape(RoundedRectangle(cornerRadius: 16))
        .overlay(RoundedRectangle(cornerRadius: 16).stroke(Color.fcLine, lineWidth: 1))
        .padding(.horizontal, 20)
        .padding(.top, 8)
        .padding(.bottom, 14)
    }

    private var quickActions: some View {
        VStack(alignment: .leading, spacing: 0) {
            SectionTitle(text: "Quick actions").padding(.horizontal, 24)
            LazyVGrid(columns: [GridItem(.flexible(), spacing: 10), GridItem(.flexible(), spacing: 10)], spacing: 10) {
                quickTile(icon: "qrcode", title: "My badge", sub: "Show QR", indigo: true)
                quickTile(icon: "calendar", title: "Time off", sub: "14 days left")
                quickTile(icon: "doc.text", title: "Expenses", sub: "2 pending")
                quickTile(icon: "star", title: "Kudos", sub: "Send recognition")
            }
            .padding(.horizontal, 20)
        }
        .padding(.bottom, 6)
    }

    private func quickTile(icon: String, title: String, sub: String, indigo: Bool = false) -> some View {
        VStack(alignment: .leading, spacing: 0) {
            Image(systemName: icon)
                .font(.system(size: 15))
                .foregroundStyle(indigo ? Color.white : Color.fcInk2)
                .frame(width: 32, height: 32)
                .background(indigo ? Color.white.opacity(0.18) : Color.fcBg)
                .clipShape(RoundedRectangle(cornerRadius: 8))
                .padding(.bottom, 10)
            Text(title)
                .font(.system(size: 14, weight: .semibold))
                .foregroundStyle(indigo ? Color.white : Color.fcInk)
            Text(sub)
                .font(.system(size: 11.5))
                .foregroundStyle(indigo ? Color.white.opacity(0.85) : Color.fcInk3)
                .padding(.top, 2)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(14)
        .background(indigo ? Color.fcIndigo : Color.fcCard)
        .clipShape(RoundedRectangle(cornerRadius: 14))
        .overlay(
            RoundedRectangle(cornerRadius: 14)
                .stroke(indigo ? Color.fcIndigo : Color.fcLine, lineWidth: 1)
        )
    }

    private var settings: some View {
        VStack(alignment: .leading, spacing: 0) {
            SectionTitle(text: "Account").padding(.horizontal, 24).padding(.top, 14)
            VStack(spacing: 0) {
                settingRow(icon: "bell", label: "Notifications", value: "On")
                Rectangle().fill(Color.fcLine2).frame(height: 1)
                settingRow(icon: "globe", label: "Language", value: "English (US)")
                Rectangle().fill(Color.fcLine2).frame(height: 1)
                settingRow(icon: "briefcase", label: "Working hours", value: "9:00 – 17:30")
                Rectangle().fill(Color.fcLine2).frame(height: 1)
                settingRow(icon: "person.2", label: "Reporting to", value: "B. Halvorsen")
            }
            .background(Color.fcCard)
            .clipShape(RoundedRectangle(cornerRadius: 14))
            .overlay(RoundedRectangle(cornerRadius: 14).stroke(Color.fcLine, lineWidth: 1))
            .padding(.horizontal, 20)
        }
    }

    private func settingRow(icon: String, label: String, value: String) -> some View {
        HStack(spacing: 12) {
            Image(systemName: icon)
                .font(.system(size: 15))
                .foregroundStyle(Color.fcInk2)
                .frame(width: 17)
            Text(label)
                .font(.system(size: 14, weight: .medium))
                .foregroundStyle(Color.fcInk)
            Spacer()
            Text(value)
                .font(.system(size: 13))
                .foregroundStyle(Color.fcInk3)
            Image(systemName: "chevron.right")
                .font(.system(size: 11, weight: .medium))
                .foregroundStyle(Color.fcInk3)
        }
        .padding(.horizontal, 14)
        .padding(.vertical, 12)
    }
}
