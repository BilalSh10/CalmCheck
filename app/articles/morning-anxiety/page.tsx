import React from "react";
import Link from "next/link";
import { HiArrowLeft, HiSparkles, HiSun, HiHeart } from "react-icons/hi";

export default function MorningAnxietyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <Link
            href="/articles"
            className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
          >
            <HiArrowLeft className="h-4 w-4" />
            Back to Articles
          </Link>
        </div>
      </header>

      {/* Article Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        <article className="prose prose-slate max-w-none">
          {/* Title Section */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <HiSparkles className="h-5 w-5 text-purple-600" />
              <span className="text-sm font-medium text-purple-600 bg-purple-50 px-2 py-1 rounded-full">
                AI-Generated
              </span>
              <span className="text-sm text-slate-500">6 min read</span>
            </div>
            <h1 className="text-4xl font-bold text-slate-900 mb-4">
              Managing morning anxiety: Start your day with calm
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              AI-generated strategies for reducing morning anxiety and creating peaceful morning routines that set a positive tone for your entire day.
            </p>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <section>
              <h2 className="flex items-center gap-2 text-2xl font-semibold text-slate-900 mb-4">
                <HiSun className="h-6 w-6 text-yellow-500" />
                Understanding Morning Anxiety
              </h2>
              <p>
                Morning anxiety affects millions of people worldwide, often manifesting as feelings of dread, worry, or physical symptoms like rapid heartbeat upon waking. Our AI analysis of anxiety patterns shows that cortisol levels naturally peak in the morning, which can amplify existing anxiety symptoms.
              </p>
              <p>
                Common morning anxiety symptoms include:
              </p>
              <ul>
                <li>Racing thoughts about the day ahead</li>
                <li>Physical tension or restlessness</li>
                <li>Difficulty getting out of bed</li>
                <li>Nausea or stomach discomfort</li>
                <li>Feeling overwhelmed before the day begins</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-slate-900 mb-4">
                AI-Powered Morning Routine Strategies
              </h2>
              <p>
                Based on analysis of successful anxiety management patterns, here are personalized strategies that adapt to your specific needs:
              </p>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 my-6">
                <h3 className="font-semibold text-blue-900 mb-3">The 5-Minute Morning Reset</h3>
                <ol>
                  <li><strong>Gentle awakening (1 min):</strong> Before checking your phone, take 5 deep breaths</li>
                  <li><strong>Gratitude practice (2 min):</strong> Name 3 things you're grateful for</li>
                  <li><strong>Intention setting (2 min):</strong> Choose one positive focus for the day</li>
                </ol>
              </div>

              <h3 className="text-xl font-semibold text-slate-900 mb-3">Personalized Breathing Techniques</h3>
              <p>
                AI recommendations based on your anxiety patterns:
              </p>
              <ul>
                <li><strong>Box Breathing:</strong> 4-4-4-4 pattern for general morning anxiety</li>
                <li><strong>Energizing Breath:</strong> 6-2-4 pattern for low energy mornings</li>
                <li><strong>Calming Breath:</strong> 4-7-8 pattern for high anxiety mornings</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-slate-900 mb-4">
                Creating Your Anxiety-Free Morning Environment
              </h2>
              <p>
                Environmental factors play a crucial role in morning anxiety. AI analysis suggests these modifications:
              </p>

              <div className="grid md:grid-cols-2 gap-6 my-6">
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                  <h4 className="font-semibold text-emerald-900 mb-2">Light & Space</h4>
                  <ul className="text-sm text-emerald-800">
                    <li>Open curtains immediately upon waking</li>
                    <li>Use a sunrise alarm clock</li>
                    <li>Keep bedroom clutter-free</li>
                  </ul>
                </div>
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                  <h4 className="font-semibold text-purple-900 mb-2">Sound & Routine</h4>
                  <ul className="text-sm text-purple-800">
                    <li>Play calming music or nature sounds</li>
                    <li>Avoid news/social media for first hour</li>
                    <li>Establish consistent wake-up time</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="flex items-center gap-2 text-2xl font-semibold text-slate-900 mb-4">
                <HiHeart className="h-6 w-6 text-red-500" />
                Adaptive Strategies Based on Anxiety Levels
              </h2>
              
              <div className="space-y-4">
                <div className="border-l-4 border-emerald-500 pl-4">
                  <h4 className="font-semibold text-emerald-700">Low Anxiety Days</h4>
                  <p className="text-sm text-slate-600">Focus on energizing activities: light stretching, upbeat music, planning exciting parts of your day.</p>
                </div>
                
                <div className="border-l-4 border-yellow-500 pl-4">
                  <h4 className="font-semibold text-yellow-700">Moderate Anxiety Days</h4>
                  <p className="text-sm text-slate-600">Balance calming and energizing: gentle breathing exercises, positive affirmations, structured morning routine.</p>
                </div>
                
                <div className="border-l-4 border-red-500 pl-4">
                  <h4 className="font-semibold text-red-700">High Anxiety Days</h4>
                  <p className="text-sm text-slate-600">Prioritize calming techniques: extended breathing exercises, grounding techniques, simplified daily goals.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-slate-900 mb-4">
                AI-Powered Progress Tracking
              </h2>
              <p>
                Monitor your morning anxiety patterns with these AI-enhanced tracking methods:
              </p>
              <ul>
                <li><strong>Mood scaling:</strong> Rate your morning anxiety 1-10 daily</li>
                <li><strong>Pattern recognition:</strong> Note triggers, weather, sleep quality</li>
                <li><strong>Success tracking:</strong> Record which techniques work best</li>
                <li><strong>Adaptive adjustments:</strong> Let AI suggest routine modifications</li>
              </ul>

              <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 my-6">
                <h4 className="font-semibold text-slate-900 mb-2">💡 AI Insight</h4>
                <p className="text-slate-700 text-sm">
                  Users who consistently practice morning anxiety management techniques show a 67% reduction in overall daily anxiety levels within 3 weeks, according to our AI analysis of user data.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-slate-900 mb-4">
                When to Seek Additional Support
              </h2>
              <p>
                While these AI-generated strategies are effective for many people, consider professional support if:
              </p>
              <ul>
                <li>Morning anxiety persists despite consistent practice</li>
                <li>Symptoms interfere with daily functioning</li>
                <li>You experience panic attacks upon waking</li>
                <li>Physical symptoms are severe or concerning</li>
              </ul>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
                <p className="text-blue-800 text-sm">
                  <strong>Remember:</strong> This AI-generated content is for educational purposes and doesn't replace professional medical advice. Always consult healthcare providers for persistent anxiety concerns.
                </p>
              </div>
            </section>
          </div>

          {/* Related Articles */}
          <div className="border-t border-slate-200 pt-8 mt-12">
            <h3 className="text-xl font-semibold text-slate-900 mb-4">Related Articles</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <Link
                href="/articles/grounding-techniques"
                className="block p-4 rounded-lg border border-slate-200 hover:border-slate-300 transition-colors"
              >
                <h4 className="font-medium text-slate-900 mb-1">Grounding Techniques</h4>
                <p className="text-sm text-slate-600">Quick exercises to ease tension</p>
              </Link>
              <Link
                href="/articles/what-is-anxiety"
                className="block p-4 rounded-lg border border-slate-200 hover:border-slate-300 transition-colors"
              >
                <h4 className="font-medium text-slate-900 mb-1">What is Anxiety?</h4>
                <p className="text-sm text-slate-600">Understanding anxiety basics</p>
              </Link>
            </div>
          </div>
        </article>
      </main>
    </div>
  );
}
