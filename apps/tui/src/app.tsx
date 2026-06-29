import { useEffect, useRef, useState } from "react";
import { useKeyboard, useRenderer } from "@opentui/react";
import type { Forecast, GeoLocation, TemperatureUnit } from "@growler/common";
import { useForecast, useGeocode } from "./hooks/use-weather";
import { loadFavorites, saveFavorites } from "./favorites-store";
import { Header } from "./components/header";
import { SearchBar } from "./components/search-bar";
import { Favorites } from "./components/favorites";
import { LocationPicker } from "./components/location-picker";
import { CurrentWeather } from "./components/current-weather";
import { Trends } from "./components/trends";
import { DailyForecast } from "./components/daily-forecast";
import { StatusBar } from "./components/status-bar";
import { Message } from "./components/message";
import { nextMetric } from "./components/metric-tabs";
import type { Metric } from "./components/metric-tabs";

/** Where keyboard focus currently lives. */
type Mode = "search" | "results" | "view";

const DEFAULT_QUERY = "San Francisco";

export function App() {
  const renderer = useRenderer();
  const [searchText, setSearchText] = useState("");
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState<GeoLocation | null>(null);
  const [unit, setUnit] = useState<TemperatureUnit>("fahrenheit");
  const [mode, setMode] = useState<Mode>("view");
  const [metric, setMetric] = useState<Metric>("heat");
  const [favorites, setFavorites] = useState<GeoLocation[]>([]);
  const bootstrapped = useRef(false);

  const geo = useGeocode(query);
  const forecast = useForecast(location, unit);

  // On startup, open the first saved city — or fall back to a sensible default.
  useEffect(() => {
    void loadFavorites().then((favs) => {
      setFavorites(favs);
      if (bootstrapped.current) return;
      bootstrapped.current = true;
      if (favs.length > 0) setLocation(favs[0] ?? null);
      else setQuery(DEFAULT_QUERY);
    });
  }, []);

  // When a search resolves: pick the only hit, or open the picker for several.
  useEffect(() => {
    const results = geo.data;
    if (!results || results.length === 0) return;
    setLocation(results[0] ?? null); // preview the top match immediately
    setMode(results.length === 1 ? "view" : "results");
  }, [geo.data]);

  const quit = () => {
    renderer.destroy();
    process.exit(0);
  };

  const toggleUnit = () => setUnit((u) => (u === "celsius" ? "fahrenheit" : "celsius"));

  const isFavorite = location !== null && favorites.some((f) => f.id === location.id);

  const toggleFavorite = () => {
    if (!location) return;
    setFavorites((prev) => {
      const exists = prev.some((f) => f.id === location.id);
      const next = exists ? prev.filter((f) => f.id !== location.id) : [...prev, location];
      void saveFavorites(next);
      return next;
    });
  };

  const jumpToFavorite = (index: number) => {
    const fav = favorites[index];
    if (fav) {
      setLocation(fav);
      setMode("view");
    }
  };

  useKeyboard((key) => {
    if (key.ctrl && key.name === "c") return quit();

    if (mode === "search") {
      if (key.name === "escape") setMode("view");
      return; // the input owns every other key
    }

    if (mode === "results") {
      if (key.name === "escape" || key.name === "return" || key.name === "enter") setMode("view");
      return; // the picker owns arrow keys
    }

    // view mode -------------------------------------------------------------
    if (/^[1-9]$/.test(key.name)) return jumpToFavorite(Number(key.name) - 1);

    switch (key.name) {
      case "tab":
        return setMetric((m) => nextMetric(m));
      case "q":
        return quit();
      case "/":
        return setMode("search");
      case "u":
        return toggleUnit();
      case "f":
        return toggleFavorite();
      case "r":
        void forecast.refetch();
        return;
    }
  });

  const handleSearch = (value: string) => {
    const trimmed = value.trim();
    setSearchText(""); // clear the box once a search is submitted
    if (!trimmed) return;
    setQuery(trimmed);
    setMode("view"); // the geocode effect re-opens the picker if needed
  };

  const showPicker = mode === "results" && (geo.data?.length ?? 0) > 1;

  return (
    <box style={{ flexDirection: "column", height: "100%" }}>
      <Header location={location} unit={unit} isFavorite={isFavorite} />
      <SearchBar value={searchText} focused={mode === "search"} onInput={setSearchText} onSubmit={handleSearch} />
      <Favorites favorites={favorites} activeId={location?.id ?? null} />

      {showPicker ? (
        <LocationPicker results={geo.data ?? []} focused onHighlight={setLocation} />
      ) : null}

      <scrollbox focused={mode === "view"} style={{ flexGrow: 1 }}>
        <box style={{ flexDirection: "column", padding: 1 }}>
          <MainContent
            location={location}
            geoLoading={geo.isLoading}
            geoError={geo.isError ? (geo.error as Error) : null}
            query={query}
            forecastError={forecast.isError ? (forecast.error as Error) : null}
            forecast={forecast.data ?? null}
            metric={metric}
          />
        </box>
      </scrollbox>

      <StatusBar
        unit={unit}
        isFetching={forecast.isFetching || geo.isFetching}
        updatedAt={forecast.dataUpdatedAt}
        error={(geo.error ?? forecast.error) as Error | null}
      />
    </box>
  );
}

interface MainContentProps {
  location: GeoLocation | null;
  geoLoading: boolean;
  geoError: Error | null;
  query: string;
  forecastError: Error | null;
  forecast: Forecast | null;
  metric: Metric;
}

function MainContent(props: MainContentProps) {
  if (props.geoError) {
    return <Message tone="error" title="Search failed" body={props.geoError.message} />;
  }
  if (!props.location) {
    return props.geoLoading ? (
      <Message tone="muted" title="Locating…" body={props.query} />
    ) : (
      <Message tone="muted" title="No location" body="Press / to search for a city." />
    );
  }
  if (props.forecastError) {
    return <Message tone="error" title="Forecast failed" body={props.forecastError.message} />;
  }
  if (!props.forecast) {
    return <Message tone="muted" title="Loading forecast…" body={props.location.name} />;
  }

  const data = props.forecast;
  return (
    <box style={{ flexDirection: "column", gap: 1, flexGrow: 1 }}>
      <CurrentWeather forecast={data} />
      <Trends forecast={data} metric={props.metric} />
      <DailyForecast days={data.daily} units={data.units} />
    </box>
  );
}
