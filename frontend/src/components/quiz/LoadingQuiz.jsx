export function LoadingQuiz() {
  return (
    <div className="space-y-3">
      {[1, 2, 3].map((item) => (
        <div key={item} className="skeleton h-32 rounded-2xl" />
      ))}
    </div>
  );
}
