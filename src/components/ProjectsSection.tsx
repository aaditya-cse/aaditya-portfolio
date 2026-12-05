"use client";

import { useState } from "react";
import { PROJECTS, type Project } from "@/data/portfolio";

const CATEGORIES: Array<"All" | Project["category"]> = [
  "All",
  "AI & Agents",
  "Security & RAG",
];

const AGENT_PIPELINES: Record<string, string[]> = {
  "agentops-bi-studio": [
    "1. Data Ingest",
    "2. Hygiene Audit",
    "3. NumPy AutoML",
    "4. AST Sandbox",
    "5. BI Synthesis",
  ],
  "trusthire-ai": [
    "1. Payload Guard",
    "2. Domain Audit",
    "3. Fraud Scan",
    "4. Vector RAG",
    "5. Risk Report",
  ],
};

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<
    "All" | Project["category"]
  >("All");
  const [expandedPipeline, setExpandedPipeline] = useState<string | null>(
    "agentops-bi-studio"
  );

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-20">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            Featured Work
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
            Projects I&apos;ve Built
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
            Hands-on AI agent and security systems built while learning Python,
            LangGraph, and retrieval architectures. Inspect any agent pipeline
            below.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-200 ${
                  isActive
                    ? "border border-cyan-400/50 bg-cyan-500/15 text-cyan-300 shadow-sm shadow-cyan-500/20"
                    : "border border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {filteredProjects.map((project) => {
          const isPipelineOpen = expandedPipeline === project.id;
          const pipelineSteps = AGENT_PIPELINES[project.id] ?? [];

          return (
            <article
              key={project.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-900/40 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/45 hover:bg-slate-900/75 hover:shadow-xl hover:shadow-cyan-950/25"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] font-medium text-cyan-300">
                    {project.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-semibold text-slate-50 transition-colors group-hover:text-cyan-300">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-300">
                  {project.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="rounded-md border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] text-emerald-300"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>

                {/* Interactive Agent Pipeline Inspector */}
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedPipeline(isPipelineOpen ? null : project.id)
                    }
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-950/70 px-3 py-1.5 font-mono text-[11px] text-cyan-300 transition hover:border-cyan-500/50 hover:bg-cyan-500/10"
                  >
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
                    <span>
                      {isPipelineOpen
                        ? "Hide Agent Pipeline"
                        : "Inspect 5-Agent Pipeline"}
                    </span>
                  </button>

                  {isPipelineOpen && pipelineSteps.length > 0 && (
                    <div className="mt-3 rounded-xl border border-slate-800/90 bg-[#060910] p-3.5">
                      <p className="mb-2.5 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        LangGraph Execution Flow
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {pipelineSteps.map((step, index) => (
                          <div key={step} className="flex items-center gap-1.5">
                            <span className="rounded-md border border-cyan-500/25 bg-cyan-500/10 px-2 py-1 font-mono text-[11px] text-cyan-200">
                              {step}
                            </span>
                            {index < pipelineSteps.length - 1 && (
                              <span className="font-mono text-xs text-slate-600">
                                →
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 border-t border-slate-800/80 pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-md bg-slate-800/80 px-2.5 py-1 text-xs text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-cyan-400 transition hover:text-cyan-300"
                  >
                    <span>View Source on GitHub</span>
                    <svg
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
