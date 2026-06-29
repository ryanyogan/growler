import { theme } from "../theme";

export type Metric = "heat" | "rain" | "snow";

export const METRICS: Metric[] = ["heat", "rain", "snow"];

const LABELS: Record<Metric, string> = {
  heat: "Heat",
  rain: "Rain",
  snow: "Snow",
};

/** Advance to the next metric (wraps). Driven by the Tab key. */
export function nextMetric(current: Metric): Metric {
  const i = METRICS.indexOf(current);
  return METRICS[(i + 1) % METRICS.length] ?? "heat";
}

interface MetricTabsProps {
  active: Metric;
}

/** A fully-controlled tab bar — highlight reflects `active`; Tab key drives it. */
export function MetricTabs({ active }: MetricTabsProps) {
  return (
    <box style={{ flexDirection: "row" }}>
      {METRICS.map((m) => {
        const isActive = m === active;
        return (
          <text key={m} fg={isActive ? theme.accent : theme.muted}>
            {isActive ? `[ ${LABELS[m]} ] ` : `  ${LABELS[m]}   `}
          </text>
        );
      })}
      <text fg={theme.muted}>  (Tab to switch)</text>
    </box>
  );
}
