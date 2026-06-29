import { compass, describeWeather, roundTemp, weatherIcon, clock } from "@growler/common";
import type { Forecast } from "@growler/common";
import { theme } from "../theme";

interface CurrentWeatherProps {
  forecast: Forecast;
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <text>
      <span fg={theme.muted}>{label.padEnd(10)}</span>
      <span fg={theme.text}>{value}</span>
    </text>
  );
}

export function CurrentWeather({ forecast }: CurrentWeatherProps) {
  const c = forecast.current;
  const info = describeWeather(c.weatherCode);
  const icon = weatherIcon(info.category, c.isDay);
  const t = forecast.units.temperature;
  const w = forecast.units.windSpeed;
  const today = forecast.daily[0];

  return (
    <box
      title="Now"
      style={{
        border: true,
        borderColor: theme.border,
        flexDirection: "row",
        padding: 1,
        gap: 3,
      }}
    >
      <box style={{ flexDirection: "column", width: 13 }}>
        {icon.art.map((line, i) => (
          <text key={i} fg={icon.color}>
            {line}
          </text>
        ))}
      </box>

      <box style={{ flexDirection: "column", flexGrow: 1 }}>
        <text>
          <strong fg={icon.color}>
            {roundTemp(c.temperature)}
            {t}
          </strong>
          <span fg={theme.text}>{`  ${info.label}`}</span>
        </text>
        <text> </text>
        <DetailRow label="Feels" value={`${roundTemp(c.apparentTemperature)}${t}`} />
        <DetailRow label="Wind" value={`${roundTemp(c.windSpeed)} ${w} ${compass(c.windDirection)}`} />
        <DetailRow label="Humidity" value={`${c.humidity}%`} />
        <DetailRow label="Precip" value={`${c.precipitation} mm`} />
        <DetailRow label="Pressure" value={`${roundTemp(c.pressure)} hPa`} />
        {today ? <DetailRow label="Sun" value={`up ${clock(today.sunrise)}  down ${clock(today.sunset)}`} /> : null}
      </box>
    </box>
  );
}
