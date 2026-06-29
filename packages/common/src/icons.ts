import type { WeatherCategory } from "./weather-codes";

/** ASCII art + accent color + a compact glyph for each weather category. */
export interface WeatherIcon {
  art: string[];
  color: string;
  glyph: string;
}

const ICONS: Record<WeatherCategory, WeatherIcon> = {
  clear: {
    color: "#ffd93b",
    glyph: "*",
    art: [
      "    \\   /    ",
      "     .-.     ",
      "  --(   )--  ",
      "     `-'     ",
      "    /   \\    ",
    ],
  },
  "partly-cloudy": {
    color: "#f6c453",
    glyph: "%",
    art: [
      "   \\  /      ",
      " _ /\"\".-.    ",
      "   \\_(   ).  ",
      "   /(___(__) ",
      "             ",
    ],
  },
  cloudy: {
    color: "#9aa5b1",
    glyph: "=",
    art: [
      "             ",
      "     .--.    ",
      "  .-(    ).  ",
      " (___.__)__) ",
      "             ",
    ],
  },
  fog: {
    color: "#9aa5b1",
    glyph: "=",
    art: [
      "             ",
      "  _ - _ - _  ",
      "   _ - _ -   ",
      "  _ - _ - _  ",
      "             ",
    ],
  },
  drizzle: {
    color: "#5cc6ff",
    glyph: "'",
    art: [
      "     .-.     ",
      "    (   ).   ",
      "   (___(__)  ",
      "    ' ' ' '  ",
      "   ' ' ' '   ",
    ],
  },
  rain: {
    color: "#4f9df7",
    glyph: "/",
    art: [
      "     .-.     ",
      "    (   ).   ",
      "   (___(__)  ",
      "   / / / /   ",
      "  / / / /    ",
    ],
  },
  snow: {
    color: "#bfe3ff",
    glyph: "*",
    art: [
      "     .-.     ",
      "    (   ).   ",
      "   (___(__)  ",
      "    *  *  *  ",
      "   *  *  *   ",
    ],
  },
  thunder: {
    color: "#c792ea",
    glyph: "!",
    art: [
      "     .-.     ",
      "    (   ).   ",
      "   (___(__)  ",
      "    /_  /_   ",
      "     /    /  ",
    ],
  },
};

const MOON: WeatherIcon = {
  color: "#c0c7d1",
  glyph: ")",
  art: [
    "     _..._   ",
    "   .'     '. ",
    "  :        : ",
    "  :        : ",
    "   '.____.'  ",
  ],
};

/** Pick the icon for a category, swapping in a moon for a clear night. */
export function weatherIcon(category: WeatherCategory, isDay = true): WeatherIcon {
  if (category === "clear" && !isDay) return MOON;
  return ICONS[category];
}
