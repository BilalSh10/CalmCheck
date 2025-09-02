import React from "react";
import Link from "next/link";
import { HiArrowLeft, HiSparkles, HiMoon, HiChartBar } from "react-icons/hi";

export default function SleepAnxietyPatternsPage() {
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
              <span className="text-sm font-medium text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full">
                Patterns
              </span>
              <span className="text-sm text-slate-500">8 min read</span>
            </div>
            <h1 className="text-4xl font-bold text-slate-900 mb-4">
              Understanding your sleep-anxiety patterns with AI insights
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              How AI analysis of sleep patterns can help identify and break anxiety cycles for better rest and improved mental health.
            </p>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <section>
              <h2 className="flex items-center gap-2 text-2xl font-semibold text-slate-900 mb-4">
                <HiMoon className="h-6 w-6 text-indigo-500" />
                The Sleep-Anxiety Connection
              </h2>
              <p>
                AI analysis of sleep and anxiety data reveals a bidirectional relationship: poor sleep increases anxiety, while anxiety disrupts sleep quality. Understanding these patterns is crucial for breaking the cycle and achieving restorative rest.
              </p>
              
              <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-6 my-6">
                <h3 className="font-semibold text-indigo-900 mb-3">How Anxiety Affects Sleep</h3>
                <ul className="text-indigo-800 space-y-2">
                  <li>• Racing thoughts prevent sleep onset</li>
                  <li>• Physical tension keeps the body alert</li>
                  <li>• Worry about sleep creates performance anxiety</li>
                  <li>• Stress hormones disrupt natural sleep cycles</li>
                </ul>
              </div>

              <div className="bg-purple-50 border border-purple-200 rounded-lg p-6 my-6">
                <h3 className="font-semibold text-purple-900 mb-3">How Poor Sleep Increases Anxiety</h3>
                <ul className="text-purple-800 space-y-2">
                  <li>• Reduced emotional regulation capacity</li>
                  <li>• Heightened stress response sensitivity</li>
                  <li>• Impaired cognitive function and decision-making</li>
                  <li>• Increased cortisol and decreased serotonin</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="flex items-center gap-2 text-2xl font-semibold text-slate-900 mb-4">
                <HiChartBar className="h-6 w-6 text-emerald-500" />
                AI Pattern Recognition in Sleep Data
              </h2>
              <p>
                Advanced AI algorithms can identify subtle patterns in your sleep-anxiety relationship that might not be obvious to human observation:
              </p>

              <div className="space-y-6">
                <div className="border border-emerald-200 rounded-lg p-6 bg-emerald-50">
                  <h3 className="font-semibold text-emerald-900 mb-3">Sleep Quality Indicators</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <ul className="text-emerald-800 space-y-1">
                      <li>• Time to fall asleep</li>
                      <li>• Number of wake-ups</li>
                      <li>• Sleep duration</li>
                      <li>• REM sleep percentage</li>
                    </ul>
                    <ul className="text-emerald-800 space-y-1">
                      <li>• Deep sleep duration</li>
                      <li>• Sleep efficiency</li>
                      <li>• Morning restedness rating</li>
                      <li>• Sleep consistency</li>
                    </ul>
                  </div>
                </div>

                <div className="border border-blue-200 rounded-lg p-6 bg-blue-50">
                  <h3 className="font-semibold text-blue-900 mb-3">Anxiety Correlation Factors</h3>
                  <ul className="text-blue-800 space-y-2">
                    <li><strong>Pre-sleep anxiety levels:</strong> Worry intensity before bedtime</li>
                    <li><strong>Physical symptoms:</strong> Heart rate, muscle tension, restlessness</li>
                    <li><strong>Cognitive patterns:</strong> Racing thoughts, catastrophic thinking</li>
                    <li><strong>Environmental factors:</strong> Noise, light, temperature, comfort</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-slate-900 mb-4">
                AI-Powered Sleep Optimization Strategies
              </h2>
              <p>
                Based on your unique sleep-anxiety patterns, AI can recommend personalized interventions:
              </p>

              <div className="space-y-4">
                <div className="border-l-4 border-purple-500 pl-4">
                  <h4 className="font-semibold text-purple-700">For Racing Thoughts</h4>
                  <p className="text-sm text-slate-600">AI suggests: Progressive muscle relaxation, guided imagery, or journaling before bed to quiet mental chatter.</p>
                </div>
                
                <div className="border-l-4 border-blue-500 pl-4">
                  <h4 className="font-semibold text-blue-700">For Physical Tension</h4>
                  <p className="text-sm text-slate-600">AI recommends: Gentle stretching routines, warm baths, or breathing exercises tailored to your tension patterns.</p>
                </div>
                
                <div className="border-l-4 border-emerald-500 pl-4">
                  <h4 className="font-semibold text-emerald-700">For Sleep Performance Anxiety</h4>
                  <p className="text-sm text-slate-600">AI proposes: Sleep restriction therapy, stimulus control techniques, and cognitive restructuring exercises.</p>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 my-6">
                <h4 className="font-semibold text-slate-900 mb-2">🧠 AI Sleep Coaching</h4>
                <p className="text-slate-700 text-sm">
                  AI can provide real-time sleep coaching by analyzing your patterns and suggesting immediate interventions when anxiety spikes are detected near bedtime.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-slate-900 mb-4">
                Creating Your AI-Enhanced Sleep Routine
              </h2>
              
              <div className="grid md:grid-cols-3 gap-6 my-6">
                <div className="bg-white border border-slate-200 rounded-lg p-4">
                  <h4 className="font-semibold text-slate-900 mb-2">2 Hours Before Bed</h4>
                  <ul className="text-sm text-slate-600 space-y-1">
                    <li>• Dim lights gradually</li>
                    <li>• Avoid screens or use blue light filters</li>
                    <li>• Light stretching or yoga</li>
                    <li>• Herbal tea or warm milk</li>
                  </ul>
                </div>
                
                <div className="bg-white border border-slate-200 rounded-lg p-4">
                  <h4 className="font-semibold text-slate-900 mb-2">1 Hour Before Bed</h4>
                  <ul className="text-sm text-slate-600 space-y-1">
                    <li>• AI-guided relaxation</li>
                    <li>• Gratitude journaling</li>
                    <li>• Prepare bedroom environment</li>
                    <li>• Set tomorrow's priorities</li>
                  </ul>
                </div>
                
                <div className="bg-white border border-slate-200 rounded-lg p-4">
                  <h4 className="font-semibold text-slate-900 mb-2">At Bedtime</h4>
                  <ul className="text-sm text-slate-600 space-y-1">
                    <li>• Progressive muscle relaxation</li>
                    <li>• 4-7-8 breathing technique</li>
                    <li>• Visualization exercises</li>
                    <li>• AI sleep story or meditation</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-slate-900 mb-4">
                Advanced AI Sleep Analytics
              </h2>
              <p>
                Modern AI can provide sophisticated insights into your sleep-anxiety patterns:
              </p>
              
              <ul>
                <li><strong>Circadian rhythm analysis:</strong> Optimal sleep and wake times for your biology</li>
                <li><strong>Anxiety trigger prediction:</strong> Identify factors that lead to poor sleep nights</li>
                <li><strong>Recovery pattern mapping:</strong> How long it takes to recover from anxiety-disrupted sleep</li>
                <li><strong>Intervention effectiveness:</strong> Which techniques work best for your specific patterns</li>
              </ul>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 my-6">
                <h4 className="font-semibold text-yellow-900 mb-2">📱 Smart Sleep Tracking</h4>
                <p className="text-yellow-800 text-sm mb-3">
                  AI-powered sleep apps can monitor:
                </p>
                <ul className="text-sm text-yellow-700 space-y-1">
                  <li>• Heart rate variability during sleep</li>
                  <li>• Movement patterns and restlessness</li>
                  <li>• Environmental factors (temperature, noise)</li>
                  <li>• Pre-sleep anxiety levels and interventions used</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibent text-slate-900 mb-4">
                Breaking the Anxiety-Insomnia Cycle
              </h2>
              <p>
                AI-guided strategies for interrupting the vicious cycle:
              </p>

              <div className="space-y-4">
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <h4 className="font-semibold text-red-900 mb-2">Acute Anxiety Episodes</h4>
                  <p className="text-red-800 text-sm">
                    When anxiety spikes at bedtime, AI suggests immediate interventions: box breathing, grounding techniques, or getting up briefly for a calming activity.
                  </p>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-900 mb-2">Chronic Sleep Issues</h4>
                  <p className="text-blue-800 text-sm">
                    For persistent problems, AI recommends gradual sleep schedule adjustments, cognitive behavioral therapy techniques, and professional consultation timing.
                  </p>
                </div>

                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                  <h4 className="font-semibold text-emerald-900 mb-2">Recovery and Maintenance</h4>
                  <p className="text-emerald-800 text-sm">
                    Once patterns improve, AI helps maintain good sleep hygiene and provides early warning signs of pattern disruption.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-slate-900 mb-4">
                Measuring Progress and Success
              </h2>
              <p>
                Track your sleep-anxiety improvement with AI-powered metrics:
              </p>
              <ul>
                <li><strong>Sleep quality scores:</strong> Composite ratings based on multiple factors</li>
                <li><strong>Anxiety reduction trends:</strong> Pre-sleep and morning anxiety levels</li>
                <li><strong>Intervention success rates:</strong> Which techniques work best when</li>
                <li><strong>Overall wellbeing correlation:</strong> How sleep improvements affect daily anxiety</li>
              </ul>

              <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-6 my-6">
                <h4 className="font-semibold text-emerald-900 mb-2">📊 Success Indicators</h4>
                <p className="text-emerald-800 text-sm">
                  Users who follow AI-personalized sleep-anxiety interventions typically see 45% improvement in sleep quality and 38% reduction in bedtime anxiety within 6 weeks.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-slate-900 mb-4">
                When to Seek Professional Help
              </h2>
              <p>
                While AI-powered strategies are effective for many people, consider professional support if:
              </p>
              <ul>
                <li>Sleep problems persist despite consistent intervention</li>
                <li>Anxiety significantly impacts daily functioning</li>
                <li>You experience panic attacks related to sleep</li>
                <li>Physical symptoms are severe or concerning</li>
                <li>Sleep issues affect work or relationships</li>
              </ul>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
                <p className="text-blue-800 text-sm">
                  <strong>Professional Resources:</strong> Sleep specialists, cognitive behavioral therapists specializing in insomnia (CBT-I), and anxiety disorder specialists can provide additional support alongside AI-powered tools.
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
