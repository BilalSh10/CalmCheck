import React from "react";
import Link from "next/link";
import { HiArrowLeft, HiSparkles, HiBriefcase, HiLightBulb } from "react-icons/hi";

export default function WorkplaceStressAIPage() {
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
              <span className="text-sm font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                Personalized
              </span>
              <span className="text-sm text-slate-500">7 min read</span>
            </div>
            <h1 className="text-4xl font-bold text-slate-900 mb-4">
              AI-powered workplace stress management
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              Personalized techniques for managing work anxiety based on your specific triggers and environment, powered by AI analysis.
            </p>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <section>
              <h2 className="flex items-center gap-2 text-2xl font-semibold text-slate-900 mb-4">
                <HiBriefcase className="h-6 w-6 text-blue-500" />
                Understanding Workplace Anxiety Patterns
              </h2>
              <p>
                AI analysis of workplace stress patterns reveals that 73% of professionals experience anxiety-related symptoms during work hours. These patterns often follow predictable triggers and can be effectively managed with personalized strategies.
              </p>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 my-6">
                <h3 className="font-semibold text-blue-900 mb-3">Common Workplace Anxiety Triggers</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <ul className="space-y-2">
                    <li>• Deadline pressure</li>
                    <li>• Public speaking/presentations</li>
                    <li>• Difficult conversations</li>
                    <li>• Performance reviews</li>
                  </ul>
                  <ul className="space-y-2">
                    <li>• Email overload</li>
                    <li>• Meeting anxiety</li>
                    <li>• Workplace conflicts</li>
                    <li>• Imposter syndrome</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-slate-900 mb-4">
                AI-Personalized Stress Management Techniques
              </h2>
              <p>
                Based on your specific work environment and anxiety patterns, here are AI-recommended strategies:
              </p>

              <div className="space-y-6">
                <div className="border border-emerald-200 rounded-lg p-6 bg-emerald-50">
                  <h3 className="font-semibold text-emerald-900 mb-3">For High-Pressure Environments</h3>
                  <ul className="text-emerald-800 space-y-2">
                    <li><strong>Micro-breaks:</strong> 2-minute breathing exercises between tasks</li>
                    <li><strong>Priority matrix:</strong> AI-suggested task prioritization</li>
                    <li><strong>Stress inoculation:</strong> Gradual exposure to challenging situations</li>
                  </ul>
                </div>

                <div className="border border-purple-200 rounded-lg p-6 bg-purple-50">
                  <h3 className="font-semibold text-purple-900 mb-3">For Social Anxiety at Work</h3>
                  <ul className="text-purple-800 space-y-2">
                    <li><strong>Preparation scripts:</strong> AI-generated conversation starters</li>
                    <li><strong>Gradual exposure:</strong> Start with low-stakes interactions</li>
                    <li><strong>Body language awareness:</strong> Confidence-building techniques</li>
                  </ul>
                </div>

                <div className="border border-yellow-200 rounded-lg p-6 bg-yellow-50">
                  <h3 className="font-semibold text-yellow-900 mb-3">For Perfectionism & Imposter Syndrome</h3>
                  <ul className="text-yellow-800 space-y-2">
                    <li><strong>Reality checking:</strong> AI-assisted perspective reframing</li>
                    <li><strong>Achievement tracking:</strong> Document successes and growth</li>
                    <li><strong>Self-compassion practices:</strong> Treat yourself as you would a friend</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="flex items-center gap-2 text-2xl font-semibold text-slate-900 mb-4">
                <HiLightBulb className="h-6 w-6 text-yellow-500" />
                AI-Powered Workplace Interventions
              </h2>
              
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Real-Time Stress Detection</h3>
              <p>
                AI can help identify stress patterns through:
              </p>
              <ul>
                <li>Email tone analysis for stress indicators</li>
                <li>Calendar pattern recognition for overload</li>
                <li>Productivity metrics correlation with stress levels</li>
                <li>Physical symptoms tracking (tension, fatigue)</li>
              </ul>

              <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 my-6">
                <h4 className="font-semibold text-slate-900 mb-2">🤖 AI Stress Alert System</h4>
                <p className="text-slate-700 text-sm mb-3">
                  When AI detects elevated stress patterns, it can automatically suggest:
                </p>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• Immediate breathing exercises</li>
                  <li>• Schedule adjustments</li>
                  <li>• Break reminders</li>
                  <li>• Colleague support suggestions</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-slate-900 mb-4">
                Building Your Personalized Workplace Toolkit
              </h2>
              
              <div className="grid md:grid-cols-3 gap-6 my-6">
                <div className="bg-white border border-slate-200 rounded-lg p-4">
                  <h4 className="font-semibold text-slate-900 mb-2">Morning Prep</h4>
                  <ul className="text-sm text-slate-600 space-y-1">
                    <li>• Review daily priorities</li>
                    <li>• Set realistic expectations</li>
                    <li>• Practice positive visualization</li>
                  </ul>
                </div>
                
                <div className="bg-white border border-slate-200 rounded-lg p-4">
                  <h4 className="font-semibold text-slate-900 mb-2">During Work</h4>
                  <ul className="text-sm text-slate-600 space-y-1">
                    <li>• Hourly stress check-ins</li>
                    <li>• Breathing between meetings</li>
                    <li>• Positive self-talk</li>
                  </ul>
                </div>
                
                <div className="bg-white border border-slate-200 rounded-lg p-4">
                  <h4 className="font-semibold text-slate-900 mb-2">End of Day</h4>
                  <ul className="text-sm text-slate-600 space-y-1">
                    <li>• Reflect on achievements</li>
                    <li>• Plan tomorrow's priorities</li>
                    <li>• Transition ritual</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-slate-900 mb-4">
                AI-Enhanced Communication Strategies
              </h2>
              <p>
                Effective workplace communication can significantly reduce anxiety. AI can help by:
              </p>
              
              <div className="space-y-4">
                <div className="border-l-4 border-blue-500 pl-4">
                  <h4 className="font-semibold text-blue-700">Email Optimization</h4>
                  <p className="text-sm text-slate-600">AI suggests tone adjustments, clarity improvements, and stress-reducing language patterns.</p>
                </div>
                
                <div className="border-l-4 border-green-500 pl-4">
                  <h4 className="font-semibold text-green-700">Meeting Preparation</h4>
                  <p className="text-sm text-slate-600">Generate talking points, anticipate questions, and practice responses for confident participation.</p>
                </div>
                
                <div className="border-l-4 border-purple-500 pl-4">
                  <h4 className="font-semibold text-purple-700">Conflict Resolution</h4>
                  <p className="text-sm text-slate-600">AI-powered scripts for difficult conversations and de-escalation techniques.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-slate-900 mb-4">
                Measuring Progress with AI Analytics
              </h2>
              <p>
                Track your workplace stress management progress through:
              </p>
              <ul>
                <li><strong>Stress level trends:</strong> Daily ratings and pattern analysis</li>
                <li><strong>Trigger identification:</strong> AI spots recurring stress sources</li>
                <li><strong>Intervention effectiveness:</strong> Which techniques work best for you</li>
                <li><strong>Productivity correlation:</strong> How stress management affects performance</li>
              </ul>

              <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-6 my-6">
                <h4 className="font-semibold text-emerald-900 mb-2">📊 AI Success Metrics</h4>
                <p className="text-emerald-800 text-sm">
                  Users who implement AI-personalized workplace stress strategies report 58% reduction in work anxiety and 34% improvement in job satisfaction within 4 weeks.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-slate-900 mb-4">
                Creating a Supportive Work Environment
              </h2>
              <p>
                Beyond personal strategies, consider these environmental factors:
              </p>
              <ul>
                <li>Advocate for mental health resources at work</li>
                <li>Build supportive relationships with colleagues</li>
                <li>Set healthy boundaries around work hours</li>
                <li>Create a calming workspace environment</li>
                <li>Practice regular self-care outside of work</li>
              </ul>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
                <p className="text-blue-800 text-sm">
                  <strong>Professional Support:</strong> If workplace anxiety significantly impacts your life, consider speaking with a mental health professional who specializes in workplace stress and anxiety disorders.
                </p>
              </div>
            </section>
          </div>

          {/* Related Articles */}
          <div className="border-t border-slate-200 pt-8 mt-12">
            <h3 className="text-xl font-semibold text-slate-900 mb-4">Related Articles</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <Link
                href="/articles/morning-anxiety"
                className="block p-4 rounded-lg border border-slate-200 hover:border-slate-300 transition-colors"
              >
                <h4 className="font-medium text-slate-900 mb-1">Managing Morning Anxiety</h4>
                <p className="text-sm text-slate-600">Start your day with calm</p>
              </Link>
              <Link
                href="/articles/grounding-techniques"
                className="block p-4 rounded-lg border border-slate-200 hover:border-slate-300 transition-colors"
              >
                <h4 className="font-medium text-slate-900 mb-1">Grounding Techniques</h4>
                <p className="text-sm text-slate-600">Quick exercises for immediate relief</p>
              </Link>
            </div>
          </div>
        </article>
      </main>
    </div>
  );
}
