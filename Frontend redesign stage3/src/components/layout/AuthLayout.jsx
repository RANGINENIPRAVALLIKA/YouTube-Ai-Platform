import { Outlet } from "react-router-dom";
import { AnimatedBackground } from "../common/AnimatedBackground.jsx";

export function AuthLayout() {
  return (
    <main className="relative flex min-h-screen items-center justify-center px-4 py-10 text-foreground">
      <AnimatedBackground />
      <div className="w-full animate-scale-in">
        <Outlet />
      </div>
    </main>
  );
}
