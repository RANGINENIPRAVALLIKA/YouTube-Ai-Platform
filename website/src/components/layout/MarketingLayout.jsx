import { Outlet, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import MarketingNavbar from "./MarketingNavbar.jsx";
import MarketingFooter from "./MarketingFooter.jsx";
import AuroraBackground from "../effects/AuroraBackground.jsx";
import { useScrollProgress } from "../../hooks/useScrollProgress.js";

export default function MarketingLayout() {
  const location = useLocation();
  const progress = useScrollProgress();

  return (
    <div className="relative min-h-screen">
      <AuroraBackground />

      <div className="fixed inset-x-0 top-0 z-[60] h-0.5 bg-transparent">
        <div
          className="h-full bg-gradient-accent transition-all duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      <MarketingNavbar />

      <motion.main
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="relative"
      >
        <Outlet />
      </motion.main>

      <MarketingFooter />
    </div>
  );
}
