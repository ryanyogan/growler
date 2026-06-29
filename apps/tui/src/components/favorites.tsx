import type { GeoLocation } from "@growler/common";
import { theme } from "../theme";

interface FavoritesProps {
  favorites: GeoLocation[];
  activeId: number | null;
}

/** A one-line strip of saved cities; press the shown number to jump to one. */
export function Favorites({ favorites, activeId }: FavoritesProps) {
  if (favorites.length === 0) return null;
  return (
    <box style={{ height: 1, paddingLeft: 1, paddingRight: 1, flexDirection: "row" }}>
      <text fg={theme.muted}>{"★ "}</text>
      {favorites.slice(0, 9).map((f, i) => (
        <text key={f.id} fg={f.id === activeId ? theme.accent : theme.text}>
          {`${i + 1}:${f.name}  `}
        </text>
      ))}
      <text fg={theme.muted}>{"(f save · # jump)"}</text>
    </box>
  );
}
