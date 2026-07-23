const APP_URL = import.meta.env.VITE_APP_URL ?? "http://localhost:5173";

export const siteConfig = {
  name: "YouTube AI Platform",
  tagline: "Learn from any video with AI",
  description:
    "Transform YouTube videos into interactive learning experiences. AI-powered transcripts, summaries, quizzes, multilingual translations, and conversational AI chat — all in one platform.",
  appUrl: APP_URL,
  developer: "Rangineni Pravallika",
  university: "Anurag University",
  githubUrl: "https://github.com/pravallika-26",
  nav: [
    { label: "Home", path: "/" },
    { label: "Features", path: "/features" },
    { label: "Demo", path: "/demo" },
    { label: "Technology", path: "/technology" },
    { label: "Docs", path: "/docs" },
    { label: "About", path: "/about" },
  ],
  appRoutes: {
    login: `${APP_URL}/login`,
    register: `${APP_URL}/register`,
    dashboard: `${APP_URL}/dashboard`,
    importVideo: `${APP_URL}/videos/import`,
    videos: `${APP_URL}/videos`,
    transcripts: `${APP_URL}/transcripts`,
    summary: `${APP_URL}/summary`,
    translation: `${APP_URL}/translation`,
    chat: `${APP_URL}/chat`,
    quiz: `${APP_URL}/quiz`,
    notes: `${APP_URL}/notes`,
    bookmarks: `${APP_URL}/bookmarks`,
    analytics: `${APP_URL}/analytics`,
    profile: `${APP_URL}/profile`,
    settings: `${APP_URL}/settings`,
  },
};
