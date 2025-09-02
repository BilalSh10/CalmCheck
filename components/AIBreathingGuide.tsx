"use client";

import React, { useState, useEffect } from "react";
import {
  HiPlay,
  HiPause,
  HiSparkles,
  HiHeart,
  HiRefresh,
} from "react-icons/hi";

type BreathingPattern = {
  name: string;
  inhale: number;
  hold: number;
  exhale: number;
  holdEmpty: number;
  description: string;
  aiRecommendation: string;
};

const breathingPatterns: BreathingPattern[] = [
  {
    name: "Box Breathing",
    inhale: 4,
    hold: 4,
    exhale: 4,
    holdEmpty: 4,
    description: "Equal timing for calm focus",
    aiRecommendation: "Perfect for general anxiety and stress relief"
  },
  {
    name: "4-7-8 Technique",
    inhale: 4,
    hold: 7,
    exhale: 8,
    holdEmpty: 0,
    description: "Extended exhale for deep relaxation",
    aiRecommendation: "AI suggests this for sleep issues and panic attacks"
  },
  {
    name: "Energizing Breath",
    inhale: 6,
    hold: 2,
    exhale: 4,
    holdEmpty: 0,
    description: "Longer inhale for energy boost",
    aiRecommendation: "Great for low energy and morning anxiety"
  }
];

export default function AIBreathingGuide() {
  const [isActive, setIsActive] = useState(false);
  const [currentPattern, setCurrentPattern] = useState(0);
  const [phase, setPhase] = useState<"inhale" | "hold" | "exhale" | "holdEmpty">("inhale");
  const [timeLeft, setTimeLeft] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [aiSuggestion, setAiSuggestion] = useState("");

  const pattern = breathingPatterns[currentPattern];

  // AI logic to suggest breathing pattern based on time of day and user state
  useEffect(() => {
    const hour = new Date().getHours();
    let suggestion = "";

    if (hour < 10) {
      suggestion = "AI recommends Energizing Breath for morning clarity and focus.";
      setCurrentPattern(2);
    } else if (hour > 20) {
      suggestion = "AI suggests 4-7-8 Technique to help you wind down for better sleep.";
      setCurrentPattern(1);
    } else {
      suggestion = "AI recommends Box Breathing for balanced stress relief throughout the day.";
      setCurrentPattern(0);
    }

    setAiSuggestion(suggestion);
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      // Move to next phase
      switch (phase) {
        case "inhale":
          if (pattern.hold > 0) {
            setPhase("hold");
            setTimeLeft(pattern.hold);
          } else {
            setPhase("exhale");
            setTimeLeft(pattern.exhale);
          }
          break;
        case "hold":
          setPhase("exhale");
          setTimeLeft(pattern.exhale);
          break;
        case "exhale":
          if (pattern.holdEmpty > 0) {
            setPhase("holdEmpty");
            setTimeLeft(pattern.holdEmpty);
          } else {
            setPhase("inhale");
            setTimeLeft(pattern.inhale);
            setCycle(prev => prev + 1);
          }
          break;
        case "holdEmpty":
          setPhase("inhale");
          setTimeLeft(pattern.inhale);
          setCycle(prev => prev + 1);
          break;
      }
    }

    return () => clearInterval(interval);
  }, [isActive, timeLeft, phase, pattern]);

  const startBreathing = () => {
    setIsActive(true);
    setPhase("inhale");
    setTimeLeft(pattern.inhale);
    setCycle(0);
  };

  const pauseBreathing = () => {
    setIsActive(false);
  };

  const resetBreathing = () => {
    setIsActive(false);
    setPhase("inhale");
    setTimeLeft(0);
    setCycle(0);
  };

  const getPhaseInstruction = () => {
    switch (phase) {
      case "inhale":
        return "Breathe In";
      case "hold":
        return "Hold";
      case "exhale":
        return "Breathe Out";
      case "holdEmpty":
        return "Hold Empty";
      default:
        return "Ready";
    }
  };

  const getPhaseColor = () => {
    switch (phase) {
      case "inhale":
        return "bg-blue-500";
      case "hold":
        return "bg-purple-500";
      case "exhale":
        return "bg-emerald-500";
      case "holdEmpty":
        return "bg-slate-500";
      default:
        return "bg-slate-300";
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="text-center mb-6">
        <div className="flex items-center justify-center gap-2 mb-2">
          <HiSparkles className="h-5 w-5 text-purple-600" />
          <h3 className="text-lg font-semibold">AI Breathing Guide</h3>
        </div>
        <p className="text-sm text-slate-600">{aiSuggestion}</p>
      </div>

      {/* Pattern Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">Choose Pattern:</label>
        <select
          value={currentPattern}
          onChange={(e) => {
            setCurrentPattern(Number(e.target.value));
            resetBreathing();
          }}
          className="w-full rounded-lg border border-slate-300 p-2 text-sm"
        >
          {breathingPatterns.map((pattern, index) => (
            <option key={index} value={index}>
              {pattern.name} - {pattern.description}
            </option>
          ))}
        </select>
        <p className="text-xs text-purple-600 mt-1">{pattern.aiRecommendation}</p>
      </div>

      {/* Breathing Circle */}
      <div className="relative mb-6">
        <div className="flex items-center justify-center h-48">
          <div
            className={`relative rounded-full transition-all duration-1000 ${getPhaseColor()} ${
              isActive && (phase === "inhale" || phase === "hold")
                ? "w-32 h-32"
                : "w-20 h-20"
            }`}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white">
                <div className="text-lg font-bold">{timeLeft || pattern.inhale}</div>
                <div className="text-xs">{getPhaseInstruction()}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pattern Info */}
      <div className="grid grid-cols-4 gap-2 mb-6 text-center text-xs">
        <div className="p-2 rounded bg-blue-50 border border-blue-200">
          <div className="font-medium text-blue-800">Inhale</div>
          <div className="text-blue-600">{pattern.inhale}s</div>
        </div>
        {pattern.hold > 0 && (
          <div className="p-2 rounded bg-purple-50 border border-purple-200">
            <div className="font-medium text-purple-800">Hold</div>
            <div className="text-purple-600">{pattern.hold}s</div>
          </div>
        )}
        <div className="p-2 rounded bg-emerald-50 border border-emerald-200">
          <div className="font-medium text-emerald-800">Exhale</div>
          <div className="text-emerald-600">{pattern.exhale}s</div>
        </div>
        {pattern.holdEmpty > 0 && (
          <div className="p-2 rounded bg-slate-50 border border-slate-200">
            <div className="font-medium text-slate-800">Hold</div>
            <div className="text-slate-600">{pattern.holdEmpty}s</div>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4 mb-4">
        {!isActive ? (
          <button
            onClick={startBreathing}
            className="flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-white font-medium hover:bg-slate-800 transition"
          >
            <HiPlay className="h-4 w-4" />
            Start
          </button>
        ) : (
          <button
            onClick={pauseBreathing}
            className="flex items-center gap-2 rounded-xl bg-slate-600 px-6 py-3 text-white font-medium hover:bg-slate-700 transition"
          >
            <HiPause className="h-4 w-4" />
            Pause
          </button>
        )}
        
        <button
          onClick={resetBreathing}
          className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-700 hover:bg-slate-50 transition"
        >
          <HiRefresh className="h-4 w-4" />
          Reset
        </button>
      </div>

      {/* Stats */}
      {cycle > 0 && (
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 text-sm text-slate-600">
            <HiHeart className="h-4 w-4 text-red-500" />
            <span>Completed {cycle} breathing cycles</span>
          </div>
        </div>
      )}
    </div>
  );
}
