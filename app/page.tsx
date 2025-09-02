"use client";

import React from "react";
import SiteHeader from "../components/SiteHeader";
import HeroSection from "../components/HeroSection";
import ArticlesSection from "../components/ArticlesSection";
import SiteFooter from "../components/SiteFooter";
import AIChatbot from "../components/AIChatbot";
import AIRecommendations from "../components/AIRecommendations";
import AIMoodTracker from "../components/AIMoodTracker";

// Drop this file in app/page.tsx (Next.js App Router)
// TailwindCSS required. Uses react-icons for icons.
// All links currently point to placeholders.

export default function Home() {
  return (
    <div className="min-h-dvh bg-gradient-to-b from-slate-50 to-white text-slate-900">
      <SiteHeader />
      <main>
        <HeroSection />
        <AIRecommendations />
        <ArticlesSection />
      </main>
      <SiteFooter />
      <AIChatbot />
      <AIMoodTracker />
    </div>
  );
}
