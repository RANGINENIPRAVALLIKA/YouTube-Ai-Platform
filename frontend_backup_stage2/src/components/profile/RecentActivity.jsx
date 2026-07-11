import { formatDate } from "../../utils/video.utils.js";

export function RecentActivity({ activities = [] }) {
  return (
    <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
      <h2 className="font-semibold text-foreground">Recent activity</h2>
      <div className="mt-4 space-y-3">
        {activities.length ? (
          activities.map((activity) => (
            <div key={`${activity.resourceId}-${activity.occurredAt}`} className="rounded-xl bg-background p-3">
              <p className="text-sm font-medium text-foreground">{activity.title}</p>
              <p className="mt-1 text-xs text-foreground/50">
                {activity.activityType} · {formatDate(activity.occurredAt)}
              </p>
            </div>
          ))
        ) : (
          <p className="text-sm text-foreground/55">No recent backend activity is available yet.</p>
        )}
      </div>
    </section>
  );
}
