import { Outlet } from "react-router-dom";

export function MainContent() {
  return (
    <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl animate-fade-in-up">
        <Outlet />
      </div>
    </main>
  );
}
