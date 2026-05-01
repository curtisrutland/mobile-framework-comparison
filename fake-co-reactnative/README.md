# fake-co-reactnative

React Native / Expo implementation of **FakeCo Directory** — one of three side-by-side ports of the same employee-directory app. See the [repo root README](../README.md) for the comparison context.

## Stack

- Expo SDK 54 (`expo ~54.0.33`)
- Expo Router 6 — file-based routing
- React 19, React Native 0.81
- TypeScript 5.9
- New Architecture (`newArchEnabled: true`) and React Compiler (`experiments.reactCompiler: true`) both **on** — don't hand-memoize what the compiler already covers
- ESLint via `eslint-config-expo` (flat config)

## Run

```bash
npm install
npm run ios       # iOS simulator
npm run android   # Android emulator
npm run web       # web (react-native-web)
npm run start     # generic dev server
npm run lint
```

The native `ios/` and `android/` folders are intentionally **gitignored**. Run via Expo (`expo start`) and the dev client / Expo Go, or use `expo prebuild` if you need to manage them locally.

## Project layout

```
app/                     Expo Router routes (file = route)
  _layout.tsx            root Stack
  (tabs)/_layout.tsx     bottom tabs
  (tabs)/index.tsx       Directory (People)
  (tabs)/org.tsx         Org chart
  (tabs)/you.tsx         You
  person/[id].tsx        Profile detail
components/fakeco/       app-specific (Avatar, SectionTitle)
components/ui/           generic primitives
constants/fakeco.ts      FakeCo palette (FC.*) — mirrored across all three apps
constants/theme.ts       light/dark theme bridge for components
data/people.ts           12-person dataset, teams, hues, "me" — mirrored
hooks/                   useColorScheme, useThemeColor
```

## Navigation

File-based via Expo Router. Typed routes are enabled (`experiments.typedRoutes` in `app.json`), so `router.push("/person/3")` is type-checked.

- Root **Stack** is in `app/_layout.tsx`.
- Tabs are a route group at `app/(tabs)/_layout.tsx` — `index` (People), `org`, `you`.
- Profile detail is **not** a tab; it lives at `app/person/[id].tsx` and is pushed from the Directory and Org screens.

The path alias `@/*` resolves from the project root (see `tsconfig.json`).

## What is shared with the other implementations

These three pieces of state are duplicated across all three apps and **must be kept in sync**:

| Concern | This project | MAUI counterpart | SwiftUI counterpart |
|---|---|---|---|
| Palette | `constants/fakeco.ts` (`FC.*`) | `Resources/Styles/Colors.xaml` | `Theme.swift` (`Color.fc*`) |
| Dataset | `data/people.ts` | `Services/PeopleData.cs` | `PeopleData.swift` |
| Profile timezone-bar logic | `app/person/[id].tsx` | `Pages/ProfilePage.xaml.cs` | `ProfileView.swift` |

The Profile timezone chart uses a shared `TZ_OFFSETS` table and a fixed reference point: **me-hour = 14, EST**. Reimplement the chart per platform but keep that reference identical.

## Avatar gradients

The original Claude Design handoff used `oklch` gradients for avatar backgrounds. RN doesn't render `oklch` ergonomically, so this app (like the other two) approximates it with a single mid-saturation HSL color driven by the person's `hue` field. When touching avatars, preserve this approximation rather than reintroducing gradient libraries.
