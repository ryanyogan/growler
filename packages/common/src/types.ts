/** Domain types shared across the app. Framework-agnostic. */

export type TemperatureUnit = "celsius" | "fahrenheit";

/** A place resolved from the geocoding API. */
export interface GeoLocation {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  countryCode: string;
  admin1?: string;
  timezone: string;
  population?: number;
}

export interface CurrentWeather {
  time: string;
  temperature: number;
  apparentTemperature: number;
  humidity: number;
  weatherCode: number;
  windSpeed: number;
  windDirection: number;
  isDay: boolean;
  precipitation: number;
  pressure: number;
}

export interface DailyForecast {
  date: string;
  weatherCode: number;
  tempMax: number;
  tempMin: number;
  precipitationProbability: number;
  windSpeedMax: number;
  sunrise: string;
  sunset: string;
}

export interface HourlyPoint {
  time: string;
  temperature: number;
  weatherCode: number;
  precipitationProbability: number;
  snowfall: number;
}

/** Display units echoed back by the API for the requested measurement system. */
export interface ForecastUnits {
  temperature: string;
  windSpeed: string;
}

/** Everything the UI needs to render a location's weather. */
export interface Forecast {
  location: GeoLocation;
  current: CurrentWeather;
  daily: DailyForecast[];
  hourly: HourlyPoint[];
  units: ForecastUnits;
}
