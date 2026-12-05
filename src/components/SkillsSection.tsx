"use client";

import { useState } from "react";
import { SKILL_GROUPS } from "@/data/portfolio";

const SKILL_NOTES: Record<string, string> = {
  "C++ & Data Structures":
    "My primary language for algorithmic problem solving, memory intuition, and competitive programming.",
  "Python Programming":
    "Go-to language for scripting, data pipelines, and building AI agent prototypes.",
  "Git & GitHub":
    "Version control, branching workflows, and shipping open-source repositories.",
  "HTML, CSS & Tailwind":
    "Building clean, responsive interfaces and dark-mode developer experiences.",
  "Next.js & TypeScript Basics":
    "Learning full-stack React patterns and type-safe web engineering.",
  "Problem Solving & Logic":
    "Daily practice breaking down problems into clean time & space complexities.",
  "NumPy & Pandas":
    "Core numerical computing and tabular data manipulation for data science.",
  "Scikit-Learn & Classical ML":
    "Supervised/unsupervised learning, evaluation metrics, and feature engineering.",
  "PyTorch & Deep Learning":
    "Neural networks, backpropagation, and modern deep learning architectures.",
  "LangGraph & Multi-Agent AI":
    "Orchestrating stateful, deterministic multi-agent workflows and tool use.",
  "Vector Databases & RAG":
    "Semantic search, embeddings, and grounded retrieval-augmented generation.",
  "SQL & Data Analytics":
    "Querying relational databases, window functions, and analytical reporting.",
  "Operating Systems & DBMS":
    "Core CS fundamentals for systems engineering and GATE CSE/DA.",
  "Computer Networks":
    "Protocols, distributed communication, and network security foundations.",
  "Probability, Stats & Linear Algebra":
    "Mathematical backbone behind machine learning, optimization, and GATE DA.",
  "FastAPI / Flask Backends":
    "Serving ML models and agentic workflows behind clean REST APIs.",
  "Docker & Cloud Deployment":
    "Containerizing services and deploying reproducible applications.",
  "System Design":
    "Architecting scalable, fault-tolerant software and AI systems.",
};

type FilterTab = "All" | "Active Foundations" | "Learning Next";

export default function SkillsSection() {
  const [filter, setFilter] = useState<FilterTab>("All");
  const [selectedSkill, setSelectedSkill] = useState<string>(
    "C++ & Data Structures"
  );

  const visibleGroups =
    filter === "All"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.badge === filter);

  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-20">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            Skills &amp; Learning Path
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
            What I&apos;m Learning &amp; Aiming to Master
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
            Click any skill chip to inspect how it fits into my 1st-year CSE
            foundations and future AI/ML engineering goals.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(["All", "Active Foundations", "Learning Next"] as FilterTab[]).map(
            (tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                  filter === tab
                    ? "border border-cyan-400/50 bg-cyan-500/15 text-cyan-300"
                    : "border border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                }`}
              >
                {tab}
              </button>
            )
          )}
        </div>
      </div>

      {/* Selected Skill Inspector Bar */}
      <div className="mt-8 rounded-2xl border border-cyan-500/25 bg-cyan-500/5 px-5 py-4 transition-all">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono text-xs font-semibold text-cyan-300">
            {selectedSkill}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
            Skill Context
          </span>
        </div>
        <p className="mt-1.5 text-sm text-slate-300">
          {SKILL_NOTES[selectedSkill] ??
            "Part of my computer science and AI/ML engineering learning journey."}
        </p>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {visibleGroups.map((group) => {
          const isCurrent = group.badge === "Active Foundations";
          return (
            <div
              key={group.title}
              className="rounded-2xl border border-slate-800/90 bg-slate-900/40 p-6 transition duration-300 hover:border-slate-700"
            >
              <span
                className={`inline-block rounded-full px-3 py-1 font-mono text-[11px] font-medium ${
                  isCurrent
                    ? "border border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                    : "border border-amber-500/30 bg-amber-500/10 text-amber-300"
                }`}
              >
                {group.badge}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-slate-100">
                {group.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {group.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((skill) => {
                  const isSelected = selectedSkill === skill;
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => setSelectedSkill(skill)}
                      className={`rounded-lg border px-3 py-1.5 text-left text-xs transition ${
                        isSelected
                          ? "border-cyan-400/60 bg-cyan-500/15 text-cyan-200 shadow-sm shadow-cyan-500/20"
                          : "border-slate-800 bg-[#080b12] text-slate-300 hover:border-slate-700 hover:text-white"
                      }`}
                    >
                      {skill}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
