export type Season = "spring" | "summer" | "autumn" | "winter";

export interface SeasonTheme {
  id: Season;
  label: string;
  primaryOklch: string;
  particleColors: string[];
  drift: number;
}

export const SEASON_THEMES: Record<Season, SeasonTheme> = {
  spring: {
    id: "spring",
    label: "Spring",
    primaryOklch: "oklch(0.60 0.18 350)",
    particleColors: ["#f472b6", "#fbcfe8", "#10b981"],
    drift: 0.35,
  },
  summer: {
    id: "summer",
    label: "Summer",
    primaryOklch: "oklch(0.62 0.18 65)",
    particleColors: ["#f59e0b", "#fbbf24", "#38bdf8"],
    drift: 0.45,
  },
  autumn: {
    id: "autumn",
    label: "Autumn",
    primaryOklch: "oklch(0.56 0.19 38)",
    particleColors: ["#ea580c", "#d97706", "#b91c1c"],
    drift: -0.5,
  },
  winter: {
    id: "winter",
    label: "Winter",
    primaryOklch: "oklch(0.55 0.16 245)",
    particleColors: ["#38bdf8", "#93c5fd", "#cbd5e1"],
    drift: -0.65,
  },
};

export const SEASON_ORDER: Season[] = ["spring", "summer", "autumn", "winter"];

export function getCurrentSeason(date = new Date()): Season {
  const month = date.getMonth(); // 0 = Jan ... 10 = Nov, 11 = Dec
  if (month >= 2 && month <= 4) return "spring";
  if (month >= 5 && month <= 7) return "summer";
  if (month >= 8 && month <= 10) return "autumn";
  return "winter";
}