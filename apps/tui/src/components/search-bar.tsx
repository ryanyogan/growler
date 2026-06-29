import { theme } from "../theme";

interface SearchBarProps {
  value: string;
  focused: boolean;
  onInput: (value: string) => void;
  onSubmit: (value: string) => void;
}

export function SearchBar({ value, focused, onInput, onSubmit }: SearchBarProps) {
  return (
    <box
      title="Search ( / )"
      style={{
        border: true,
        borderColor: focused ? theme.borderFocus : theme.border,
        height: 3,
      }}
    >
      <input
        value={value}
        placeholder="Type a city and press Enter…"
        focused={focused}
        onInput={onInput}
        // OpenTUI types onSubmit as an intersection of an event- and a
        // value-handler; accept `unknown` and narrow to the submitted string.
        onSubmit={(submitted: unknown) => {
          if (typeof submitted === "string") onSubmit(submitted);
        }}
      />
    </box>
  );
}
