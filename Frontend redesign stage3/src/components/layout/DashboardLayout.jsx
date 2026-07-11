import { useState } from "react";
import { AnimatedBackground } from "../common/AnimatedBackground.jsx";
import { Footer } from "./Footer.jsx";
import { MainContent } from "./MainContent.jsx";
import { Navbar } from "./Navbar.jsx";
import { Sidebar } from "./Sidebar.jsx";

export function DashboardLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen text-foreground">
      <AnimatedBackground variant="subtle" />
      <div className="flex min-h-screen">
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />
        <div className="flex min-w-0 flex-1 flex-col">
          <Navbar onMenuClick={() => setIsSidebarOpen(true)} />
          <MainContent />
          <Footer />
        </div>
      </div>
    </div>
  );
}
