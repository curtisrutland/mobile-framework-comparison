#!/bin/sh
set -e

SIM_UDID=CE11E7B2-78E3-4A92-801D-0AB3431D9C4D
TFM=net10.0-ios
RID=iossimulator-arm64
BUNDLE_ID=com.companyname.fakecodirectory
APP_PATH="bin/Debug/$TFM/$RID/FakeCoDirectory.app"

cd "$(dirname "$0")"

# MAUI's incremental XAML compilation sometimes misses .xaml edits, leaving the
# deployed .app stale. Wipe obj/bin so every run is a clean build.
rm -rf "obj/Debug/$TFM" "bin/Debug/$TFM"

# Boot the sim if it isn't already, and surface the Simulator window.
xcrun simctl boot "$SIM_UDID" 2>/dev/null || true
open -a Simulator

dotnet build FakeCoDirectory.csproj -f "$TFM" -p:RuntimeIdentifier="$RID"

# Install + launch detached. Without --console, simctl launch returns as soon
# as the app starts instead of streaming stdout until quit.
xcrun simctl terminate "$SIM_UDID" "$BUNDLE_ID" 2>/dev/null || true
xcrun simctl install "$SIM_UDID" "$APP_PATH"
xcrun simctl launch "$SIM_UDID" "$BUNDLE_ID"
