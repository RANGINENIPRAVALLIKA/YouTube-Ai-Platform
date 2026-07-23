import { lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import MarketingLayout from "./components/layout/MarketingLayout.jsx";
import LandingPage from "./pages/LandingPage.jsx";

const FeaturesPage = lazy(() => import("./pages/FeaturesPage.jsx"));
const DemoPage = lazy(() => import("./pages/DemoPage.jsx"));
const TechnologyPage = lazy(() => import("./pages/TechnologyPage.jsx"));
const DocsPage = lazy(() => import("./pages/DocsPage.jsx"));
const AboutPage = lazy(() => import("./pages/AboutPage.jsx"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage.jsx"));

function PageLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-primary/30 border-t-primary" />
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route element={<MarketingLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route
            path="/features"
            element={
              <Suspense fallback={<PageLoader />}>
                <FeaturesPage />
              </Suspense>
            }
          />
          <Route
            path="/demo"
            element={
              <Suspense fallback={<PageLoader />}>
                <DemoPage />
              </Suspense>
            }
          />
          <Route
            path="/technology"
            element={
              <Suspense fallback={<PageLoader />}>
                <TechnologyPage />
              </Suspense>
            }
          />
          <Route
            path="/docs"
            element={
              <Suspense fallback={<PageLoader />}>
                <DocsPage />
              </Suspense>
            }
          />
          <Route
            path="/about"
            element={
              <Suspense fallback={<PageLoader />}>
                <AboutPage />
              </Suspense>
            }
          />
          <Route
            path="*"
            element={
              <Suspense fallback={<PageLoader />}>
                <NotFoundPage />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return <AnimatedRoutes />;
}
