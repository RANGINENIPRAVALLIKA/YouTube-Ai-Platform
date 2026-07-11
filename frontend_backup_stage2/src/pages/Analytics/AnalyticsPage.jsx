import { Bookmark, CheckCircle2, Clock, FileText, ListChecks, PlaySquare, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { AchievementCard } from "../../components/analytics/AchievementCard.jsx";
import { AnalyticsCard } from "../../components/analytics/AnalyticsCard.jsx";
import { MonthlyProgress } from "../../components/analytics/MonthlyProgress.jsx";
import { ProgressChart } from "../../components/analytics/ProgressChart.jsx";
import { WeeklyProgress } from "../../components/analytics/WeeklyProgress.jsx";
import { RecentActivity } from "../../components/profile/RecentActivity.jsx";
import { fetchDashboardAnalytics } from "../../services/analyticsService.js";

export function AnalyticsPage() {
  const [analytics, setAnalytics] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    async function loadAnalytics() {
      try {
        const data = await fetchDashboardAnalytics();
        if (mounted) setAnalytics(data);
      } catch {
        if (mounted) setError("Unable to load analytics.");
      } finally {
        if (mounted) setIsLoading(false);
      }
    }
    loadAnalytics();
    return () => { mounted = false; };
  }, []);

  const progress = analytics?.learningProgress;
  const quiz = analytics?.quizStatistics;

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-medium text-primary">Learning intelligence</p>
        <h1 className="mt-2 text-2xl font-semibold text-foreground">Analytics</h1>
      </header>
      {isLoading && <div className="h-48 animate-pulse rounded-2xl border border-border bg-surface" />}
      {error && <p className="rounded-xl border border-error/20 bg-error/10 p-3 text-sm text-error">{error}</p>}
      {analytics && (
        <>
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <AnalyticsCard label="Videos watched" value={progress?.watchedVideos ?? 0} icon={PlaySquare} />
            <AnalyticsCard label="Summaries generated" value={analytics.totalSummaries ?? 0} icon={Sparkles} />
            <AnalyticsCard label="Quizzes completed" value={quiz?.attempts ?? 0} icon={ListChecks} />
            <AnalyticsCard label="Bookmarks" value={progress?.bookmarkCount ?? 0} icon={Bookmark} />
            <AnalyticsCard label="Completed videos" value={progress?.completedVideos ?? 0} icon={CheckCircle2} />
            <AnalyticsCard label="Translations" value={analytics.totalTranslations ?? 0} icon={FileText} />
            <AnalyticsCard label="Learning time" value="Not exposed" description="Backend does not expose time spent." icon={Clock} />
            <AnalyticsCard label="Average quiz score" value={`${Math.round(quiz?.averageScorePercentage ?? 0)}%`} icon={ListChecks} />
          </section>
          <div className="grid gap-4 lg:grid-cols-2">
            <ProgressChart percentage={progress?.completionPercentage ?? 0} />
            <WeeklyProgress events={progress?.weeklyProgressEvents ?? 0} />
          </div>
          <MonthlyProgress />
          <section className="grid gap-4 md:grid-cols-3">
            <AchievementCard title="Video starter" unlocked={(progress?.savedVideos ?? 0) > 0} />
            <AchievementCard title="Quiz explorer" unlocked={(quiz?.attempts ?? 0) > 0} />
            <AchievementCard title="Knowledge curator" unlocked={(progress?.notesCreated ?? 0) > 0} />
          </section>
          <RecentActivity activities={analytics.recentActivity ?? []} />
        </>
      )}
    </div>
  );
}
