"use client";

import { useState } from "react";
import { CAREER_GOALS } from "@/data/portfolio";

const GOAL_PILLARS: Record<string, string[]> = {
  "IISc Bangalore (M.Tech / Research)": [
    "GATE CSE & GATE DA",
    "AI & Systems Research",
    "Mathematical Foundations",
  ],
  "Intelligence Bureau (IB Tech)": [
    "ACIO-II / Tech Track",
    "Cybersecurity & Systems",
    "National Tech Service",
  ],
  "Product & AI Engineering": [
    "DSA & Core CS",
    "Multi-Agent AI Systems",
    "Production Engineering",
  ],
};

export default function GoalsSection() {
  const [activeGoal, setActiveGoal] = useState<string>(CAREER_GOALS[0].title);

  return (
    <section id="goals" className="mx-auto max-w-6xl px-6 py-20">
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
          Career Direction
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
          Long-Term Career Goals
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
          Select a goal below to see the core pillars guiding my engineering and
          research direction.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {CAREER_GOALS.map((goal) => {
          const isActive = activeGoal === goal.title;
          const pillars = GOAL_PILLARS[goal.title] ?? [];

          return (
            <button
              key={goal.title}
              type="button"
              onClick={() => setActiveGoal(goal.title)}
              className={`flex flex-col justify-between rounded-2xl border p-6 text-left transition-all duration-300 ${
                isActive
                  ? "-translate-y-1 border-cyan-500/60 bg-slate-900/75 shadow-lg shadow-cyan-950/30"
                  : "border-slate-800/90 bg-slate-900/40 hover:border-slate-700 hover:bg-slate-900/60"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block rounded-full border border-slate-700 bg-slate-800/70 px-3 py-1 font-mono text-[11px] text-cyan-300">
                    {goal.tag}
                  </span>
                  {isActive && (
                    <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
                  )}
                </div>

                <h3 className="mt-4 text-lg font-semibold text-slate-50">
                  {goal.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-400">
                  {goal.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {goal.description}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-800/80 pt-4">
                {pillars.map((pillar) => (
                  <span
                    key={pillar}
                    className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition ${
                      isActive
                        ? "border border-cyan-500/30 bg-cyan-500/10 text-cyan-200"
                        : "bg-slate-800/70 text-slate-400"
                    }`}
                  >
                    {pillar}
                  </span>
                ))}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
