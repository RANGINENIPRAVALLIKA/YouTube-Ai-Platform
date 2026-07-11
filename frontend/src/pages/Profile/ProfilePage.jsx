import { useEffect, useState } from "react";
import { ProfileCard } from "../../components/profile/ProfileCard.jsx";
import { RecentActivity } from "../../components/profile/RecentActivity.jsx";
import { UserStats } from "../../components/profile/UserStats.jsx";
import { useAuth } from "../../hooks/useAuth.js";
import { fetchDashboardAnalytics } from "../../services/analyticsService.js";
import { fetchUserProfile } from "../../services/profileService.js";
import { formatDate } from "../../utils/video.utils.js";

export function ProfilePage() {
  const { currentUser } = useAuth();
  const [profile, setProfile] = useState(currentUser);
  const [dashboard, setDashboard] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    async function loadProfile() {
      try {
        const [userData, dashboardData] = await Promise.all([
          currentUser?.id ? fetchUserProfile(currentUser.id) : Promise.resolve(currentUser),
          fetchDashboardAnalytics(),
        ]);
        if (mounted) {
          setProfile(userData);
          setDashboard(dashboardData);
        }
      } catch {
        if (mounted) setError("Unable to load complete profile details.");
      }
    }
    loadProfile();
    return () => { mounted = false; };
  }, [currentUser]);

  return (
    <div className="animate-fade-in-up space-y-6">
      <ProfileCard user={profile} />
      {error && <p className="animate-fade-in rounded-xl border border-error/20 bg-error/10 p-3 text-sm text-error">{error}</p>}
      <UserStats progress={dashboard?.learningProgress} quizStatistics={dashboard?.quizStatistics} />
      <section className="glass rounded-2xl p-5">
        <h2 className="font-semibold text-foreground">Account information</h2>
        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
          <div className="rounded-xl bg-background/50 p-3"><dt className="text-foreground/45">Created</dt><dd className="mt-1 font-medium">{formatDate(profile?.createdAt)}</dd></div>
          <div className="rounded-xl bg-background/50 p-3"><dt className="text-foreground/45">Last updated</dt><dd className="mt-1 font-medium">{formatDate(profile?.updatedAt)}</dd></div>
        </dl>
      </section>
      <RecentActivity activities={dashboard?.recentActivity ?? []} />
    </div>
  );
}
