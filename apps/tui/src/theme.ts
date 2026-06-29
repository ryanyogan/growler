/**
 * Central color palette. Intentionally background-free: every surface inherits
 * the terminal's own background so the app blends with the user's theme.
 */
export const theme = {
  accent: "#7aa2f7",
  text: "#c8ccd4",
  muted: "#5c6370",
  border: "#2a2f3a",
  borderFocus: "#7aa2f7",

  // semantic / metric colors
  hot: "#e0876c",
  cold: "#61afef",
  rain: "#61afef",
  snow: "#a9c8ff",
  warn: "#e5c07b",
  ok: "#98c379",
  error: "#e06c75",
} as const;
