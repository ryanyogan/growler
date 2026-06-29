import type { SelectOption } from "@opentui/core";
import type { GeoLocation } from "@growler/common";

interface LocationPickerProps {
  results: GeoLocation[];
  focused: boolean;
  /** Fires as the highlight moves, giving a live preview of the highlighted place. */
  onHighlight: (location: GeoLocation) => void;
}

export function LocationPicker({ results, focused, onHighlight }: LocationPickerProps) {
  const options: SelectOption[] = results.map((r) => ({
    name: [r.name, r.admin1, r.country].filter(Boolean).join(", "),
    description: `${r.latitude.toFixed(2)}, ${r.longitude.toFixed(2)}`,
    value: String(r.id),
  }));

  const height = Math.min(results.length + 2, 8);

  return (
    <box title="Did you mean… (Enter/Esc to confirm)" style={{ border: true, borderColor: "#7aa2f7", height }}>
      <select
        focused={focused}
        showScrollIndicator
        options={options}
        style={{ flexGrow: 1 }}
        onChange={(_index: number, option: SelectOption | null) => {
          const match = results.find((r) => String(r.id) === option?.value);
          if (match) onHighlight(match);
        }}
      />
    </box>
  );
}
