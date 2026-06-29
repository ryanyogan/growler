import { theme } from "../theme";

/** 8 levels of partial vertical block, index 0 = empty .. 8 = full cell. */
const BLOCKS = [" ", "▁", "▂", "▃", "▄", "▅", "▆", "▇", "█"] as const;

const BAR_WIDTH = 2; // cells per bar
const GAP = 1; // cells between bars
const COL = BAR_WIDTH + GAP;
const HEIGHT = 7; // chart rows

interface BarGraphProps {
  values: number[];
  labels: string[];
  color: string;
  unit: string;
  /** Anchor the baseline at 0 (percentages, snowfall) instead of the data min. */
  baselineZero?: boolean;
}

function pad(text: string, width: number): string {
  return (text + " ".repeat(width)).slice(0, width);
}

export function BarGraph({ values, labels, color, unit, baselineZero = false }: BarGraphProps) {
  if (values.length === 0) return null;

  const dataMax = Math.max(...values);
  const dataMin = Math.min(...values);
  const lo = baselineZero ? 0 : dataMin;
  const hi = dataMax === lo ? lo + 1 : dataMax;

  // Fractional bar height (in rows) for each column.
  const heights = values.map((v) => ((v - lo) / (hi - lo)) * HEIGHT);

  // Build chart rows from the top down.
  const rows: string[] = [];
  for (let row = HEIGHT - 1; row >= 0; row--) {
    let line = "";
    for (const h of heights) {
      const fill = Math.max(0, Math.min(1, h - row));
      const ch = BLOCKS[Math.round(fill * 8)] ?? " ";
      line += ch.repeat(BAR_WIDTH) + " ".repeat(GAP);
    }
    rows.push(line);
  }

  const labelLine = labels.map((l) => pad(l, COL)).join("");
  const axisHi = `${Math.round(dataMax)}${unit}`;
  const axisLo = `${Math.round(lo)}${unit}`;

  return (
    <box style={{ flexDirection: "column" }}>
      <text fg={theme.muted}>{axisHi}</text>
      {rows.map((line, i) => (
        <text key={i} fg={color}>
          {line}
        </text>
      ))}
      <text fg={theme.muted}>{axisLo}</text>
      <text fg={theme.muted}>{labelLine}</text>
    </box>
  );
}
