import { NavLink } from "react-router-dom";
import { LayoutIcon } from "./LayoutIcon.jsx";

export function SidebarNavItem({ item, onNavigate }) {
  return (
    <NavLink
      to={item.path}
      onClick={onNavigate}
      className={({ isActive }) =>
        [
          "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition",
          isActive
            ? "bg-primary text-white shadow-soft"
            : "text-foreground/68 hover:bg-foreground/[0.06] hover:text-foreground",
        ].join(" ")
      }
    >
      <LayoutIcon name={item.icon} />
      <span className="truncate">{item.label}</span>
    </NavLink>
  );
}
