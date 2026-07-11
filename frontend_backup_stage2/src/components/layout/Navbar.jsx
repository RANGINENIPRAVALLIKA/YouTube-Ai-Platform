import { Menu, Moon, Search, Sun } from "lucide-react";
import { useTheme } from "../../hooks/useTheme.js";

export function Navbar({ onMenuClick }) {
  const { theme, setTheme } = useTheme();
  const isDarkMode = theme === "dark";

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-xl">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-lg p-2 text-foreground/68 transition hover:bg-foreground/[0.06] hover:text-foreground lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu size={21} aria-hidden="true" />
        </button>

        <div className="hidden min-w-0 flex-1 items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2 text-sm text-foreground/55 shadow-sm sm:flex">
          <Search size={17} aria-hidden="true" />
          <span className="truncate">Search will connect to future features</span>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTheme(isDarkMode ? "light" : "dark")}
            className="rounded-lg p-2 text-foreground/68 transition hover:bg-foreground/[0.06] hover:text-foreground"
            aria-label="Toggle theme"
          >
            {isDarkMode ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>

          <div
            className="size-9 rounded-full border border-border bg-gradient-to-br from-primary to-secondary"
            aria-label="User account"
            role="img"
          />
        </div>
      </div>
    </header>
  );
}
