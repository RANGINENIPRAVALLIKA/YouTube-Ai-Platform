import { Outlet } from "react-router-dom";
import { VideoBackground } from "../common/VideoBackground.jsx";

export function AuthLayout() {
  return (
    <main className="relative flex min-h-screen items-center justify-center px-4 py-10 text-foreground">
      <VideoBackground />
      <div className="w-full animate-scale-in">
        <Outlet />
      </div>
    </main>
  );
}
