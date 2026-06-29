interface MessageProps {
  tone: "muted" | "error";
  title: string;
  body?: string;
}

export function Message({ tone, title, body }: MessageProps) {
  const titleColor = tone === "error" ? "#e06c75" : "#7aa2f7";
  return (
    <box
      style={{
        flexGrow: 1,
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <text>
        <strong fg={titleColor}>{title}</strong>
      </text>
      {body ? <text fg="#5c6370">{body}</text> : null}
    </box>
  );
}
