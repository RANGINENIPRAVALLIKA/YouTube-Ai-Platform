import { NavLink } from "react-router-dom";
import { LayoutIcon } from "./LayoutIcon.jsx";

export function SidebarNavItem({ item, onNavigate }) {
  return (
    <NavLink
      to={item.path}
      onClick={onNavigate}
      className={({ isActive }) =>
        [
          "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-300 ease-premium",
          isActive
            ? "bg-gradient-accent text-white shadow-glow"
            : "text-foreground/62 hover:translate-x-0.5 hover:bg-foreground/[0.06] hover:text-foreground",
        ].join(" ")
      }
    >
      <LayoutIcon name={item.icon} />
      <span className="truncate">{item.label}</span>
    </NavLink>
  );
}
