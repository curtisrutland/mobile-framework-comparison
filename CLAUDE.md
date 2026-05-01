# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository purpose

This repo holds three independent implementations of the same employee-directory app — **FakeCo Directory** — built side-by-side to compare cross-platform mobile frameworks against native iOS. There is no top-level build, package manager, or shared code; each subproject is fully self-contained and is meant to be opened and built on its own terms.

The three subprojects are:

| Path | Stack | Run |
|---|---|---|
| `fake-co-reactnative/` | Expo SDK 54, Expo Router 6, React 19, RN 0.81, TypeScript | `cd fake-co-reactnative && npm install && npm run ios` (or `android` / `web` / `start`) |
| `fake-co-maui/` | .NET 10 MAUI, XAML + C#, targets iOS / Mac Catalyst / Android | `cd fake-co-maui/FakeCoDirectory && ./run-ios-sim.sh` |
| `fake-co-native/` | SwiftUI, iOS 17+, Xcode 26 | open `fake-co-native/FakeCoNative.xcodeproj` in Xcode and Run |

Lint for the RN project: `cd fake-co-reactnative && npm run lint` (Expo's ESLint flat config). The MAUI and SwiftUI projects have no lint step configured.

## What is mirrored across all three implementations

Because the goal is a side-by-side comparison, three pieces of state are duplicated in each subproject and **must be kept in sync** when changing any of them:

1. **Design tokens (FakeCo palette).** The same indigo `#5e4dcd` / neutral-gray / off-white palette appears in:
   - `fake-co-reactnative/constants/fakeco.ts` (the `FC` object)
   - `fake-co-maui/FakeCoDirectory/Resources/Styles/Colors.xaml` (`FcIndigo`, `FcCard`, etc., consumed via `{StaticResource ...}`)
   - `fake-co-native/FakeCoNative/Theme.swift` (the `Color.fc*` extensions)

2. **The 12-person dataset.** Identical IDs, names, roles, teams, locations, timezones, hues, initials, online flags, pronouns, start years, and skill chips live in:
   - `fake-co-reactnative/data/people.ts` (`FAKECO_PEOPLE`, `FAKECO_TEAMS`, `TEAM_HUES`, `FAKECO_ME`)
   - `fake-co-maui/FakeCoDirectory/Services/PeopleData.cs` (`PeopleData.All`, `Teams`, `TeamHues`, `Me`)
   - `fake-co-native/FakeCoNative/PeopleData.swift` (`FakeCoData.people`, `teams`, `teamHues`, `me`)

3. **Screen structure.** Four screens — Directory (list + alphabetical section index + team chips + search), Profile (gradient hero, 24-hour timezone bar chart, skill chips, teammates), Org (org chart by team), You (current-user view). Logic for the timezone-offset chart on Profile is reimplemented per platform but uses the same `TZ_OFFSETS` table and the same "me-hour = 14, EST" reference point — see `fake-co-reactnative/app/person/[id].tsx`, `fake-co-maui/FakeCoDirectory/Pages/ProfilePage.xaml.cs` (`ProfileViewModel`), and the SwiftUI `ProfileView`.

The original Claude Design handoff used `oklch` gradients for avatar backgrounds. None of the three frameworks render `oklch` ergonomically, so all three approximate it the same way: a **single mid-saturation HSL/HSB color driven by the person's `hue`** (no gradient dependency). When touching avatars, preserve this approximation.

## Navigation: per-framework idiom

Each app uses its framework's idiomatic navigation, and the patterns are deliberately different:

- **React Native (Expo Router, file-based).** Root stack in `app/_layout.tsx`; tabs as a route group in `app/(tabs)/_layout.tsx` (`index` = People, `org`, `you`); profile detail at `app/person/[id].tsx`. Typed routes are enabled (`experiments.typedRoutes` in `app.json`), so `router.push("/person/3")` is type-checked. Path alias `@/*` resolves from the project root via `tsconfig.json`.
- **MAUI (Shell + routing).** `AppShell.xaml` declares the `<TabBar>` (People / Org / You). The profile page is **not** a tab — it is registered as a separate route in `AppShell.xaml.cs` via `Routing.RegisterRoute("profile", typeof(ProfilePage))` and pushed with `Shell.Current.GoToAsync("profile?id=...")`. `ProfilePage` reads the id via `[QueryProperty(nameof(PersonId), "id")]`.
- **SwiftUI.** `FakeCoNativeApp.swift` defines a `TabView` with a `NavigationStack` for each tab that needs drill-down (Directory, Org). Drill-down uses typed `.navigationDestination(for: Person.self)` — pushing happens via `NavigationLink(value: person)`. The "You" tab has no navigation stack.

## MAUI build gotchas

MAUI's incremental XAML compilation can leave the deployed `.app` stale after editing a `.xaml` file. The `fake-co-maui/FakeCoDirectory/run-ios-sim.sh` script intentionally `rm -rf`'s `obj/Debug/$TFM` and `bin/Debug/$TFM` before every build — do not "optimize" that away. The script also pins a specific simulator UDID (`SIM_UDID=CE11E7B2-...`) and bundle id (`com.companyname.fakecodirectory`); update both if the local sim is different.

The csproj sets `<ValidateXcodeVersion>false</ValidateXcodeVersion>` because MacCatalyst SDK 26.2 pins Xcode 26.3 but Xcode 26.4 is what's installed locally. Keep that line unless the SDK pin changes.

XAML source generation is on (`<MauiXamlInflator>SourceGen</MauiXamlInflator>`). If a XAML page misbehaves at runtime in a way that looks like compile-time codegen drift, fall back per-file with `<MauiXaml Update="MyPage.xaml" Inflator="Runtime" />` rather than disabling source-gen globally.

## React Native specifics

- New Architecture is enabled (`newArchEnabled: true` in `app.json`) and the React Compiler experiment is on (`experiments.reactCompiler: true`). Don't manually memoize what the compiler will already memoize.
- `expo-router` is the entry point (`"main": "expo-router/entry"` in `package.json`); there is no `App.tsx` / `index.js`. The root layout lives at `app/_layout.tsx`.
- The native iOS/Android folders are intentionally **not** committed (`/ios` and `/android` are gitignored). Run via Expo's prebuild or use the managed dev client.
