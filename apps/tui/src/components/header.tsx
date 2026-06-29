import { useEffect, useState } from "react";
import type { GeoLocation, TemperatureUnit } from "@growler/common";
import { theme } from "../theme";

interface HeaderProps {
  location: GeoLocation | null;
  unit: TemperatureUnit;
  isFavorite: boolean;
}

/** Fixed-width 24h clock so the rendered width never changes (avoids ghosting). */
function clockNow(): string {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
}

export function Header({ location, unit, isFavorite }: HeaderProps) {
  const [now, setNow] = useState(() => clockNow());

  useEffect(() => {
    const id = setInterval(() => setNow(clockNow()), 1000);
    return () => clearInterval(id);
  }, []);

  const place = location
    ? [location.name, location.admin1, location.country].filter(Boolean).join(", ")
    : "no location";

  return (
    <box
      style={{
        border: true,
        borderColor: theme.border,
        height: 3,
        paddingLeft: 1,
        paddingRight: 1,
        flexDirection: "row",
        justifyContent: "space-between",
      }}
    >
      <text>
        <strong fg={theme.accent}>growler</strong>
        <span fg={theme.muted}> · weather   </span>
        {isFavorite ? <span fg={theme.warn}>★ </span> : null}
        <span fg={theme.text}>{place}</span>
      </text>
      <text>
        <span fg={theme.muted}>{now}   </span>
        <strong fg={theme.accent}>°{unit === "celsius" ? "C" : "F"}</strong>
      </text>
    </box>
  );
}
