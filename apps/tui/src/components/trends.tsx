import { clock } from "@growler/common";
import type { Forecast } from "@growler/common";
import { theme } from "../theme";
import { BarGraph } from "./bar-graph";
import { MetricTabs } from "./metric-tabs";
import type { Metric } from "./metric-tabs";

interface TrendsProps {
  forecast: Forecast;
  metric: Metric;
}

export function Trends({ forecast, metric }: TrendsProps) {
  const hours = forecast.hourly;
  const labels = hours.map((h) => clock(h.time).slice(0, 2));

  const config: Record<Metric, { values: number[]; color: string; unit: string; baselineZero: boolean }> = {
    heat: {
      values: hours.map((h) => h.temperature),
      color: theme.hot,
      unit: forecast.units.temperature,
      baselineZero: false,
    },
    rain: {
      values: hours.map((h) => h.precipitationProbability),
      color: theme.rain,
      unit: "%",
      baselineZero: true,
    },
    snow: {
      values: hours.map((h) => h.snowfall),
      color: theme.snow,
      unit: " cm",
      baselineZero: true,
    },
  };

  const c = config[metric];

  return (
    <box
      title="Next 12 hours"
      style={{ border: true, borderColor: theme.border, padding: 1, flexDirection: "column", gap: 1 }}
    >
      <MetricTabs active={metric} />
      <BarGraph values={c.values} labels={labels} color={c.color} unit={c.unit} baselineZero={c.baselineZero} />
    </box>
  );
}
