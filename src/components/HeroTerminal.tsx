"use client";

import { useState, type FormEvent } from "react";
import { CAREER_GOALS, PROFILE, PROJECTS } from "@/data/portfolio";

interface TerminalEntry {
  command: string;
  lines: string[];
}

const COMMAND_RESPONSES: Record<string, string[]> = {
  help: [
    "Available commands:",
    "  whoami             -> 1st-year B.Tech CSE profile",
    "  goals --list       -> Long-term career targets",
    "  projects --agents  -> Multi-agent AI systems built",
    "  skills --status    -> Active foundations vs. learning next",
    "  contact            -> Email, GitHub & LinkedIn",
    "  clear              -> Clear terminal output",
  ],
  whoami: [
    `name:       ${PROFILE.name}`,
    `status:     1st-Year B.Tech CSE (${PROFILE.education.institution})`,
    "focus:      C++ & DSA foundations + Multi-Agent AI exploration",
    "mindset:    Fundamentals first, building in public",
  ],
  "goals --list": CAREER_GOALS.map(
    (g, idx) => `  [${idx + 1}] ${g.title} — ${g.subtitle}`
  ),
  "projects --agents": PROJECTS.map(
    (p) => `  • ${p.title} (${p.category}) -> ${p.highlights[0]}`
  ),
  "skills --status": [
    "  [ACTIVE]   C++, DSA, Python, Git, HTML/CSS/Tailwind, Next.js",
    "  [LEARNING] PyTorch, Scikit-Learn, LangGraph, RAG, SQL, OS/DBMS",
  ],
  contact: [
    `  email:    ${PROFILE.email}`,
    `  github:   ${PROFILE.github}`,
    `  linkedin: ${PROFILE.linkedin}`,
  ],
};

const QUICK_COMMANDS = [
  "whoami",
  "goals --list",
  "projects --agents",
  "skills --status",
  "clear",
];

export default function HeroTerminal() {
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      command: "whoami",
      lines: COMMAND_RESPONSES.whoami,
    },
  ]);
  const [input, setInput] = useState("");

  const runCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setHistory([]);
      return;
    }

    const aliasMap: Record<string, string> = {
      goals: "goals --list",
      projects: "projects --agents",
      skills: "skills --status",
    };

    const resolved = aliasMap[cmd] ?? cmd;
    const response = COMMAND_RESPONSES[resolved] ?? [
      `command not found: ${cmd}`,
      "Type 'help' to see available commands.",
    ];

    setHistory((prev) => [...prev.slice(-3), { command: rawCmd, lines: response }]);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    runCommand(input);
    setInput("");
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-800/90 bg-[#080c14]/90 shadow-2xl shadow-cyan-950/20 backdrop-blur-xl">
      {/* Terminal Header */}
      <div className="flex items-center justify-between border-b border-slate-800/80 bg-slate-900/70 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-rose-500/80" />
          <span className="h-3 w-3 rounded-full bg-amber-400/80" />
          <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
        </div>
        <span className="font-mono text-[11px] text-slate-400">
          aaditya@cse-lab:~
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-400">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          online
        </span>
      </div>

      {/* Quick Command Pills */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-800/60 bg-slate-950/50 px-4 py-2.5">
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => runCommand(cmd)}
            className="rounded-md border border-slate-800 bg-slate-900/80 px-2.5 py-1 font-mono text-[11px] text-cyan-300 transition hover:border-cyan-500/50 hover:bg-cyan-500/10"
          >
            $ {cmd}
          </button>
        ))}
      </div>

      {/* Terminal Output */}
      <div className="min-h-[210px] space-y-3 p-4 font-mono text-xs leading-relaxed">
        {history.length === 0 ? (
          <p className="text-slate-500">
            Terminal cleared. Click a command above or type &apos;help&apos;.
          </p>
        ) : (
          history.map((entry, idx) => (
            <div key={`${entry.command}-${idx}`} className="space-y-1">
              <div className="flex items-center gap-2 text-slate-200">
                <span className="text-cyan-400">❯</span>
                <span>{entry.command}</span>
              </div>
              <div className="space-y-0.5 pl-4 text-slate-400">
                {entry.lines.map((line, lIdx) => (
                  <p key={lIdx} className="whitespace-pre-wrap break-words">
                    {line}
                  </p>
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Interactive Input */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-slate-800/80 bg-slate-950/70 px-4 py-2.5 font-mono text-xs"
      >
        <span className="text-cyan-400">❯</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type 'help', 'goals', 'projects', or 'skills'..."
          aria-label="Interactive portfolio terminal"
          className="w-full bg-transparent text-slate-100 placeholder-slate-500 outline-none"
        />
        <button
          type="submit"
          className="rounded border border-slate-700 bg-slate-800/80 px-2 py-0.5 text-[10px] text-slate-300 transition hover:border-cyan-500/50 hover:text-cyan-300"
        >
          Run
        </button>
      </form>
    </div>
  );
}
