import {
  Bookmark,
  ChartNoAxesColumnIncreasing,
  CircleHelp,
  FileText,
  Languages,
  LayoutDashboard,
  MessagesSquare,
  NotebookPen,
  Settings,
  Sparkles,
  UserRound,
  Youtube,
} from "lucide-react";

const ICONS = {
  Bookmark,
  ChartNoAxesColumnIncreasing,
  CircleHelp,
  FileText,
  Languages,
  LayoutDashboard,
  MessagesSquare,
  NotebookPen,
  Settings,
  Sparkles,
  UserRound,
  Youtube,
};

export function LayoutIcon({ name, size = 18 }) {
  const Icon = ICONS[name] ?? CircleHelp;
  return <Icon size={size} aria-hidden="true" />;
}
