import { X } from "lucide-react";
import {
  NAVIGATION_ITEMS,
  SECONDARY_NAVIGATION_ITEMS,
} from "../../constants/app.constants.js";
import { BrandMark } from "./BrandMark.jsx";
import { SidebarNavItem } from "./SidebarNavItem.jsx";

export function Sidebar({ isOpen, onClose }) {
  return (
    <>
      <div
        className={[
          "fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden",
          isOpen ? "opacity-100" : "pointer-events-none opacity-0",
        ].join(" ")}
        aria-hidden="true"
        onClick={onClose}
      />

      <aside
        className={[
          "fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-border bg-surface/90 p-4 shadow-soft backdrop-blur-2xl transition-transform duration-300 ease-premium lg:static lg:z-auto lg:h-screen lg:translate-x-0 lg:shadow-none",
          isOpen ? "translate-x-0" : "-translate-x-full",
        ].join(" ")}
        aria-label="Primary navigation"
      >
        <div className="mb-6 flex items-center justify-between">
          <BrandMark />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-foreground/60 transition hover:bg-foreground/[0.06] hover:text-foreground lg:hidden"
            aria-label="Close navigation menu"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <nav className="flex flex-1 flex-col gap-6 overflow-y-auto">
          <div className="space-y-1">
            {NAVIGATION_ITEMS.map((item) => (
              <SidebarNavItem key={item.path} item={item} onNavigate={onClose} />
            ))}
          </div>

          <div className="mt-auto space-y-1 border-t border-border pt-4">
            {SECONDARY_NAVIGATION_ITEMS.map((item) => (
              <SidebarNavItem key={item.path} item={item} onNavigate={onClose} />
            ))}
          </div>
        </nav>

        <div className="mt-4 flex items-center gap-2 rounded-xl border border-border bg-background/40 px-3 py-2.5 text-xs text-foreground/55">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-success/60" />
            <span className="relative inline-flex size-2 rounded-full bg-success animate-pulse-glow" />
          </span>
          AI services online
        </div>
      </aside>
    </>
  );
}
