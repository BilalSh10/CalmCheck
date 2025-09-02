"use client";

import React from "react";
import Link from "next/link";
import { HiArrowLeft, HiClock, HiTag } from "react-icons/hi";
import { MdPsychology } from "react-icons/md";

export default function WhatIsAnxietyPage() {
  return (
    <div className="min-h-dvh bg-gradient-to-b from-slate-50 to-white text-slate-900">
      <ArticleHeader />
      <main className="mx-auto max-w-4xl px-4 py-8 lg:px-6">
        <article className="prose prose-slate max-w-none">
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-4 text-sm text-slate-600">
              <div className="flex items-center gap-1">
                <HiClock className="h-4 w-4" />
                5 min read
              </div>
              <div className="flex items-center gap-2">
                <HiTag className="h-4 w-4" />
                <span className="rounded-full border border-slate-200 px-2 py-1 text-xs">Basics</span>
                <span className="rounded-full border border-slate-200 px-2 py-1 text-xs">Guides</span>
              </div>
            </div>
            <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              What is anxiety? Signs, types, and when to seek help
            </h1>
          </div>

          <div className="space-y-6 text-slate-700 leading-relaxed">
            <p className="text-lg">
              Anxiety is a natural human response to stress or perceived threats. While everyone experiences 
              anxiety occasionally, persistent or overwhelming anxiety can interfere with daily life and wellbeing.
            </p>

            <h2 className="text-2xl font-semibold text-slate-900 mt-8">Common Signs of Anxiety</h2>
            <div className="bg-slate-50 rounded-xl p-6">
              <h3 className="font-semibold mb-3">Physical symptoms:</h3>
              <ul className="space-y-1 text-sm">
                <li>• Rapid heartbeat or palpitations</li>
                <li>• Sweating or trembling</li>
                <li>• Shortness of breath</li>
                <li>• Muscle tension or headaches</li>
                <li>• Fatigue or restlessness</li>
              </ul>
              
              <h3 className="font-semibold mb-3 mt-4">Emotional symptoms:</h3>
              <ul className="space-y-1 text-sm">
                <li>• Persistent worry or fear</li>
                <li>• Feeling overwhelmed or on edge</li>
                <li>• Irritability or mood changes</li>
                <li>• Difficulty concentrating</li>
                <li>• Sleep disturbances</li>
              </ul>
            </div>

            <h2 className="text-2xl font-semibold text-slate-900 mt-8">Types of Anxiety Disorders</h2>
            <div className="space-y-4">
              <div className="border-l-4 border-slate-300 pl-4">
                <h3 className="font-semibold">Generalized Anxiety Disorder (GAD)</h3>
                <p className="text-sm">Excessive worry about everyday activities and events for at least 6 months.</p>
              </div>
              <div className="border-l-4 border-slate-300 pl-4">
                <h3 className="font-semibold">Panic Disorder</h3>
                <p className="text-sm">Recurring panic attacks with intense fear and physical symptoms.</p>
              </div>
              <div className="border-l-4 border-slate-300 pl-4">
                <h3 className="font-semibold">Social Anxiety Disorder</h3>
                <p className="text-sm">Intense fear of social situations and being judged by others.</p>
              </div>
              <div className="border-l-4 border-slate-300 pl-4">
                <h3 className="font-semibold">Specific Phobias</h3>
                <p className="text-sm">Intense fear of specific objects, situations, or activities.</p>
              </div>
            </div>

            <h2 className="text-2xl font-semibold text-slate-900 mt-8">When to Seek Professional Help</h2>
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              <p className="font-medium text-blue-900 mb-3">Consider reaching out to a mental health professional if:</p>
              <ul className="space-y-2 text-sm text-blue-800">
                <li>• Anxiety interferes with work, school, or relationships</li>
                <li>• You avoid activities or places due to anxiety</li>
                <li>• Physical symptoms are concerning or persistent</li>
                <li>• You're using substances to cope with anxiety</li>
                <li>• You have thoughts of self-harm</li>
              </ul>
            </div>

            <h2 className="text-2xl font-semibold text-slate-900 mt-8">Evidence-Based Treatments</h2>
            <p>
              Effective treatments for anxiety include cognitive-behavioral therapy (CBT), exposure therapy, 
              mindfulness-based approaches, and in some cases, medication. Many people benefit from a 
              combination of therapy and lifestyle changes.
            </p>

            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 mt-8">
              <p className="font-medium text-emerald-900 mb-2">Remember:</p>
              <p className="text-sm text-emerald-800">
                Anxiety is treatable, and seeking help is a sign of strength. Start with small steps, 
                and be patient with yourself as you work toward feeling better.
              </p>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-200">
            <div className="flex items-center justify-between">
              <Link
                href="/articles"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-slate-900"
              >
                <HiArrowLeft className="h-4 w-4" />
                Back to Articles
              </Link>
              <Link
                href="/assessment"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
              >
                Take Assessment
              </Link>
            </div>
          </div>
        </article>
      </main>
    </div>
  );
}

function ArticleHeader() {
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
          href="/articles"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
        >
          <HiArrowLeft className="h-4 w-4" />
          Back to Articles
        </Link>
      </div>
    </header>
  );
}
