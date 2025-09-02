"use client";

import { useState } from "react";

const steps = [
  { label: "5 things you can see" },
  { label: "4 things you can feel" },
  { label: "3 things you can hear" },
  { label: "2 things you can smell" },
  { label: "1 thing you can taste" },
];

export default function GroundingCheck() {
  const [i, setI] = useState(0);
  const [notes, setNotes] = useState<string[]>(Array(5).fill(""));

  return (
    <div className="grid gap-3">
      <p className="text-sm text-gray-700">{steps[i].label}</p>
      <textarea
        className="w-full rounded-xl border p-3 text-sm"
        rows={3}
        placeholder="Write a few words..."
        value={notes[i]}
        onChange={(e) => {
          const next = [...notes];
          next[i] = e.target.value;
          setNotes(next);
        }}
      />
      <div className="flex items-center justify-between">
        <button
          onClick={() => setI(Math.max(0, i - 1))}
          className="rounded-lg border px-4 py-2 font-medium disabled:opacity-50"
          disabled={i === 0}
        >
          Back
        </button>
        <button
          onClick={() => setI(Math.min(steps.length - 1, i + 1))}
          className="rounded-lg bg-blue-600 px-4 py-2 text-white font-medium hover:bg-blue-700 disabled:opacity-50"
          disabled={i === steps.length - 1}
        >
          Next
        </button>
      </div>
    </div>
  );
}
