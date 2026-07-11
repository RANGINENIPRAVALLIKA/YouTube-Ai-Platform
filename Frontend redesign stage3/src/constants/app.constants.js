export const APP_NAME = "YouTube AI Learning Platform";

export const AUTH_STORAGE_KEYS = {
  TOKEN: "youtube_ai_token",
  USER: "youtube_ai_user",
  STORAGE_TYPE: "youtube_ai_storage_type",
};

export const DEFAULT_ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",
  DASHBOARD: "/dashboard",
  VIDEOS: "/videos",
  IMPORT_VIDEO: "/videos/import",
  TRANSCRIPTS: "/transcripts",
  SUMMARY: "/summary",
  TRANSLATION: "/translation",
  AI_CHAT: "/chat",
  QUIZ: "/quiz",
  NOTES: "/notes",
  BOOKMARKS: "/bookmarks",
  ANALYTICS: "/analytics",
  PROFILE: "/profile",
  SETTINGS: "/settings",
};

export const NAVIGATION_ITEMS = [
  { label: "Dashboard", path: DEFAULT_ROUTES.DASHBOARD, icon: "LayoutDashboard" },
  { label: "Videos", path: DEFAULT_ROUTES.VIDEOS, icon: "Youtube" },
  { label: "Transcripts", path: DEFAULT_ROUTES.TRANSCRIPTS, icon: "FileText" },
  { label: "Summary", path: DEFAULT_ROUTES.SUMMARY, icon: "Sparkles" },
  { label: "Translation", path: DEFAULT_ROUTES.TRANSLATION, icon: "Languages" },
  { label: "AI Chat", path: DEFAULT_ROUTES.AI_CHAT, icon: "MessagesSquare" },
  { label: "Quiz", path: DEFAULT_ROUTES.QUIZ, icon: "CircleHelp" },
  { label: "Notes", path: DEFAULT_ROUTES.NOTES, icon: "NotebookPen" },
  { label: "Bookmarks", path: DEFAULT_ROUTES.BOOKMARKS, icon: "Bookmark" },
  { label: "Analytics", path: DEFAULT_ROUTES.ANALYTICS, icon: "ChartNoAxesColumnIncreasing" },
];

export const SECONDARY_NAVIGATION_ITEMS = [
  { label: "Profile", path: DEFAULT_ROUTES.PROFILE, icon: "UserRound" },
  { label: "Settings", path: DEFAULT_ROUTES.SETTINGS, icon: "Settings" },
];
