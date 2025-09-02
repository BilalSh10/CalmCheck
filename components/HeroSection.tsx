"use client";

import React from "react";
import Link from "next/link";
import {
  HiArrowRight,
  HiShieldCheck,
  HiBookOpen,
} from "react-icons/hi";

export default function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60rem_60rem_at_20%_10%,#e2e8f0_10%,transparent_40%),radial-gradient(80rem_60rem_at_80%_10%,#f1f5f9_10%,transparent_40%)]" />
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 sm:py-20 lg:grid-cols-2 lg:px-6 lg:py-24">
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-1 text-xs text-slate-600">
            <HiShieldCheck className="h-4 w-4" />
            Trusted by thousands
          </div>
          <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
            Take control of your {" "}
            <span className="text-slate-500">mental wellbeing</span>
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Discover personalized tools and resources to manage anxiety and stress with
            <span className="font-semibold"> CalmCheck</span>, your mental health companion.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/assessment"
              className="group inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-slate-800"
            >
              Get Started{" "}
              <HiArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-800 hover:bg-slate-50"
            >
              Learn more
            </Link>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            Your data is always private and secure
          </p>
        </div>
        <div className="relative">
          <div className="mx-auto aspect-[4/3] w-full max-w-xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            {/* Placeholder UI preview */}
            <div className="grid h-full grid-rows-[auto,1fr]">
              <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  Anxiety Assessment
                </div>
                <div className="text-xs text-slate-500">Question 1/5</div>
              </div>
              <div className="space-y-4 p-4">
                <div className="rounded-xl border border-slate-200 p-4">
                  <p className="text-sm font-medium text-slate-800">
"How often have you been bothered by feeling nervous, anxious, or on edge?"
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {['Not at all', 'Several days', 'More than half the days', 'Nearly every day'].map((option) => (
                        <button
                          key={option}
                          className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-slate-700 hover:bg-slate-50"
                        >
                          {option}
                        </button>
                      ))}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 p-4">
                  <p className="text-sm font-medium text-slate-800">
"How often have you had trouble relaxing?"
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                  {['Not at all', 'Several days', 'More than half the days', 'Nearly every day'].map((option) => (
                    <button
                      key={option}
                      className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-slate-700 hover:bg-slate-50"
                    >
                      {option}
                    </button>
                  ))}
                </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-xs text-slate-500">1/5</div>
                  <Link href="/about" className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-medium text-white">
                    Learn more <HiArrowRight className="ml-1.5 h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="pointer-events-none absolute -left-6 -top-6 hidden rotate-2 rounded-2xl border border-slate-200 bg-white/90 p-3 shadow-sm md:block">
            <div className="flex items-center gap-2 text-xs text-slate-700">
              <HiBookOpen className="h-4 w-4" /> Developed with clinical expertise
            </div>
          </div>
          <div className="pointer-events-none absolute -bottom-6 -right-6 hidden -rotate-2 rounded-2xl border border-slate-200 bg-white/90 p-3 shadow-sm md:block">
            <div className="flex items-center gap-2 text-xs text-slate-700">
              <HiShieldCheck className="h-4 w-4" /> Your data is always private
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
