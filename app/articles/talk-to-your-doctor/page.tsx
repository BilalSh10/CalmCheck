"use client";

import React from "react";
import Link from "next/link";
import { HiArrowLeft, HiClock, HiTag, HiCheckCircle } from "react-icons/hi";
import { MdPsychology } from "react-icons/md";

export default function TalkToYourDoctorPage() {
  return (
    <div className="min-h-dvh bg-gradient-to-b from-slate-50 to-white text-slate-900">
      <ArticleHeader />
      <main className="mx-auto max-w-4xl px-4 py-8 lg:px-6">
        <article className="prose prose-slate max-w-none">
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-4 text-sm text-slate-600">
              <div className="flex items-center gap-1">
                <HiClock className="h-4 w-4" />
                6 min read
              </div>
              <div className="flex items-center gap-2">
                <HiTag className="h-4 w-4" />
                <span className="rounded-full border border-slate-200 px-2 py-1 text-xs">Care</span>
                <span className="rounded-full border border-slate-200 px-2 py-1 text-xs">Checklist</span>
              </div>
            </div>
            <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              How to talk to your doctor about anxiety
            </h1>
          </div>

          <div className="space-y-6 text-slate-700 leading-relaxed">
            <p className="text-lg">
              Discussing mental health with your doctor can feel daunting, but it's an important step toward getting 
              the support you need. Here's how to prepare for and navigate that conversation.
            </p>

            <h2 className="text-2xl font-semibold text-slate-900 mt-8">Before Your Appointment</h2>
            <div className="bg-slate-50 rounded-xl p-6">
              <h3 className="font-semibold mb-3">Track your symptoms:</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <HiCheckCircle className="h-4 w-4 mt-0.5 text-emerald-600" />
                  When do you feel most anxious? (time of day, situations)
                </li>
                <li className="flex items-start gap-2">
                  <HiCheckCircle className="h-4 w-4 mt-0.5 text-emerald-600" />
                  Physical symptoms you've noticed
                </li>
                <li className="flex items-start gap-2">
                  <HiCheckCircle className="h-4 w-4 mt-0.5 text-emerald-600" />
                  How anxiety affects your daily life
                </li>
                <li className="flex items-start gap-2">
                  <HiCheckCircle className="h-4 w-4 mt-0.5 text-emerald-600" />
                  What triggers seem to make it worse
                </li>
                <li className="flex items-start gap-2">
                  <HiCheckCircle className="h-4 w-4 mt-0.5 text-emerald-600" />
                  Any coping strategies you've tried
                </li>
              </ul>
            </div>

            <h2 className="text-2xl font-semibold text-slate-900 mt-8">What to Share</h2>
            <div className="space-y-4">
              <div className="border-l-4 border-blue-300 pl-4">
                <h3 className="font-semibold">Be specific about symptoms</h3>
                <p className="text-sm">Instead of "I feel anxious," try "I have racing thoughts and my heart pounds when I'm in crowded places."</p>
              </div>
              <div className="border-l-4 border-blue-300 pl-4">
                <h3 className="font-semibold">Mention the impact</h3>
                <p className="text-sm">Explain how anxiety affects work, relationships, sleep, or daily activities.</p>
              </div>
              <div className="border-l-4 border-blue-300 pl-4">
                <h3 className="font-semibold">Share your timeline</h3>
                <p className="text-sm">When did symptoms start? Have they gotten worse? Any recent changes?</p>
              </div>
              <div className="border-l-4 border-blue-300 pl-4">
                <h3 className="font-semibold">Discuss family history</h3>
                <p className="text-sm">Mental health conditions can run in families - this information helps your doctor.</p>
              </div>
            </div>

            <h2 className="text-2xl font-semibold text-slate-900 mt-8">Questions to Ask Your Doctor</h2>
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6">
              <ul className="space-y-3 text-sm text-emerald-800">
                <li>• "Could my symptoms be related to anxiety or another condition?"</li>
                <li>• "What treatment options do you recommend for me?"</li>
                <li>• "Should I see a mental health specialist?"</li>
                <li>• "Are there lifestyle changes that might help?"</li>
                <li>• "How will we track if treatment is working?"</li>
                <li>• "What should I do if symptoms get worse?"</li>
                <li>• "Are there any side effects I should know about?"</li>
              </ul>
            </div>

            <h2 className="text-2xl font-semibold text-slate-900 mt-8">Understanding Screening Tools</h2>
            <p>
              Your doctor might use standardized questionnaires like the GAD-7 (Generalized Anxiety Disorder scale) 
              to assess your symptoms. These tools help provide an objective measure of your anxiety levels and 
              track progress over time.
            </p>

            <div className="bg-slate-50 rounded-xl p-6">
              <h3 className="font-semibold mb-3">Common screening questions ask about:</h3>
              <ul className="space-y-1 text-sm">
                <li>• Frequency of worry or nervousness</li>
                <li>• Difficulty controlling worry</li>
                <li>• Restlessness or feeling on edge</li>
                <li>• Fatigue or trouble concentrating</li>
                <li>• Physical symptoms like muscle tension</li>
              </ul>
            </div>

            <h2 className="text-2xl font-semibold text-slate-900 mt-8">What to Expect</h2>
            <div className="space-y-4">
              <p>Your doctor will likely:</p>
              <ul className="space-y-2 text-sm">
                <li>• Ask detailed questions about your symptoms and medical history</li>
                <li>• Rule out physical causes (thyroid issues, medication side effects)</li>
                <li>• Discuss treatment options including therapy and/or medication</li>
                <li>• Provide referrals to mental health professionals if needed</li>
                <li>• Schedule follow-up appointments to monitor progress</li>
              </ul>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mt-8">
              <p className="font-medium text-yellow-900 mb-2">Remember:</p>
              <p className="text-sm text-yellow-800">
                Your doctor is there to help, not judge. Mental health is just as important as physical health, 
                and seeking treatment shows strength and self-care.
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
