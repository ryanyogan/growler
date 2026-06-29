import { describeWeather, roundTemp, weatherIcon, weekday } from "@growler/common";
import type { DailyForecast as Day, Forecast } from "@growler/common";
import { theme } from "../theme";

interface DailyForecastProps {
  days: Day[];
  units: Forecast["units"];
}

export function DailyForecast({ days, units }: DailyForecastProps) {
  return (
    <box title="7-day forecast" style={{ border: true, borderColor: theme.border, padding: 1 }}>
      <box style={{ flexDirection: "row", gap: 1 }}>
        {days.slice(0, 7).map((d, i) => {
          const info = describeWeather(d.weatherCode);
          const icon = weatherIcon(info.category);
          return (
            <box
              key={d.date}
              style={{
                flexGrow: 1,
                flexBasis: 0,
                flexDirection: "column",
                alignItems: "center",
                border: true,
                borderColor: theme.border,
              }}
            >
              <text fg={i === 0 ? theme.accent : theme.text}>{i === 0 ? "Today" : weekday(d.date)}</text>
              <text fg={icon.color}>{icon.glyph}</text>
              <text fg={theme.hot}>
                {roundTemp(d.tempMax)}
                {units.temperature}
              </text>
              <text fg={theme.cold}>
                {roundTemp(d.tempMin)}
                {units.temperature}
              </text>
              <text fg={theme.muted}>{d.precipitationProbability}%</text>
            </box>
          );
        })}
      </box>
    </box>
  );
}
