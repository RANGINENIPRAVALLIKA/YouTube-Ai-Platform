import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import { AuthLayout } from "../components/layout/AuthLayout.jsx";
import { DashboardLayout } from "../components/layout/DashboardLayout.jsx";
import { DEFAULT_ROUTES } from "../constants/app.constants.js";
import { AIChatPage } from "../pages/AIChat/AIChatPage.jsx";
import { DashboardPage } from "../pages/Dashboard/DashboardPage.jsx";
import { ImportVideoPage } from "../pages/ImportVideo/ImportVideoPage.jsx";
import { LoginPage } from "../pages/Login/LoginPage.jsx";
import { RegisterPage } from "../pages/Register/RegisterPage.jsx";
import { SummaryPage } from "../pages/Summary/SummaryPage.jsx";
import { TranslationPage } from "../pages/Translation/TranslationPage.jsx";
import { VideoDetailsPage } from "../pages/VideoDetails/VideoDetailsPage.jsx";
import { VideosPage } from "../pages/Videos/VideosPage.jsx";
import { ProtectedRoute } from "./ProtectedRoute.jsx";
import { PublicRoute } from "./PublicRoute.jsx";

const QuizPage = lazy(() => import("../pages/Quiz/QuizPage.jsx").then((module) => ({ default: module.QuizPage })));
const NotesPage = lazy(() => import("../pages/Notes/NotesPage.jsx").then((module) => ({ default: module.NotesPage })));
const BookmarksPage = lazy(() => import("../pages/Bookmarks/BookmarksPage.jsx").then((module) => ({ default: module.BookmarksPage })));
const ProfilePage = lazy(() => import("../pages/Profile/ProfilePage.jsx").then((module) => ({ default: module.ProfilePage })));
const SettingsPage = lazy(() => import("../pages/Settings/SettingsPage.jsx").then((module) => ({ default: module.SettingsPage })));
const AnalyticsPage = lazy(() => import("../pages/Analytics/AnalyticsPage.jsx").then((module) => ({ default: module.AnalyticsPage })));
const TranscriptPage = lazy(() => import("../pages/Transcripts/TranscriptPage.jsx").then((module) => ({ default: module.TranscriptPage })));
const NotFoundPage = lazy(() => import("../pages/NotFound/NotFoundPage.jsx").then((module) => ({ default: module.NotFoundPage })));

function LazyPage({ children }) {
  return (
    <Suspense fallback={<div className="h-48 animate-pulse rounded-2xl border border-border bg-surface" />}>
      {children}
    </Suspense>
  );
}

export const appRouter = createBrowserRouter([
  {
    element: <PublicRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          {
            path: DEFAULT_ROUTES.LOGIN,
            element: <LoginPage />,
          },
          {
            path: DEFAULT_ROUTES.REGISTER,
            element: <RegisterPage />,
          },
        ],
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          {
            path: DEFAULT_ROUTES.HOME,
            element: <DashboardPage />,
          },
          {
            path: DEFAULT_ROUTES.DASHBOARD,
            element: <DashboardPage />,
          },
          {
            path: DEFAULT_ROUTES.VIDEOS,
            element: <VideosPage />,
          },
          {
            path: DEFAULT_ROUTES.IMPORT_VIDEO,
            element: <ImportVideoPage />,
          },
          {
            path: "/videos/:id",
            element: <VideoDetailsPage />,
          },
          {
            path: DEFAULT_ROUTES.SUMMARY,
            element: <SummaryPage />,
          },
          {
            path: DEFAULT_ROUTES.AI_CHAT,
            element: <AIChatPage />,
          },
          {
            path: DEFAULT_ROUTES.TRANSLATION,
            element: <TranslationPage />,
          },
          {
            path: DEFAULT_ROUTES.TRANSCRIPTS,
            element: <LazyPage><TranscriptPage /></LazyPage>,
          },
          {
            path: DEFAULT_ROUTES.QUIZ,
            element: <LazyPage><QuizPage /></LazyPage>,
          },
          {
            path: DEFAULT_ROUTES.NOTES,
            element: <LazyPage><NotesPage /></LazyPage>,
          },
          {
            path: DEFAULT_ROUTES.BOOKMARKS,
            element: <LazyPage><BookmarksPage /></LazyPage>,
          },
          {
            path: DEFAULT_ROUTES.ANALYTICS,
            element: <LazyPage><AnalyticsPage /></LazyPage>,
          },
          {
            path: DEFAULT_ROUTES.PROFILE,
            element: <LazyPage><ProfilePage /></LazyPage>,
          },
          {
            path: DEFAULT_ROUTES.SETTINGS,
            element: <LazyPage><SettingsPage /></LazyPage>,
          },
          {
            path: "*",
            element: <LazyPage><NotFoundPage /></LazyPage>,
          },
        ],
      },
    ],
  },
]);
