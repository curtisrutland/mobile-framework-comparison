// FakeCo design tokens. Source: Claude Design "FakeCo Directory" (oklch values
// translated to hex/hsl since React Native does not support oklch colors).

export const FC = {
  INDIGO: "#5e4dcd",
  INDIGO_DARK: "#3d2da3",
  INDIGO_SOFT: "#e8e5f5",
  INK: "#1f1d24",
  INK_2: "#5d5b65",
  INK_3: "#8c8a93",
  LINE: "#e6e5ea",
  LINE_2: "#f1f1f3",
  BG: "#fafafb",
  CARD: "#ffffff",
  OK: "#4ea072",
  OK_SOFT: "#dcefe0",
} as const;

// Hue-driven avatar background. The original design uses a 135deg gradient
// from oklch(0.72 0.13 hue) to oklch(0.52 0.16 hue); we approximate with a
// single mid-saturation HSL color to avoid pulling in a gradient dep.
export const avatarColor = (hue: number) => `hsl(${hue}, 50%, 55%)`;
