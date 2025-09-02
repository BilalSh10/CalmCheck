"use client";

import React, { useState, useEffect } from "react";
import {
  HiSparkles,
  HiHeart,
  HiTrendingUp,
  HiTrendingDown,
  HiLightBulb,
  HiCalendar,
  HiClock,
} from "react-icons/hi";

type MoodEntry = {
  id: string;
  mood: number; // 1-10 scale
  anxiety: number; // 1-10 scale
  energy: number; // 1-10 scale
  timestamp: Date;
  notes?: string;
};

type AIInsight = {
  type: "pattern" | "suggestion" | "encouragement";
  message: string;
  confidence: number;
};

export default function AIMoodTracker() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMood, setCurrentMood] = useState(5);
  const [currentAnxiety, setCurrentAnxiety] = useState(5);
  const [currentEnergy, setCurrentEnergy] = useState(5);
  const [notes, setNotes] = useState("");
  const [moodHistory, setMoodHistory] = useState<MoodEntry[]>([]);
  const [aiInsights, setAiInsights] = useState<AIInsight[]>([]);

  // Load mood history from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("calmcheck-mood-history");
    if (saved) {
      const parsed = JSON.parse(saved);
      setMoodHistory(parsed.map((entry: any) => ({
        ...entry,
        timestamp: new Date(entry.timestamp)
      })));
    }
  }, []);

  // Generate AI insights based on mood patterns
  const generateAIInsights = (history: MoodEntry[]): AIInsight[] => {
    if (history.length < 3) {
      return [{
        type: "encouragement",
        message: "Keep tracking your mood! AI insights will become more accurate as you log more entries.",
        confidence: 0.8
      }];
    }

    const insights: AIInsight[] = [];
    const recent = history.slice(-7); // Last 7 entries
    
    // Analyze anxiety trends
    const anxietyTrend = recent.reduce((acc, entry, index) => {
      if (index === 0) return 0;
      return acc + (entry.anxiety - recent[index - 1].anxiety);
    }, 0);

    if (anxietyTrend > 3) {
      insights.push({
        type: "pattern",
        message: "AI detected increasing anxiety levels over the past week. Consider practicing grounding techniques or speaking with someone.",
        confidence: 0.85
      });
    } else if (anxietyTrend < -3) {
      insights.push({
        type: "encouragement",
        message: "Great progress! Your anxiety levels have been decreasing. Keep up whatever you're doing!",
        confidence: 0.9
      });
    }

    // Analyze time patterns
    const morningEntries = history.filter(entry => entry.timestamp.getHours() < 12);
    const eveningEntries = history.filter(entry => entry.timestamp.getHours() >= 18);
    
    if (morningEntries.length >= 3 && eveningEntries.length >= 3) {
      const avgMorningAnxiety = morningEntries.reduce((sum, entry) => sum + entry.anxiety, 0) / morningEntries.length;
      const avgEveningAnxiety = eveningEntries.reduce((sum, entry) => sum + entry.anxiety, 0) / eveningEntries.length;
      
      if (avgMorningAnxiety > avgEveningAnxiety + 1.5) {
        insights.push({
          type: "suggestion",
          message: "AI noticed higher anxiety in mornings. Try a calming morning routine: deep breathing, gentle stretching, or meditation.",
          confidence: 0.75
        });
      }
    }

    // Energy-mood correlation
    const energyMoodCorrelation = recent.reduce((acc, entry) => {
      return acc + (entry.energy * entry.mood);
    }, 0) / recent.length;

    if (energyMoodCorrelation < 25) {
      insights.push({
        type: "suggestion",
        message: "Low energy seems linked to mood dips. Consider light exercise, proper sleep, or checking with a healthcare provider.",
        confidence: 0.7
      });
    }

    return insights.slice(0, 3); // Return top 3 insights
  };

  const saveMoodEntry = () => {
    const newEntry: MoodEntry = {
      id: Date.now().toString(),
      mood: currentMood,
      anxiety: currentAnxiety,
      energy: currentEnergy,
      timestamp: new Date(),
      notes: notes.trim() || undefined
    };

    const updatedHistory = [...moodHistory, newEntry];
    setMoodHistory(updatedHistory);
    
    // Save to localStorage
    localStorage.setItem("calmcheck-mood-history", JSON.stringify(updatedHistory));
    
    // Generate new AI insights
    const insights = generateAIInsights(updatedHistory);
    setAiInsights(insights);
    
    // Reset form
    setCurrentMood(5);
    setCurrentAnxiety(5);
    setCurrentEnergy(5);
    setNotes("");
  };

  // Generate insights on load
  useEffect(() => {
    if (moodHistory.length > 0) {
      const insights = generateAIInsights(moodHistory);
      setAiInsights(insights);
    }
  }, [moodHistory]);

  const getMoodEmoji = (value: number) => {
    if (value <= 2) return "😢";
    if (value <= 4) return "😕";
    if (value <= 6) return "😐";
    if (value <= 8) return "🙂";
    return "😊";
  };

  const getAnxietyColor = (value: number) => {
    if (value <= 3) return "text-emerald-600";
    if (value <= 6) return "text-yellow-600";
    return "text-red-600";
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-24 right-6 z-50">
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 rounded-full bg-purple-600 px-4 py-2 text-white shadow-lg transition hover:bg-purple-700 hover:scale-105"
        >
          <HiSparkles className="h-4 w-4" />
          <span className="text-sm font-medium">AI Mood Tracker</span>
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-24 right-6 z-50 w-80 max-h-[600px] rounded-2xl border border-slate-200 bg-white shadow-xl flex flex-col">
      <div className="border-b border-slate-200 p-4 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HiSparkles className="h-5 w-5 text-purple-600" />
            <h3 className="font-semibold">AI Mood Tracker</h3>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-center w-6 h-6 rounded-full text-slate-300 hover:text-slate-500 hover:bg-slate-50 transition-colors opacity-70 hover:opacity-100"
            title="Close mood tracker"
          >
            <span className="text-sm">×</span>
          </button>
        </div>
      </div>

      <div className="p-4 space-y-4 overflow-y-auto flex-1">
        {/* Mood Input */}
        <div>
          <label className="block text-sm font-medium mb-2">
            How's your mood? {getMoodEmoji(currentMood)}
          </label>
          <input
            type="range"
            min="1"
            max="10"
            value={currentMood}
            onChange={(e) => setCurrentMood(Number(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>Very Low</span>
            <span>{currentMood}/10</span>
            <span>Very High</span>
          </div>
        </div>

        {/* Anxiety Input */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Anxiety level?
          </label>
          <input
            type="range"
            min="1"
            max="10"
            value={currentAnxiety}
            onChange={(e) => setCurrentAnxiety(Number(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>Very Calm</span>
            <span className={getAnxietyColor(currentAnxiety)}>{currentAnxiety}/10</span>
            <span>Very Anxious</span>
          </div>
        </div>

        {/* Energy Input */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Energy level?
          </label>
          <input
            type="range"
            min="1"
            max="10"
            value={currentEnergy}
            onChange={(e) => setCurrentEnergy(Number(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>Exhausted</span>
            <span>{currentEnergy}/10</span>
            <span>Energized</span>
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Notes (optional)
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="What's affecting your mood today?"
            className="w-full rounded-lg border border-slate-300 p-2 text-sm resize-none"
            rows={2}
          />
        </div>

        <div className="flex-shrink-0">
          <button
            onClick={saveMoodEntry}
            className="w-full rounded-xl bg-purple-600 py-2 text-white font-medium hover:bg-purple-700 transition"
          >
            Save Entry
          </button>
        </div>

        {/* AI Insights */}
        {aiInsights.length > 0 && (
          <div className="border-t border-slate-200 pt-4">
            <h4 className="flex items-center gap-2 text-sm font-medium mb-3">
              <HiLightBulb className="h-4 w-4 text-yellow-500" />
              AI Insights
            </h4>
            <div className="space-y-2">
              {aiInsights.map((insight, index) => (
                <div
                  key={index}
                  className={`rounded-lg p-3 text-xs ${
                    insight.type === "encouragement"
                      ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                      : insight.type === "pattern"
                      ? "bg-blue-50 text-blue-800 border border-blue-200"
                      : "bg-yellow-50 text-yellow-800 border border-yellow-200"
                  }`}
                >
                  <p>{insight.message}</p>
                  <p className="mt-1 text-xs opacity-75">
                    Confidence: {Math.round(insight.confidence * 100)}%
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recent Entries */}
        {moodHistory.length > 0 && (
          <div className="border-t border-slate-200 pt-4">
            <h4 className="flex items-center gap-2 text-sm font-medium mb-3">
              <HiCalendar className="h-4 w-4 text-slate-500" />
              Recent Entries
            </h4>
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {moodHistory.slice(-3).reverse().map((entry) => (
                <div key={entry.id} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span>{getMoodEmoji(entry.mood)}</span>
                    <span>M:{entry.mood} A:{entry.anxiety} E:{entry.energy}</span>
                  </div>
                  <span className="text-slate-500">
                    {entry.timestamp.toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
