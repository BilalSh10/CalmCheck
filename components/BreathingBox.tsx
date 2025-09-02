"use client";

import { useEffect, useState } from "react";

const phases = [
  { label: "Inhale", seconds: 4 },
  { label: "Hold", seconds: 4 },
  { label: "Exhale", seconds: 4 },
  { label: "Hold", seconds: 4 },
];

export default function BreathingBox() {
  const [phase, setPhase] = useState(0);
  const [remaining, setRemaining] = useState(phases[0].seconds);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      setRemaining((r) => {
        if (r > 1) return r - 1;
        // move to next phase
        setPhase((p) => (p + 1) % phases.length);
        return phases[(phase + 1) % phases.length].seconds;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [running, phase]);

  const current = phases[phase];

  return (
    <div className="grid gap-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-700">
          Phase: <strong>{current.label}</strong>
        </span>
        <span className="text-2xl font-semibold tabular-nums">
          {remaining}s
        </span>
      </div>
      <div className="h-40 rounded-2xl border grid place-items-center">
        <div
          className={`transition-all duration-700 ease-in-out rounded-xl`}
          style={{
            width:
              current.label === "Inhale"
                ? "80%"
                : current.label === "Exhale"
                ? "40%"
                : "60%",
            height:
              current.label === "Inhale"
                ? "80%"
                : current.label === "Exhale"
                ? "40%"
                : "60%",
            background: "rgba(59,130,246,0.15)",
            outline: "2px solid rgba(59,130,246,0.35)",
          }}
        />
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => setRunning((r) => !r)}
          className="rounded-lg bg-blue-600 px-4 py-2 text-white font-medium hover:bg-blue-700"
        >
          {running ? "Pause" : "Start"}
        </button>
        <button
          onClick={() => {
            setRunning(false);
            setPhase(0);
            setRemaining(phases[0].seconds);
          }}
          className="rounded-lg border px-4 py-2 font-medium"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
