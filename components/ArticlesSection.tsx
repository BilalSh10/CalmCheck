"use client";

import React from "react";
import Link from "next/link";
import {
  HiArrowRight,
  HiBookOpen,
} from "react-icons/hi";

type Article = {
  title: string;
  excerpt: string;
  href: string;
  tags: string[];
};

export default function ArticlesSection() {
  // Hardcoded articles
  const articles: Article[] = [
    {
      title: '5 Grounding Techniques for Anxiety Relief',
      excerpt: 'Learn effective grounding techniques to manage anxiety in the moment and regain control.',
      href: '/articles/grounding-techniques',
      tags: ['Anxiety', 'Techniques', 'Self-Help']
    },
    {
      title: 'Managing Morning Anxiety',
      excerpt: 'Start your day right with these strategies to reduce morning anxiety and set a positive tone.',
      href: '/articles/morning-anxiety',
      tags: ['Morning', 'Routine', 'Tips']
    },
    {
      title: 'Understanding Sleep-Anxiety Patterns',
      excerpt: 'How analyzing sleep patterns can help identify and break anxiety cycles for better rest.',
      href: '/articles/sleep-anxiety-patterns',
      tags: ['Sleep', 'Patterns', 'Analysis']
    }
  ];

  return (
    <section className="border-t border-slate-200 bg-slate-50/60 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Helpful Articles
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Explore our collection of articles designed to help you manage anxiety and improve your mental wellbeing.
            </p>
          </div>
          <Link
            href="/articles"
            className="hidden text-sm font-medium text-slate-700 hover:text-slate-900 sm:inline"
          >
            View All
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, index) => (
            <ArticleCard key={`article-${index}`} article={article} />
          ))}
        </div>
        <div className="mt-6 sm:hidden">
          <Link
            href="/articles"
            className="text-sm font-medium text-slate-700 hover:text-slate-900"
          >
            View All →
          </Link>
        </div>
      </div>
    </section>
  );
}

function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-base font-semibold leading-snug">
          {article.title}
        </h3>
        <HiBookOpen className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" />
      </div>
      <p className="mt-2 line-clamp-3 text-sm text-slate-600">
        {article.excerpt}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {article.tags.map((tag, index) => (
          <span
            key={`tag-${index}`}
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
        Read more{" "}
        <HiArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
      </Link>
    </article>
  );
}
