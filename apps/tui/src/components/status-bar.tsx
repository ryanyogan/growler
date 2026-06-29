import type { TemperatureUnit } from "@growler/common";
import { theme } from "../theme";

interface StatusBarProps {
  unit: TemperatureUnit;
  isFetching: boolean;
  updatedAt: number;
  error: Error | null;
}

function hhmmss(ms: number): string {
  if (!ms) return "—";
  const d = new Date(ms);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
}

export function StatusBar({ unit, isFetching, updatedAt, error }: StatusBarProps) {
  const otherUnit = unit === "celsius" ? "°F" : "°C";

  return (
    <box
      style={{
        height: 1,
        paddingLeft: 1,
        paddingRight: 1,
        flexDirection: "row",
        justifyContent: "space-between",
      }}
    >
      <text>
        <span fg={theme.muted}>
          {`/ search · Tab metric · u ${otherUnit} · f favorite · r refresh · esc back · q quit`}
        </span>
      </text>
      <text>
        {error ? (
          <span fg={theme.error}>● error</span>
        ) : isFetching ? (
          <span fg={theme.warn}>● updating</span>
        ) : (
          <span fg={theme.ok}>● live</span>
        )}
        <span fg={theme.muted}>{`  updated ${hhmmss(updatedAt)}`}</span>
      </text>
    </box>
  );
}
