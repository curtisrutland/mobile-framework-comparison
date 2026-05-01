import SwiftUI

struct Avatar: View {
    var name: String? = nil
    var initials: String? = nil
    var hue: Int = 280
    var size: CGFloat = 40
    var online: Bool? = nil

    private var letters: String {
        if let initials, !initials.isEmpty { return initials }
        let parts = (name ?? "").split(separator: " ").prefix(2)
        return parts.compactMap { $0.first.map(String.init) }.joined()
    }

    var body: some View {
        ZStack(alignment: .bottomTrailing) {
            Circle()
                .fill(Color.avatar(hue: hue))
                .frame(width: size, height: size)
                .overlay(
                    Text(letters)
                        .font(.system(size: size * 0.38, weight: .semibold))
                        .foregroundStyle(.white)
                )

            if let online {
                let dot = size * 0.28
                Circle()
                    .fill(online ? Color.fcOk : Color.fcOffline)
                    .frame(width: dot, height: dot)
                    .overlay(Circle().stroke(.white, lineWidth: 2.5))
                    .offset(x: 1, y: 1)
            }
        }
        .frame(width: size, height: size)
    }
}

// Eyebrow / SECTION TITLE styling, used across screens.
struct SectionTitle: View {
    let text: String
    var body: some View {
        Text(text.uppercased())
            .font(.system(size: 11, weight: .semibold))
            .tracking(1.2)
            .foregroundStyle(Color.fcInk3)
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(.horizontal, 4)
            .padding(.bottom, 8)
    }
}
