export function LoadingDashboard() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Loading dashboard">
      {Array.from({ length: 4 }).map((_, index) => (
        <div key={index} className="skeleton h-32 rounded-2xl" />
      ))}
    </div>
  );
}
