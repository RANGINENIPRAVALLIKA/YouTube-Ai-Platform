import {
  Bookmark,
  FileQuestion,
  Import,
  Languages,
  MessageSquare,
  PlaySquare,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Reveal } from "../../components/common/Reveal.jsx";
import { VideoBackground } from "../../components/common/VideoBackground.jsx";
import { DashboardHeader } from "../../components/dashboard/DashboardHeader.jsx";
import { LearningProgressCard } from "../../components/dashboard/LearningProgressCard.jsx";
import { LoadingDashboard } from "../../components/dashboard/LoadingDashboard.jsx";
import { QuickActionCard } from "../../components/dashboard/QuickActionCard.jsx";
import { RecentActivityCard } from "../../components/dashboard/RecentActivityCard.jsx";
import { RecentVideos } from "../../components/dashboard/RecentVideos.jsx";
import { StatsCard } from "../../components/dashboard/StatsCard.jsx";
import { WelcomeBanner } from "../../components/dashboard/WelcomeBanner.jsx";
import { DEFAULT_ROUTES } from "../../constants/app.constants.js";
import { useAuth } from "../../hooks/useAuth.js";
import { fetchDashboardAnalytics } from "../../services/analyticsService.js";
import { fetchVideos } from "../../services/youtubeService.js";
import { LEARNING_DATA_CHANGED_EVENT } from "../../utils/learningEvents.js";

const quickActions = [
  {
    title: "Import Video",
    description: "Paste a YouTube URL and save metadata to your library.",
    icon: Import,
    to: DEFAULT_ROUTES.IMPORT_VIDEO,
  },
  {
    title: "Open AI Chat",
    description: "Ask transcript-grounded questions.",
    icon: MessageSquare,
    to: DEFAULT_ROUTES.AI_CHAT,
  },
  {
    title: "Generate Summary",
    description: "Create AI summaries from transcripts.",
    icon: Sparkles,
    to: DEFAULT_ROUTES.SUMMARY,
  },
  {
    title: "Translate",
    description: "Translate transcripts into supported languages.",
    icon: Languages,
    to: DEFAULT_ROUTES.TRANSLATION,
  },
  {
    title: "Generate Quiz",
    description: "Generate and attempt transcript quizzes.",
    icon: FileQuestion,
    to: DEFAULT_ROUTES.QUIZ,
  },
];

export function DashboardPage() {
  const { currentUser } = useAuth();
  const [videos, setVideos] = useState([]);
  const [dashboard, setDashboard] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadRecentVideos() {
      try {
        const [videoResponse, dashboardResponse] = await Promise.all([
          fetchVideos({ page: 0, size: 6 }),
          fetchDashboardAnalytics(),
        ]);
        if (isMounted) {
          setVideos(videoResponse.content ?? []);
          setDashboard(dashboardResponse);
        }
      } catch {
        if (isMounted) {
          setError("Unable to load recent videos right now.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadRecentVideos();
    window.addEventListener(LEARNING_DATA_CHANGED_EVENT, loadRecentVideos);

    return () => {
      isMounted = false;
      window.removeEventListener(LEARNING_DATA_CHANGED_EVENT, loadRecentVideos);
    };
  }, []);

  const stats = [
    {
      label: "Imported Videos",
      value: dashboard?.totalVideos ?? 0,
      icon: PlaySquare,
      description: "Total videos stored for your account.",
    },
    {
      label: "Summaries Generated",
      value: dashboard?.totalSummaries ?? 0,
      icon: Sparkles,
      description: "Summaries generated from saved transcripts.",
    },
    {
      label: "Quizzes Generated",
      value: dashboard?.quizStatistics?.quizzes ?? 0,
      icon: FileQuestion,
      description: `${dashboard?.quizStatistics?.attempts ?? 0} quiz attempts completed.`,
    },
    {
      label: "Learning Progress",
      value: `${Math.round(dashboard?.learningProgress?.completionPercentage ?? 0)}%`,
      icon: TrendingUp,
      description: "Completion calculated by the backend dashboard API.",
    },
    {
      label: "Bookmarks",
      value: dashboard?.learningProgress?.bookmarkCount ?? 0,
      icon: Bookmark,
      description: "Saved video and transcript moments.",
    },
  ];

  return (
    <div className="space-y-8">
      <VideoBackground overlay="subtle" />
      <DashboardHeader
        title="Dashboard"
        description="A focused command center for importing YouTube videos and managing learning workflows."
        action={
          <Link to={DEFAULT_ROUTES.IMPORT_VIDEO} className="btn-primary">
            Import video
          </Link>
        }
      />

      <WelcomeBanner name={currentUser?.fullName} />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {stats.map((stat, index) => (
          <Reveal key={stat.label} delay={index * 60}>
            <StatsCard {...stat} />
          </Reveal>
        ))}
      </section>

      <section>
        <h2 className="mb-4 text-base font-semibold text-foreground">Quick actions</h2>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {quickActions.map((action, index) => (
            <Reveal key={action.title} delay={index * 60}>
              <QuickActionCard {...action} />
            </Reveal>
          ))}
        </div>
      </section>

      {isLoading && <LoadingDashboard />}
      {!isLoading && error && (
        <section className="animate-fade-in rounded-2xl border border-error/20 bg-error/10 p-5 text-sm text-error">
          {error}
        </section>
      )}
      {!isLoading && !error && <RecentVideos videos={videos} />}

      <div className="grid gap-4 lg:grid-cols-2">
        <LearningProgressCard progress={dashboard?.learningProgress} />
        <RecentActivityCard activities={dashboard?.recentActivity ?? []} />
      </div>
    </div>
  );
}
