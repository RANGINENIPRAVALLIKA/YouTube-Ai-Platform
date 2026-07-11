import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "../../hooks/useTheme.js";

const THEMES = [
  { value: "system", label: "System", icon: Monitor },
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
];

export function ThemeSelector() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="grid gap-2 sm:grid-cols-3">
      {THEMES.map(({ value, label, icon: Icon }) => (
        <button
          key={value}
          type="button"
          onClick={() => setTheme(value)}
          className={[
            "flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-all duration-300",
            theme === value
              ? "border-transparent bg-gradient-accent text-white shadow-glow"
              : "border-border bg-background/40 hover:bg-foreground/[0.04]",
          ].join(" ")}
        >
          <Icon size={16} aria-hidden="true" />
          {label}
        </button>
      ))}
    </div>
  );
}
