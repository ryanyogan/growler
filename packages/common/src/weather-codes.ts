/** WMO weather interpretation codes -> human label + a coarse visual category. */

export type WeatherCategory =
  | "clear"
  | "partly-cloudy"
  | "cloudy"
  | "fog"
  | "drizzle"
  | "rain"
  | "snow"
  | "thunder";

export interface WeatherInfo {
  code: number;
  label: string;
  category: WeatherCategory;
}

const TABLE: Record<number, { label: string; category: WeatherCategory }> = {
  0: { label: "Clear sky", category: "clear" },
  1: { label: "Mainly clear", category: "partly-cloudy" },
  2: { label: "Partly cloudy", category: "partly-cloudy" },
  3: { label: "Overcast", category: "cloudy" },
  45: { label: "Fog", category: "fog" },
  48: { label: "Depositing rime fog", category: "fog" },
  51: { label: "Light drizzle", category: "drizzle" },
  53: { label: "Moderate drizzle", category: "drizzle" },
  55: { label: "Dense drizzle", category: "drizzle" },
  56: { label: "Light freezing drizzle", category: "drizzle" },
  57: { label: "Dense freezing drizzle", category: "drizzle" },
  61: { label: "Slight rain", category: "rain" },
  63: { label: "Moderate rain", category: "rain" },
  65: { label: "Heavy rain", category: "rain" },
  66: { label: "Light freezing rain", category: "rain" },
  67: { label: "Heavy freezing rain", category: "rain" },
  71: { label: "Slight snowfall", category: "snow" },
  73: { label: "Moderate snowfall", category: "snow" },
  75: { label: "Heavy snowfall", category: "snow" },
  77: { label: "Snow grains", category: "snow" },
  80: { label: "Slight rain showers", category: "rain" },
  81: { label: "Moderate rain showers", category: "rain" },
  82: { label: "Violent rain showers", category: "rain" },
  85: { label: "Slight snow showers", category: "snow" },
  86: { label: "Heavy snow showers", category: "snow" },
  95: { label: "Thunderstorm", category: "thunder" },
  96: { label: "Thunderstorm with hail", category: "thunder" },
  99: { label: "Thunderstorm with heavy hail", category: "thunder" },
};

export function describeWeather(code: number): WeatherInfo {
  const entry = TABLE[code] ?? { label: "Unknown", category: "cloudy" as WeatherCategory };
  return { code, label: entry.label, category: entry.category };
}
