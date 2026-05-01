import SwiftUI

// FakeCo design tokens. Source: Claude Design "FakeCo Directory" - oklch
// values translated to hex/HSB for SwiftUI.
extension Color {
    static let fcIndigo      = Color(hex: 0x5E4DCD)
    static let fcIndigoDark  = Color(hex: 0x3D2DA3)
    static let fcIndigoSoft  = Color(hex: 0xE8E5F5)
    static let fcInk         = Color(hex: 0x1F1D24)
    static let fcInk2        = Color(hex: 0x5D5B65)
    static let fcInk3        = Color(hex: 0x8C8A93)
    static let fcLine        = Color(hex: 0xE6E5EA)
    static let fcLine2       = Color(hex: 0xF1F1F3)
    static let fcBg          = Color(hex: 0xFAFAFB)
    static let fcCard        = Color.white
    static let fcOk          = Color(hex: 0x4EA072)
    static let fcOkSoft      = Color(hex: 0xDCEFE0)
    static let fcOffline     = Color(hex: 0xBCBAC0)

    init(hex: UInt32) {
        self.init(
            .sRGB,
            red: Double((hex >> 16) & 0xFF) / 255,
            green: Double((hex >> 8) & 0xFF) / 255,
            blue: Double(hex & 0xFF) / 255,
            opacity: 1
        )
    }

    // Per-person avatar fill driven by hue. The original design used an oklch
    // gradient; a single mid-saturation HSB color is close enough.
    static func avatar(hue: Int) -> Color {
        Color(hue: Double(hue) / 360.0, saturation: 0.5, brightness: 0.78)
    }
}
