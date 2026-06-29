import type {
  CurrentWeather,
  DailyForecast,
  Forecast,
  GeoLocation,
  HourlyPoint,
  TemperatureUnit,
} from "./types";

const GEOCODE_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

const HOURLY_WINDOW = 12;
const FORECAST_DAYS = 7;

/** Thrown for any non-2xx response or transport failure from Open-Meteo. */
export class WeatherApiError extends Error {
  readonly status?: number;
  constructor(message: string, status?: number) {
    super(message);
    this.name = "WeatherApiError";
    this.status = status;
  }
}

interface RequestOptions {
  signal?: AbortSignal;
}

async function getJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  let response: Response;
  try {
    response = await fetch(url, { signal, headers: { accept: "application/json" } });
  } catch (cause) {
    if (cause instanceof DOMException && cause.name === "AbortError") throw cause;
    throw new WeatherApiError(`Network request failed: ${(cause as Error).message}`);
  }
  if (!response.ok) {
    throw new WeatherApiError(`Open-Meteo responded with ${response.status}`, response.status);
  }
  return (await response.json()) as T;
}

// --- Geocoding ---------------------------------------------------------------

interface GeocodeRaw {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  country_code?: string;
  admin1?: string;
  timezone: string;
  population?: number;
}

interface GeocodeResponse {
  results?: GeocodeRaw[];
}

function mapGeo(raw: GeocodeRaw): GeoLocation {
  return {
    id: raw.id,
    name: raw.name,
    latitude: raw.latitude,
    longitude: raw.longitude,
    country: raw.country ?? "",
    countryCode: raw.country_code ?? "",
    admin1: raw.admin1,
    timezone: raw.timezone,
    population: raw.population,
  };
}

/** Resolve a free-text place name to candidate locations. */
export async function geocode(
  name: string,
  options: RequestOptions & { count?: number } = {},
): Promise<GeoLocation[]> {
  const query = name.trim();
  if (!query) return [];
  const params = new URLSearchParams({
    name: query,
    count: String(options.count ?? 5),
    language: "en",
    format: "json",
  });
  const data = await getJson<GeocodeResponse>(`${GEOCODE_URL}?${params}`, options.signal);
  return (data.results ?? []).map(mapGeo);
}

// --- Forecast ----------------------------------------------------------------

interface ForecastResponse {
  current_units: Record<string, string>;
  current: {
    time: string;
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    is_day: number;
    precipitation: number;
    weather_code: number;
    surface_pressure: number;
    wind_speed_10m: number;
    wind_direction_10m: number;
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    sunrise: string[];
    sunset: string[];
    precipitation_probability_max: Array<number | null>;
    wind_speed_10m_max: number[];
  };
  hourly: {
    time: string[];
    temperature_2m: number[];
    weather_code: number[];
    precipitation_probability: Array<number | null>;
    snowfall: number[];
  };
}

const CURRENT_FIELDS = [
  "temperature_2m",
  "relative_humidity_2m",
  "apparent_temperature",
  "is_day",
  "precipitation",
  "weather_code",
  "surface_pressure",
  "wind_speed_10m",
  "wind_direction_10m",
];

const DAILY_FIELDS = [
  "weather_code",
  "temperature_2m_max",
  "temperature_2m_min",
  "sunrise",
  "sunset",
  "precipitation_probability_max",
  "wind_speed_10m_max",
];

const HOURLY_FIELDS = ["temperature_2m", "weather_code", "precipitation_probability", "snowfall"];

function mapCurrent(c: ForecastResponse["current"]): CurrentWeather {
  return {
    time: c.time,
    temperature: c.temperature_2m,
    apparentTemperature: c.apparent_temperature,
    humidity: c.relative_humidity_2m,
    weatherCode: c.weather_code,
    windSpeed: c.wind_speed_10m,
    windDirection: c.wind_direction_10m,
    isDay: c.is_day === 1,
    precipitation: c.precipitation,
    pressure: c.surface_pressure,
  };
}

function mapDaily(d: ForecastResponse["daily"]): DailyForecast[] {
  return d.time.map((date, i) => ({
    date,
    weatherCode: d.weather_code[i] ?? 0,
    tempMax: d.temperature_2m_max[i] ?? 0,
    tempMin: d.temperature_2m_min[i] ?? 0,
    precipitationProbability: d.precipitation_probability_max[i] ?? 0,
    windSpeedMax: d.wind_speed_10m_max[i] ?? 0,
    sunrise: d.sunrise[i] ?? "",
    sunset: d.sunset[i] ?? "",
  }));
}

/** Pick the next `HOURLY_WINDOW` hours starting at the current hour. */
function mapHourly(h: ForecastResponse["hourly"], currentTime: string): HourlyPoint[] {
  const currentHourKey = currentTime.slice(0, 13);
  let start = h.time.findIndex((t) => t.slice(0, 13) >= currentHourKey);
  if (start < 0) start = 0;
  const end = Math.min(start + HOURLY_WINDOW, h.time.length);
  const points: HourlyPoint[] = [];
  for (let i = start; i < end; i++) {
    points.push({
      time: h.time[i] ?? "",
      temperature: h.temperature_2m[i] ?? 0,
      weatherCode: h.weather_code[i] ?? 0,
      precipitationProbability: h.precipitation_probability[i] ?? 0,
      snowfall: h.snowfall[i] ?? 0,
    });
  }
  return points;
}

/** Fetch and normalize a full forecast for a location. */
export async function fetchForecast(
  location: GeoLocation,
  options: RequestOptions & { unit?: TemperatureUnit } = {},
): Promise<Forecast> {
  const unit = options.unit ?? "celsius";
  const windUnit = unit === "fahrenheit" ? "mph" : "kmh";
  const params = new URLSearchParams({
    latitude: String(location.latitude),
    longitude: String(location.longitude),
    timezone: location.timezone || "auto",
    temperature_unit: unit,
    wind_speed_unit: windUnit,
    forecast_days: String(FORECAST_DAYS),
    current: CURRENT_FIELDS.join(","),
    daily: DAILY_FIELDS.join(","),
    hourly: HOURLY_FIELDS.join(","),
  });

  const data = await getJson<ForecastResponse>(`${FORECAST_URL}?${params}`, options.signal);

  return {
    location,
    current: mapCurrent(data.current),
    daily: mapDaily(data.daily),
    hourly: mapHourly(data.hourly, data.current.time),
    units: {
      temperature: data.current_units.temperature_2m ?? "°",
      // Open-Meteo returns "mp/h"; tidy it to the conventional "mph".
      windSpeed: (data.current_units.wind_speed_10m ?? "km/h").replace("mp/h", "mph"),
    },
  };
}
