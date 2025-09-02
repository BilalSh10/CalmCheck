"use client";

import React from "react";
import Link from "next/link";
import { HiArrowLeft, HiClock, HiTag } from "react-icons/hi";
import { MdPsychology } from "react-icons/md";

export default function GroundingTechniquesPage() {
  return (
    <div className="min-h-dvh bg-gradient-to-b from-slate-50 to-white text-slate-900">
      <ArticleHeader />
      <main className="mx-auto max-w-4xl px-4 py-8 lg:px-6">
        <article className="prose prose-slate max-w-none">
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-4 text-sm text-slate-600">
              <div className="flex items-center gap-1">
                <HiClock className="h-4 w-4" />
                4 min read
              </div>
              <div className="flex items-center gap-2">
                <HiTag className="h-4 w-4" />
                <span className="rounded-full border border-slate-200 px-2 py-1 text-xs">Self‑care</span>
                <span className="rounded-full border border-slate-200 px-2 py-1 text-xs">Exercises</span>
              </div>
            </div>
            <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Grounding techniques you can try today
            </h1>
          </div>

          <div className="space-y-6 text-slate-700 leading-relaxed">
            <p className="text-lg">
              Grounding techniques help bring your attention back to the present moment when anxiety feels overwhelming. 
              These simple exercises can be done anywhere and provide immediate relief.
            </p>

            <h2 className="text-2xl font-semibold text-slate-900 mt-8">The 5-4-3-2-1 Technique</h2>
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              <p className="font-medium text-blue-900 mb-3">Use your senses to ground yourself:</p>
              <ul className="space-y-2 text-sm text-blue-800">
                <li><strong>5 things you can see</strong> - Look around and name them</li>
                <li><strong>4 things you can touch</strong> - Feel different textures</li>
                <li><strong>3 things you can hear</strong> - Notice sounds around you</li>
                <li><strong>2 things you can smell</strong> - Take a gentle breath</li>
                <li><strong>1 thing you can taste</strong> - Notice any taste in your mouth</li>
              </ul>
            </div>

            <h2 className="text-2xl font-semibold text-slate-900 mt-8">Box Breathing</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="mb-4">A simple breathing pattern that helps regulate your nervous system:</p>
                <ol className="space-y-2 text-sm">
                  <li><strong>1.</strong> Inhale for 4 counts</li>
                  <li><strong>2.</strong> Hold for 4 counts</li>
                  <li><strong>3.</strong> Exhale for 4 counts</li>
                  <li><strong>4.</strong> Hold empty for 4 counts</li>
                  <li><strong>5.</strong> Repeat 4-6 times</li>
                </ol>
              </div>
              <div className="bg-slate-50 rounded-xl p-6 text-center">
                <div className="w-24 h-24 mx-auto border-2 border-slate-300 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">📦</span>
                </div>
                <p className="text-xs text-slate-600 mt-2">Visualize breathing into a box</p>
              </div>
            </div>

            <h2 className="text-2xl font-semibold text-slate-900 mt-8">Progressive Muscle Relaxation</h2>
            <p>Tense and release different muscle groups to reduce physical tension:</p>
            <div className="bg-slate-50 rounded-xl p-6">
              <ol className="space-y-3 text-sm">
                <li><strong>Start with your toes:</strong> Tense for 5 seconds, then release</li>
                <li><strong>Move to your calves:</strong> Tense and release</li>
                <li><strong>Continue upward:</strong> Thighs, abdomen, hands, arms, shoulders</li>
                <li><strong>Finish with your face:</strong> Scrunch, then relax completely</li>
                <li><strong>Notice the difference</strong> between tension and relaxation</li>
              </ol>
            </div>

            <h2 className="text-2xl font-semibold text-slate-900 mt-8">Quick Grounding Exercises</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="border border-slate-200 rounded-xl p-4">
                <h3 className="font-semibold mb-2">Cold Water</h3>
                <p className="text-sm">Splash cold water on your face or hold an ice cube to activate your dive response.</p>
              </div>
              <div className="border border-slate-200 rounded-xl p-4">
                <h3 className="font-semibold mb-2">Name Categories</h3>
                <p className="text-sm">Name 5 animals, 5 colors, or 5 foods to redirect your focus.</p>
              </div>
              <div className="border border-slate-200 rounded-xl p-4">
                <h3 className="font-semibold mb-2">Gentle Movement</h3>
                <p className="text-sm">Stretch, walk, or do simple yoga poses to release tension.</p>
              </div>
              <div className="border border-slate-200 rounded-xl p-4">
                <h3 className="font-semibold mb-2">Positive Affirmations</h3>
                <p className="text-sm">"This feeling will pass" or "I am safe right now" can help.</p>
              </div>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 mt-8">
              <p className="font-medium text-emerald-900 mb-2">Practice regularly:</p>
              <p className="text-sm text-emerald-800">
                Grounding techniques work best when practiced regularly, not just during anxious moments. 
                Try incorporating one technique into your daily routine.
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
