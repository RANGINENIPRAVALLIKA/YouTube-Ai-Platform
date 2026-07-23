import { ShieldCheck, Route as Youtube, FileText, Sparkles, MessagesSquare, Circle as CircleHelp, Languages, Bookmark, ChartNoAxesColumnIncreasing, NotebookPen, UserRound, Settings } from "lucide-react";

export const features = [
  {
    id: "authentication",
    icon: ShieldCheck,
    title: "Secure Authentication",
    short: "JWT-based account system",
    description:
      "Register and log in with confidence. The platform uses stateless JWT tokens signed with HMAC-SHA256, BCrypt password hashing, and Spring Security's stateless session management to keep every session safe.",
    benefits: [
      "Stateless JWT authentication with 24-hour token expiry",
      "BCrypt password hashing for secure credential storage",
      "Spring Security filter chain with custom JWT validation",
      "Protected routes and per-user data isolation",
    ],
    appRoute: "register",
    color: "primary",
  },
  {
    id: "video-import",
    icon: Youtube,
    title: "Video Import",
    short: "Import any YouTube video",
    description:
      "Paste a YouTube URL and the platform fetches full video metadata via the YouTube Data API v3 — title, channel, thumbnail, duration — and stores it in your personal library for learning.",
    benefits: [
      "YouTube Data API v3 metadata extraction",
      "Search and filter your imported video library",
      "Per-user video collection with pagination",
      "Full CRUD — create, read, update, delete videos",
    ],
    appRoute: "importVideo",
    color: "primary",
  },
  {
    id: "transcript",
    icon: FileText,
    title: "Transcript Generation",
    short: "Auto-extract or manually add transcripts",
    description:
      "Automatically fetch transcripts from YouTube's caption system, import existing subtitles, or type your own. Transcripts include timestamp-based segments for precise navigation and are fully editable.",
    benefits: [
      "Auto-fetch captions via YouTube's timedtext endpoint",
      "Import existing subtitle files",
      "Manual transcript entry with timestamp support",
      "Full transcript editing and deletion",
    ],
    appRoute: "transcripts",
    color: "primary",
  },
  {
    id: "ai-summary",
    icon: Sparkles,
    title: "AI Summarization",
    short: "Four summary types powered by Gemini",
    description:
      "Generate intelligent summaries from any transcript using Google Gemini. Choose from short overviews, detailed breakdowns, bullet-point summaries, or key takeaways — each tailored to your learning style.",
    benefits: [
      "Four summary types: short, detailed, bullet, key takeaways",
      "Google Gemini AI for natural language generation",
      "Search and filter saved summaries per transcript",
      "Persistent storage for revisiting summaries later",
    ],
    appRoute: "summary",
    color: "secondary",
  },
  {
    id: "ai-chat",
    icon: MessagesSquare,
    title: "AI Chat with Videos",
    short: "Context-aware conversations",
    description:
      "Ask questions about any video and get answers grounded in the transcript. The chat system maintains conversation sessions, remembers context, and provides explanations, clarifications, and learning assistance.",
    benefits: [
      "Transcript-grounded AI responses via Gemini",
      "Persistent chat sessions with message history",
      "Context-aware answers about video content",
      "Search and manage past conversations",
    ],
    appRoute: "chat",
    color: "secondary",
  },
  {
    id: "quiz-generator",
    icon: CircleHelp,
    title: "Quiz Generator",
    short: "AI-created quizzes from transcripts",
    description:
      "Turn any video into an interactive quiz. Gemini generates multiple-choice questions from the transcript, and you can submit answers, track attempts, and review your quiz history over time.",
    benefits: [
      "AI-generated multiple-choice questions",
      "Quiz attempt submission with instant scoring",
      "Attempt history and score tracking",
      "Per-transcript quiz organization",
    ],
    appRoute: "quiz",
    color: "secondary",
  },
  {
    id: "translation",
    icon: Languages,
    title: "Multilingual Translation",
    short: "Translate transcripts into 9 languages",
    description:
      "Break language barriers. Translate any transcript into nine supported languages using Gemini's translation capabilities, with persistent storage for future reference.",
    benefits: [
      "Nine supported languages including regional options",
      "AI-powered translation via Google Gemini",
      "Persistent translation storage per transcript",
      "Search and manage saved translations",
    ],
    appRoute: "translation",
    color: "accent",
  },
  {
    id: "bookmarks",
    icon: Bookmark,
    title: "Bookmarks",
    short: "Save and organize favorite content",
    description:
      "Bookmark important videos, transcripts, summaries, or any learning content. Organize your saved items with search and keep your most valuable resources one click away.",
    benefits: [
      "Bookmark any video or learning resource",
      "Search and filter saved bookmarks",
      "Per-user bookmark collection with pagination",
      "Quick access to important content",
    ],
    appRoute: "bookmarks",
    color: "primary",
  },
  {
    id: "analytics",
    icon: ChartNoAxesColumnIncreasing,
    title: "Learning Analytics",
    short: "Track progress and quiz statistics",
    description:
      "Monitor your learning journey with a comprehensive dashboard. View recent activity, quiz statistics, learning progress, and insights that help you understand how you're improving over time.",
    benefits: [
      "Quiz statistics and score tracking",
      "Learning progress monitoring",
      "Recent activity feed",
      "Personalized dashboard overview",
    ],
    appRoute: "analytics",
    color: "primary",
  },
  {
    id: "notes",
    icon: NotebookPen,
    title: "Notes",
    short: "Write and manage personal notes",
    description:
      "Take notes while you learn. Create, edit, search, and delete notes tied to your learning content. Notes are stored per-user and sortable by last update.",
    benefits: [
      "Create and edit personal notes",
      "Full-text search across all notes",
      "Per-user note storage with pagination",
      "Sorted by most recently updated",
    ],
    appRoute: "notes",
    color: "secondary",
  },
  {
    id: "profile",
    icon: UserRound,
    title: "User Profile",
    short: "Manage your account and stats",
    description:
      "View your profile, track learning statistics, and manage your account. Your profile ties together all your learning activity into a unified view.",
    benefits: [
      "View personal learning statistics",
      "Recent activity tracking",
      "Account information management",
      "Unified view of all learning activity",
    ],
    appRoute: "profile",
    color: "primary",
  },
  {
    id: "settings",
    icon: Settings,
    title: "Settings",
    short: "Theme, language, and notifications",
    description:
      "Customize your experience. Switch between light and dark themes, select your preferred language, and configure notification preferences to match your workflow.",
    benefits: [
      "Light and dark theme switching",
      "Language preference selection",
      "Notification settings",
      "Persistent user preferences",
    ],
    appRoute: "settings",
    color: "primary",
  },
];
