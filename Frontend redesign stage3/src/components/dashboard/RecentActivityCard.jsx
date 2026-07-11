import { formatDate } from "../../utils/video.utils.js";

export function RecentActivityCard({ activities = [] }) {
  return (
    <section className="glass rounded-2xl p-6">
      <h2 className="text-base font-semibold text-foreground">Recent activity</h2>
      {activities.length > 0 ? (
        <div className="mt-5 space-y-3">
          {activities.map((activity) => (
            <div
              key={`${activity.resourceId}-${activity.occurredAt}`}
              className="rounded-xl bg-background/50 p-3 text-sm transition-colors duration-300 hover:bg-background/80"
            >
              <p className="font-medium text-foreground">{activity.title}</p>
              <p className="mt-1 text-xs text-foreground/50">
                {activity.activityType} · {formatDate(activity.occurredAt)}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-5 rounded-xl border border-dashed border-border p-5 text-sm text-foreground/55">
          No recent activity returned by the backend yet.
        </div>
      )}
    </section>
  );
}
