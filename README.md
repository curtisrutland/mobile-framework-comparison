# FakeCo Examples

Three implementations of the same employee-directory app — **FakeCo Directory** — built side-by-side to compare cross-platform mobile frameworks against native iOS.

The design comes from a Claude Design handoff bundle: a generic corporate directory with four screens (Directory, Profile, Org, You), indigo-purple accent, modern fintech aesthetic, and rich content (search, alphabetized list with section index, gradient hero, 24-hour timezone chart, skill chips).

## Subprojects

### [`fake-co-reactnative/`](fake-co-reactnative/) — React Native + Expo

- **Stack:** Expo SDK 54, Expo Router 6, React 19, React Native 0.81, TypeScript
- **Navigation:** File-based routing under `app/` — `(tabs)/` group for the three primary tabs, `person/[id]` for the detail screen
- **Run:** `npm install`, then `npm run ios` / `npm run android` / `npm run web`

### [`fake-co-maui/`](fake-co-maui/) — .NET MAUI

- **Stack:** .NET 10 MAUI, XAML + C# code-behind
- **Navigation:** `AppShell` with a `<TabBar>`, profile registered as a separate `Routing.RegisterRoute`
- **Targets:** iOS, Mac Catalyst, Android (with Android SDK installed)
- **Run:** `cd fake-co-maui/FakeCoDirectory && ./run-ios-sim.sh`

### [`fake-co-native/`](fake-co-native/) — Native iOS (SwiftUI)

- **Stack:** SwiftUI, iOS 17+ deployment target, Xcode 26
- **Navigation:** `TabView` with three `NavigationStack`s, typed `.navigationDestination(for: Person.self)` for drill-down
- **Run:** open `fake-co-native/FakeCoNative.xcodeproj` in Xcode and hit Run

## Shared design vocabulary

All three implementations use the same FakeCo palette (indigo `#5e4dcd`, neutral grays, off-white background), the same 12-person dataset, and the same screen structure. Differences come down to platform idioms — SF Symbols vs. Ionicons vs. bundled SVGs, native gradients vs. faked overlays, framework-native list patterns, etc.
