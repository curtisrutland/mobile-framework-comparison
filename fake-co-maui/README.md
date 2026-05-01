# fake-co-maui

.NET MAUI implementation of **FakeCo Directory** — one of three side-by-side ports of the same employee-directory app. See the [repo root README](../README.md) for the comparison context.

## Stack

- .NET 10 MAUI (`Microsoft.Maui.Controls`)
- XAML markup + C# code-behind
- TFMs: `net10.0-ios`, `net10.0-maccatalyst`, `net10.0-android` (and `net10.0-windows10.0.19041.0` on Windows hosts)
- iOS / Mac Catalyst min: 15.0; Android min: API 21
- XAML source generation enabled (`<MauiXamlInflator>SourceGen</MauiXamlInflator>`)
- Bundle id: `com.companyname.fakecodirectory`

## Run

The single supported entry point is the wrapper script — it does a clean build, boots the pinned simulator, and installs/launches the app:

```bash
cd FakeCoDirectory
./run-ios-sim.sh
```

For other targets, use the standard MAUI commands from `FakeCoDirectory/`:

```bash
dotnet build FakeCoDirectory.csproj -f net10.0-maccatalyst
dotnet build FakeCoDirectory.csproj -f net10.0-android
```

There is no lint step configured.

## Project layout

```
fake-co-maui.sln
FakeCoDirectory/
  FakeCoDirectory.csproj
  App.xaml / App.xaml.cs                 application root
  AppShell.xaml / AppShell.xaml.cs       Shell + TabBar + route registration
  MauiProgram.cs                         host builder
  Pages/                                 DirectoryPage, OrgPage, YouPage, ProfilePage (.xaml + .xaml.cs)
  Controls/Avatar.cs                     drawn avatar control
  Converters/Converters.cs               value converters used in XAML bindings
  Models/Person.cs                       data model
  Services/PeopleData.cs                 12-person dataset — mirrored across the three apps
  Resources/
    Styles/Colors.xaml                   FakeCo palette (FcIndigo, FcCard, FcBg, …) — mirrored
    Styles/Styles.xaml
    Fonts/  Images/  Splash/  AppIcon/  Raw/
  Platforms/                             per-platform entry points (iOS, MacCatalyst, Android, Windows, Tizen)
  run-ios-sim.sh                         clean-build + install + launch on a pinned sim
```

## Navigation

`AppShell.xaml` declares a `<TabBar>` with three tabs: People (`DirectoryPage`), Org (`OrgPage`), You (`YouPage`).

`ProfilePage` is **not** a tab. It is registered separately in `AppShell.xaml.cs`:

```csharp
Routing.RegisterRoute("profile", typeof(ProfilePage));
```

…and pushed via `Shell.Current.GoToAsync("profile?id=...")`. `ProfilePage` reads the id with `[QueryProperty(nameof(PersonId), "id")]`.

## Build gotchas

- **`run-ios-sim.sh` wipes `obj/Debug/$TFM` and `bin/Debug/$TFM` before every build.** MAUI's incremental XAML compilation can leave the deployed `.app` stale after editing a `.xaml` file. Don't "optimize" the `rm -rf` away.
- **The script pins a specific simulator UDID** (`SIM_UDID=CE11E7B2-78E3-4A92-801D-0AB3431D9C4D`) and the bundle id `com.companyname.fakecodirectory`. Update both if your local sim is different.
- **`<ValidateXcodeVersion>false</ValidateXcodeVersion>`** is intentional. MacCatalyst SDK 26.2 pins Xcode 26.3, but Xcode 26.4 is what's installed locally. Remove the line only if the SDK pin changes.
- **XAML source-gen drift.** If a XAML page misbehaves at runtime in a way that looks like compile-time codegen drift, fall back per-file rather than disabling source-gen globally:

  ```xml
  <MauiXaml Update="MyPage.xaml" Inflator="Runtime" />
  ```

## What is shared with the other implementations

| Concern | This project | RN counterpart | SwiftUI counterpart |
|---|---|---|---|
| Palette | `Resources/Styles/Colors.xaml` (`{StaticResource FcIndigo}`, …) | `constants/fakeco.ts` | `Theme.swift` |
| Dataset | `Services/PeopleData.cs` (`PeopleData.All`, `Teams`, `TeamHues`, `Me`) | `data/people.ts` | `PeopleData.swift` |
| Profile timezone-bar logic | `Pages/ProfilePage.xaml.cs` (`ProfileViewModel`) | `app/person/[id].tsx` | `ProfileView.swift` |

The Profile timezone chart uses a shared `TZ_OFFSETS` table and a fixed reference point: **me-hour = 14, EST**. Reimplement the chart per platform but keep that reference identical.

## Avatar gradients

The original Claude Design handoff used `oklch` gradients for avatar backgrounds. None of the three platforms render `oklch` ergonomically, so the `Avatar` control approximates it with a single mid-saturation HSL/HSB color driven by the person's `hue` field. Preserve this approximation when touching `Controls/Avatar.cs`.
