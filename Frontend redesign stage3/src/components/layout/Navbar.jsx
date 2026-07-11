import { Menu, Moon, Search, Sun } from "lucide-react";
import { useTheme } from "../../hooks/useTheme.js";

export function Navbar({ onMenuClick }) {
  const { theme, setTheme } = useTheme();
  const isDarkMode = theme === "dark";

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/70 backdrop-blur-xl transition-colors">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-lg p-2 text-foreground/68 transition hover:bg-foreground/[0.06] hover:text-foreground lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu size={21} aria-hidden="true" />
        </button>

        <div className="hidden min-w-0 flex-1 items-center gap-2 rounded-xl border border-border bg-surface/60 px-3 py-2 text-sm text-foreground/55 backdrop-blur-sm transition-colors focus-within:border-primary/50 sm:flex">
          <Search size={17} aria-hidden="true" />
          <span className="truncate">Search will connect to future features</span>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTheme(isDarkMode ? "light" : "dark")}
            className="relative rounded-lg p-2 text-foreground/68 transition hover:bg-foreground/[0.06] hover:text-foreground"
            aria-label="Toggle theme"
          >
            {isDarkMode ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>

          <div
            className="relative size-9 shrink-0 rounded-full bg-gradient-accent bg-[length:160%_160%] shadow-glow transition-[background-position] duration-500 hover:bg-right"
            aria-label="User account"
            role="img"
          />
        </div>
      </div>
    </header>
  );
}
