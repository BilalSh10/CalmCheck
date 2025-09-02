"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  HiSparkles,
  HiBookOpen,
  HiLightBulb,
  HiHeart,
  HiClock,
  HiArrowRight,
} from "react-icons/hi";

type Article = {
  id: string;
  title: string;
  excerpt: string;
  href: string;
  tags: string[];
  readTime: string;
  aiScore: number;
};

type UserProfile = {
  anxietyLevel: "low" | "moderate" | "high";
  interests: string[];
  readingHistory: string[];
  timeOfDay: "morning" | "afternoon" | "evening";
};

const allArticles: Article[] = [
  {
    id: "what-is-anxiety",
    title: "What is anxiety? Signs, types, and when to seek help",
    excerpt: "Understand common anxiety symptoms, how they differ from everyday stress, and evidence‑based treatments.",
    href: "/articles/what-is-anxiety",
    tags: ["Basics", "Guides"],
    readTime: "5 min read",
    aiScore: 0.9
  },
  {
    id: "grounding-techniques",
    title: "Grounding techniques you can try today",
    excerpt: "Quick, practical exercises to ease tension—like paced breathing, 5‑4‑3‑2‑1, and muscle relaxation.",
    href: "/articles/grounding-techniques",
    tags: ["Self‑care", "Exercises"],
    readTime: "4 min read",
    aiScore: 0.95
  },
  {
    id: "morning-anxiety",
    title: "Managing morning anxiety: Start your day with calm",
    excerpt: "AI-generated strategies for reducing morning anxiety and creating peaceful morning routines.",
    href: "/articles/morning-anxiety",
    tags: ["Morning", "Routines", "AI-Generated"],
    readTime: "6 min read",
    aiScore: 0.88
  },
  {
    id: "workplace-stress-ai",
    title: "AI-powered workplace stress management",
    excerpt: "Personalized techniques for managing work anxiety based on your specific triggers and environment.",
    href: "/articles/workplace-stress-ai",
    tags: ["Workplace", "AI-Generated", "Personalized"],
    readTime: "7 min read",
    aiScore: 0.92
  },
  {
    id: "sleep-anxiety-patterns",
    title: "Understanding your sleep-anxiety patterns with AI insights",
    excerpt: "How AI analysis of sleep patterns can help identify and break anxiety cycles for better rest.",
    href: "/articles/sleep-anxiety-patterns",
    tags: ["Sleep", "AI-Generated", "Patterns"],
    readTime: "8 min read",
    aiScore: 0.87
  }
];

export default function AIRecommendations() {
  const [userProfile, setUserProfile] = useState<UserProfile>({
    anxietyLevel: "moderate",
    interests: ["Self-Care", "Exercises"],
    readingHistory: [],
    timeOfDay: "morning"
  });
  
  const [recommendations, setRecommendations] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Get articles
  const getAvailableArticles = (): Article[] => {
    return [
      {
        id: 'grounding-techniques',
        title: '5 Grounding Techniques for Anxiety Relief',
        excerpt: 'Learn effective grounding techniques to manage anxiety in the moment and regain control.',
        href: '/articles/grounding-techniques',
        tags: ['Anxiety', 'Techniques', 'Self-Help'],
        readTime: '5 min read',
        aiScore: 0.9
      },
      {
        id: 'morning-anxiety',
        title: 'Managing Morning Anxiety',
        excerpt: 'Start your day right with these strategies to reduce morning anxiety and set a positive tone.',
        href: '/articles/morning-anxiety',
        tags: ['Anxiety', 'Morning', 'Routine'],
        readTime: '7 min read',
        aiScore: 0.85
      },
      {
        id: 'sleep-anxiety-patterns',
        title: 'Understanding Sleep-Anxiety Patterns',
        excerpt: 'How analyzing sleep patterns can help identify and break anxiety cycles for better rest.',
        href: '/articles/sleep-anxiety-patterns',
        tags: ['Sleep', 'Patterns', 'Analysis'],
        readTime: '8 min read',
        aiScore: 0.87
      }
    ];
  };

  // AI recommendation algorithm
  const generateRecommendations = (profile: UserProfile): Article[] => {
    const articles = getAvailableArticles();
    
    let scoredArticles = articles.map(article => {
      let score = 0.7; // Base score
      
      // Boost score based on user interests
      const matchingTags = article.tags.filter(tag => 
        profile.interests.some(interest => 
          interest.toLowerCase().includes(tag.toLowerCase()) || 
          tag.toLowerCase().includes(interest.toLowerCase())
        )
      );
      
      if (matchingTags.length > 0) {
        score += 0.1 * matchingTags.length;
      }
      
      // Time of day adjustment
      if (profile.timeOfDay === "morning" && article.tags.some((t: string) => t.toLowerCase().includes('morning') || t.toLowerCase().includes('صباح'))) {
        score += 0.15;
      } else if (profile.timeOfDay === "evening" && article.tags.some((t: string) => t.toLowerCase().includes('sleep') || t.toLowerCase().includes('نوم'))) {
        score += 0.15;
      } else if (profile.timeOfDay === "afternoon" && article.tags.some((t: string) => t.toLowerCase().includes('work') || t.toLowerCase().includes('عمل'))) {
        score += 0.1;
      }
      
      return { ...article, aiScore: Math.min(1, score) };
    });
    
    // Sort by score and return top 3
    return scoredArticles
      .sort((a, b) => b.aiScore - a.aiScore)
      .slice(0, 3);
  };

  // Simulate AI processing
  useEffect(() => {
    const timer = setTimeout(() => {
      const recs = generateRecommendations(userProfile);
      setRecommendations(recs);
      setIsLoading(false);
    }, 1500);
    
    return () => clearTimeout(timer);
  }, [userProfile]);

  // Update time of day based on actual time
  useEffect(() => {
    const hour = new Date().getHours();
    let timeOfDay: "morning" | "afternoon" | "evening" = "morning";
    
    if (hour >= 12 && hour < 17) {
      timeOfDay = "afternoon";
    } else if (hour >= 17 || hour < 5) {
      timeOfDay = "evening";
    }
    
    setUserProfile(prev => ({
      ...prev,
      timeOfDay
    }));
  }, []);

  if (isLoading) {
    return (
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="text-center">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
              <HiSparkles className="h-6 w-6 text-blue-600" />
            </div>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
              Personalized Recommendations
            </h2>
            <p className="mt-2 text-slate-600">Loading...</p>
          </div>
        </div>
      </section>
    );
  }

  if (recommendations.length === 0) {
    return (
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="text-center">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
              <HiSparkles className="h-6 w-6 text-blue-600" />
            </div>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
              Personalized Recommendations
            </h2>
            <p className="mt-2 text-slate-600">No recommendations found.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="mb-8 text-center">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
            <HiSparkles className="h-6 w-6 text-blue-600" />
          </div>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
            Personalized Recommendations
          </h2>
          <h3 className="text-lg font-semibold text-slate-900">Based on your interests</h3>
        </div>
        
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recommendations.map((article, index) => (
            <AIArticleCard key={article.id} article={article} rank={index + 1} />
          ))}
        </div>
        
        <div className="mt-8 text-center">
          <Link
            href="/recommendations"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-800"
          >
            View all recommendations
            <HiArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function AIArticleCard({ article, rank }: { article: Article; rank: number }) {
  const isAIGenerated = article.tags.some(tag => tag.toLowerCase().includes('ai'));
  
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold">
            {rank}
          </div>
          {isAIGenerated && (
            <div className="flex items-center gap-1 rounded-full bg-purple-100 px-2 py-1">
              <HiSparkles className="h-3 w-3 text-purple-600" />
              <span className="text-sm font-medium text-emerald-600">AI-Generated</span>
            </div>
          )}
        </div>
        <HiBookOpen className="h-5 w-5 shrink-0 text-slate-400" />
      </div>
      
      <h3 className="text-lg font-semibold text-slate-900">{article.title}</h3>
      
      <p className="text-sm text-slate-600 leading-relaxed mb-4 line-clamp-3">
        {article.excerpt}
      </p>
      
      <div className="flex items-center gap-4 text-xs text-slate-500 mb-4">
        <div className="flex items-center gap-1">
          <HiClock className="h-3.5 w-3.5" />
          {article.readTime}
        </div>
        <div className="flex items-center gap-1">
          <HiLightBulb className="h-3.5 w-3.5" />
          {`${Math.round(article.aiScore * 100)}% match`}
        </div>
      </div>
      
      <div className="flex flex-wrap gap-2 mb-4">
        {article.tags.slice(0, 2).map((tag) => (
          <span
            key={tag}
            className={`rounded-full px-2.5 py-1 text-xs ${
              isAIGenerated && tag.toLowerCase().includes('ai')
                ? "bg-purple-100 text-purple-700 border border-purple-200"
                : "bg-slate-100 text-slate-600 border border-slate-200"
            }`}
          >
            {tag}
          </span>
        ))}
      </div>
      
      <Link
        href={article.href}
        className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-800"
      >
        Read article
        <HiArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
      </Link>
    </article>
  );
}
