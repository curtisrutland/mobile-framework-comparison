# fake-co-native

Native iOS (SwiftUI) implementation of **FakeCo Directory** — one of three side-by-side ports of the same employee-directory app. See the [repo root README](../README.md) for the comparison context.

## Stack

- SwiftUI
- Swift 5.10
- iOS 17.0 deployment target
- Xcode 26
- Bundle id: `com.fakeco.native`

## Run

Open the project in Xcode and hit Run:

```bash
open FakeCoNative.xcodeproj
```

…or build from the command line:

```bash
xcodebuild -project FakeCoNative.xcodeproj \
           -scheme FakeCoNative \
           -destination 'platform=iOS Simulator,name=iPhone 16'
```

There is no lint step configured.

## Project layout

```
FakeCoNative.xcodeproj
FakeCoNative/
  FakeCoNativeApp.swift     @main entry, RootTabView (TabView + per-tab NavigationStack)
  DirectoryView.swift       People tab — list + section index + team chips + search
  OrgView.swift             Org tab — org chart by team
  ProfileView.swift         Profile detail — gradient hero, 24h timezone bar, skill chips, teammates
  YouView.swift             You tab — current-user view
  Avatar.swift              avatar component
  PeopleData.swift          12-person dataset (FakeCoData.people, teams, teamHues, me) — mirrored
  Theme.swift               FakeCo palette (Color.fcIndigo, …) — mirrored
  Assets.xcassets           image and color assets
build/                      local build output (gitignored)
```

## Navigation

`FakeCoNativeApp.swift` defines a `TabView` with three tabs. The People and Org tabs each wrap their content in a `NavigationStack`; the You tab does not (no drill-down).

Drill-down to Profile is typed via `.navigationDestination(for: Person.self)` and triggered with `NavigationLink(value: person)` from the row views — no path strings, the destination is resolved by the value's type.

## What is shared with the other implementations

| Concern | This project | RN counterpart | MAUI counterpart |
|---|---|---|---|
| Palette | `Theme.swift` (`Color.fc*` extensions) | `constants/fakeco.ts` | `Resources/Styles/Colors.xaml` |
| Dataset | `PeopleData.swift` (`FakeCoData.people`, `teams`, `teamHues`, `me`) | `data/people.ts` | `Services/PeopleData.cs` |
| Profile timezone-bar logic | `ProfileView.swift` | `app/person/[id].tsx` | `Pages/ProfilePage.xaml.cs` |

The Profile timezone chart uses a shared `TZ_OFFSETS` table and a fixed reference point: **me-hour = 14, EST**. Reimplement the chart per platform but keep that reference identical.

## Avatar gradients

The original Claude Design handoff used `oklch` gradients for avatar backgrounds. SwiftUI doesn't render `oklch` ergonomically, so `Avatar.swift` approximates it with a single mid-saturation HSB color driven by the person's `hue` field. Preserve this approximation when touching avatars.
