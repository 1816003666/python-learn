import { useTheme } from "../../theme/ThemeProvider";

export function CodeEditor({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const { theme } = useTheme();

  return (
    <div className="editor">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="在这里写代码..."
        spellCheck={false}
        style={{
          width: "100%",
          height: "340px",
          padding: "12px",
          fontFamily: "var(--font-mono)",
          fontSize: "14px",
          lineHeight: "1.5",
          backgroundColor: theme === "dark" ? "#1e1e1e" : "#ffffff",
          color: theme === "dark" ? "#d4d4d4" : "#000000",
          border: "1px solid var(--border)",
          borderRadius: "var(--r-md)",
          resize: "vertical",
          outline: "none",
        }}
      />
    </div>
  );
}
