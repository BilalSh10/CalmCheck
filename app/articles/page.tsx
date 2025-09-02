"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  HiArrowLeft,
  HiArrowRight,
  HiBookOpen,
  HiSearch,
  HiTag,
  HiClock,
} from "react-icons/hi";
import { MdPsychology } from "react-icons/md";

type Article = {
  id: string;
  title: string;
  excerpt: string;
  href: string;
  tags: string[];
  readTime: string;
  content?: string;
};

const articles: Article[] = [
  {
    id: "what-is-anxiety",
    title: "What is anxiety? Signs, types, and when to seek help",
    excerpt: "Understand common anxiety symptoms, how they differ from everyday stress, and evidence‑based treatments.",
    href: "/articles/what-is-anxiety",
    tags: ["Basics", "Guides"],
    readTime: "5 min read"
  },
  {
    id: "grounding-techniques",
    title: "Grounding techniques you can try today",
    excerpt: "Quick, practical exercises to ease tension—like paced breathing, 5‑4‑3‑2‑1, and muscle relaxation.",
    href: "/articles/grounding-techniques",
    tags: ["Self‑care", "Exercises"],
    readTime: "4 min read"
  },
  {
    id: "talk-to-your-doctor",
    title: "How to talk to your doctor about anxiety",
    excerpt: "Prepare for your appointment: what to share, what to ask, and how screening tools are used.",
    href: "/articles/talk-to-your-doctor",
    tags: ["Care", "Checklist"],
    readTime: "6 min read"
  },
  {
    id: "understanding-panic-attacks",
    title: "Understanding panic attacks: What they are and how to cope",
    excerpt: "Learn to recognize panic attack symptoms and discover immediate coping strategies that can help.",
    href: "/articles/understanding-panic-attacks",
    tags: ["Basics", "Emergency"],
    readTime: "7 min read"
  },
  {
    id: "breathing-exercises",
    title: "Simple breathing exercises for anxiety relief",
    excerpt: "Master box breathing, 4-7-8 technique, and other proven methods to calm your nervous system.",
    href: "/articles/breathing-exercises",
    tags: ["Self‑care", "Exercises"],
    readTime: "3 min read"
  },
  {
    id: "sleep-and-anxiety",
    title: "The connection between sleep and anxiety",
    excerpt: "How poor sleep fuels anxiety and practical tips for better sleep hygiene and relaxation.",
    href: "/articles/sleep-and-anxiety",
    tags: ["Lifestyle", "Sleep"],
    readTime: "8 min read"
  },
  {
    id: "workplace-anxiety",
    title: "Managing anxiety at work: Strategies and boundaries",
    excerpt: "Navigate work stress, set healthy boundaries, and create a supportive work environment.",
    href: "/articles/workplace-anxiety",
    tags: ["Workplace", "Strategies"],
    readTime: "6 min read"
  },
  {
    id: "social-anxiety-tips",
    title: "Social anxiety: Understanding and overcoming social fears",
    excerpt: "Practical strategies for managing social situations and building confidence in social interactions.",
    href: "/articles/social-anxiety-tips",
    tags: ["Social", "Strategies"],
    readTime: "9 min read"
  },
  {
    id: "mindfulness-for-anxiety",
    title: "Mindfulness and meditation for anxiety management",
    excerpt: "Learn simple mindfulness practices that can help reduce anxiety and increase present-moment awareness.",
    href: "/articles/mindfulness-for-anxiety",
    tags: ["Mindfulness", "Exercises"],
    readTime: "5 min read"
  },
  {
    id: "supporting-loved-ones",
    title: "How to support a loved one with anxiety",
    excerpt: "Compassionate ways to help family and friends while maintaining your own wellbeing.",
    href: "/articles/supporting-loved-ones",
    tags: ["Support", "Relationships"],
    readTime: "7 min read"
  },
  {
    id: "therapy-types",
    title: "Types of therapy for anxiety: CBT, DBT, and more",
    excerpt: "Overview of different therapeutic approaches and how to find the right fit for your needs.",
    href: "/articles/therapy-types",
    tags: ["Therapy", "Treatment"],
    readTime: "10 min read"
  },
  {
    id: "lifestyle-changes",
    title: "Lifestyle changes that can reduce anxiety",
    excerpt: "Evidence-based lifestyle modifications including exercise, nutrition, and stress management.",
    href: "/articles/lifestyle-changes",
    tags: ["Lifestyle", "Prevention"],
    readTime: "8 min read"
  }
];

export default function ArticlesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const allTags = Array.from(new Set(articles.flatMap(a => a.tags))).sort();

  const filteredArticles = articles.filter(article => {
    const matchesSearch = searchTerm === "" || 
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesTag = selectedTag === null || article.tags.includes(selectedTag);
    
    return matchesSearch && matchesTag;
  });

  return (
    <div className="min-h-dvh bg-gradient-to-b from-slate-50 to-white text-slate-900">
      <ArticlesHeader />
      <main>
        <ArticlesHero />
        <div className="mx-auto max-w-7xl px-4 py-8 lg:px-6">
          {/* Search and Filter */}
          <div className="mb-8 space-y-4">
            <div className="relative">
              <HiSearch className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500"
              />
            </div>
            
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedTag(null)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                  selectedTag === null
                    ? "bg-slate-900 text-white"
                    : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                All topics
              </button>
              {allTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                    selectedTag === tag
                      ? "bg-slate-900 text-white"
                      : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Articles Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <div className="py-16 text-center">
              <p className="text-slate-600">No articles found matching your search.</p>
              <button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedTag(null);
                }}
                className="mt-2 text-sm text-slate-800 hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </main>
      <ArticlesFooter />
    </div>
  );
}

function ArticlesHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-grid h-9 w-9 place-items-center rounded-xl bg-slate-900 text-white">
            <MdPsychology className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <p className="text-base font-semibold tracking-tight">CalmCheck</p>
            <p className="text-xs text-slate-500">
              Early screening. Real guidance.
            </p>
          </div>
        </Link>

        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
        >
          <HiArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    </header>
  );
}

function ArticlesHero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60rem_60rem_at_20%_10%,#e2e8f0_10%,transparent_40%),radial-gradient(80rem_60rem_at_80%_10%,#f1f5f9_10%,transparent_40%)]" />
      <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:py-20 lg:px-6">
        <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
          Mental Health <span className="text-slate-500">Articles</span>
        </h1>
        <p className="mt-4 mx-auto max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Evidence-based information, practical tips, and guidance to help you understand 
          and manage anxiety. All articles are written with care and reviewed for accuracy.
        </p>
      </div>
    </section>
  );
}

function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-lg font-semibold leading-snug">
          {article.title}
        </h3>
        <HiBookOpen className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" />
      </div>
      
      <p className="mt-3 line-clamp-3 text-sm text-slate-600 leading-relaxed">
        {article.excerpt}
      </p>
      
      <div className="mt-4 flex items-center gap-4 text-xs text-slate-500">
        <div className="flex items-center gap-1">
          <HiClock className="h-3.5 w-3.5" />
          {article.readTime}
        </div>
        <div className="flex items-center gap-1">
          <HiTag className="h-3.5 w-3.5" />
          {article.tags.length} topics
        </div>
      </div>
      
      <div className="mt-4 flex flex-wrap gap-2">
        {article.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-slate-200 px-2.5 py-1 text-xs text-slate-600"
          >
            {tag}
          </span>
        ))}
      </div>
      
      <Link
        href={article.href}
        className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-slate-800 hover:text-slate-900"
      >
        Read article{" "}
        <HiArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
      </Link>
    </article>
  );
}

function ArticlesFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-grid h-8 w-8 place-items-center rounded-xl bg-slate-900 text-white">
              <MdPsychology className="h-4 w-4" />
            </span>
            <span className="text-sm font-semibold">CalmCheck</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-slate-600">
            <Link href="/" className="hover:text-slate-900">Home</Link>
            <Link href="/about" className="hover:text-slate-900">About</Link>
            <Link href="/assessment" className="hover:text-slate-900">Assessment</Link>
          </div>
        </div>
        <div className="mt-6 border-t border-slate-200 pt-6 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} CalmCheck. Educational content only - not medical advice.</p>
        </div>
      </div>
    </footer>
  );
}
