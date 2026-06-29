import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchForecast, geocode } from "@growler/common";
import type { GeoLocation, TemperatureUnit } from "@growler/common";

const MIN_QUERY_LENGTH = 2;
const FORECAST_REFRESH_MS = 10 * 60 * 1000; // auto-refresh every 10 min

/** Resolve a typed place name to candidate locations. */
export function useGeocode(query: string) {
  return useQuery({
    queryKey: ["geocode", query] as const,
    queryFn: ({ signal }) => geocode(query, { signal }),
    enabled: query.trim().length >= MIN_QUERY_LENGTH,
    staleTime: 60 * 60 * 1000, // place coordinates rarely change
    placeholderData: keepPreviousData,
  });
}

/** Fetch (and periodically refresh) the forecast for the selected location. */
export function useForecast(location: GeoLocation | null, unit: TemperatureUnit) {
  return useQuery({
    queryKey: ["forecast", location?.id ?? null, unit] as const,
    queryFn: ({ signal }) => fetchForecast(location as GeoLocation, { unit, signal }),
    enabled: location !== null,
    refetchInterval: FORECAST_REFRESH_MS,
    placeholderData: keepPreviousData,
  });
}
