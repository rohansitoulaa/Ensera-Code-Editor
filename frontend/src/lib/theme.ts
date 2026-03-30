import {
  adaptFeatureColor,
  getFeatureColorTokens,
  type PluginThemeMode,
} from "@ensera/plugin-frontend";

export function getEditorThemePalette(mode: PluginThemeMode) {
  const isDark = mode === "dark";
  const accent = getFeatureColorTokens("#007ACC", mode);

  return {
    mode,
    isDark,
    appBg: isDark ? "#0F1117" : "#F8FAFC",
    shellBg: isDark ? "#111827" : "#FFFFFF",
    panelBg: isDark ? "#1F2937" : "#E5E7EB",
    panelAltBg: isDark ? "#111827" : "#F1F5F9",
    panelHoverBg: isDark ? "#374151" : "#E2E8F0",
    border: isDark ? "#1F2937" : "#CBD5E1",
    borderStrong: isDark ? "#334155" : "#94A3B8",
    textPrimary: isDark ? "#E5E7EB" : "#0F172A",
    textSecondary: isDark ? "#94A3B8" : "#475569",
    textMuted: isDark ? "#64748B" : "#94A3B8",
    accentSolid: accent.solid,
    accentSurface: accent.surface,
    accentBorder: accent.border,
    accentText: accent.contrastText,
  };
}

export function adaptFileAccent(hex: string, mode: PluginThemeMode) {
  return adaptFeatureColor(hex, {
    mode,
    role: "solid",
  });
}
