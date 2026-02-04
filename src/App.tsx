import { Suspense, lazy, useEffect, useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";

const Services = lazy(() => import("./pages/Services"));
const Projects = lazy(() => import("./pages/Projects"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const About = lazy(() => import("./pages/About"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Analytics = lazy(() =>
  import("@/analytics/Analytics.tsx").then((mod) => ({ default: mod.Analytics }))
);

const queryClient = new QueryClient();

const App = () => {
  const [enableAnalytics, setEnableAnalytics] = useState(false);

  useEffect(() => {
    const w = window as Window & {
      requestIdleCallback?: (cb: IdleRequestCallback) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    let enabled = false;
    const enable = () => {
      if (enabled) return;
      enabled = true;
      setEnableAnalytics(true);
      removeListeners();
    };

    const onUserInteraction = () => enable();
    const events = ["pointerdown", "keydown", "touchstart", "scroll"];
    const addListeners = () => {
      events.forEach((event) =>
        window.addEventListener(event, onUserInteraction, { passive: true })
      );
    };
    const removeListeners = () => {
      events.forEach((event) =>
        window.removeEventListener(event, onUserInteraction)
      );
    };

    addListeners();

    const idle =
      w.requestIdleCallback ??
      ((cb: IdleRequestCallback) => window.setTimeout(cb, 3500));
    const cancel = w.cancelIdleCallback ?? ((id: number) => window.clearTimeout(id));

    const onLoad = () => {
      const id = idle(enable);
      // Ensure we don't hang forever on background tabs.
      const fallback = window.setTimeout(enable, 6000);
      cleanup = () => {
        cancel(id);
        window.clearTimeout(fallback);
      };
    };

    let cleanup: (() => void) | null = null;
    if (document.readyState === "complete") {
      onLoad();
    } else {
      window.addEventListener("load", onLoad, { once: true });
    }

    return () => {
      removeListeners();
      if (cleanup) cleanup();
      window.removeEventListener("load", onLoad);
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          {enableAnalytics && (
            <Suspense fallback={null}>
              <Analytics />
            </Suspense>
          )}
          <Suspense fallback={<div className="min-h-[40vh]" />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/services" element={<Services />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:slug" element={<ProjectDetail />} />
              <Route path="/about" element={<About />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/contact" element={<Contact />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
