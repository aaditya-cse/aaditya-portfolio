import Link from "next/link";
import Navbar from "@/components/Navbar";
import NeuralBackground from "@/components/NeuralBackground";
import HeroTerminal from "@/components/HeroTerminal";
import Reveal from "@/components/Reveal";
import GoalsSection from "@/components/GoalsSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import ContactSection from "@/components/ContactSection";
import { BLOG_POSTS, PROFILE } from "@/data/portfolio";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#06080d] text-slate-100">
      {/* Subtle grid + interactive neural network canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-grid-pattern opacity-50"
      />
      <NeuralBackground />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-40 left-1/2 h-[480px] w-[760px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[130px]"
      />

      <Navbar />

      <main className="relative z-10">
        {/* Hero Section with Interactive CSE/AI Terminal */}
        <section className="mx-auto max-w-6xl px-6 pb-20 pt-16 sm:pt-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1.5 font-mono text-xs text-cyan-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
                <span>{PROFILE.badge}</span>
              </div>

              <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl lg:leading-[1.08]">
                Hi, I&apos;m{" "}
                <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent">
                  {PROFILE.name}
                </span>
                .
              </h1>

              <p className="mt-4 text-lg font-medium text-slate-300 sm:text-2xl">
                {PROFILE.headline}
              </p>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400">
                {PROFILE.bio}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:scale-[1.02] hover:opacity-95"
                >
                  Explore Projects
                </a>
                <a
                  href="#contact"
                  className="rounded-xl border border-slate-700/90 bg-slate-900/70 px-6 py-3 text-sm font-medium text-slate-200 transition hover:border-cyan-500/50 hover:text-cyan-300"
                >
                  Get in Touch
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-slate-800 bg-slate-900/40 px-5 py-3 text-sm font-medium text-slate-300 transition hover:border-slate-700 hover:text-white"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroTerminal />
            </div>
          </div>
        </section>

        {/* About & Education */}
        <Reveal>
          <section id="about" className="mx-auto max-w-6xl px-6 py-16">
            <div className="grid gap-6 rounded-3xl border border-slate-800/80 bg-slate-900/35 p-8 backdrop-blur-sm sm:p-10 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
                  About Me
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
                  Building Strong Fundamentals First
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  I&apos;m currently in my first year of{" "}
                  <span className="font-medium text-slate-100">
                    {PROFILE.education.degree}
                  </span>{" "}
                  at{" "}
                  <span className="font-medium text-slate-100">
                    {PROFILE.education.institution}
                  </span>
                  . My focus right now is mastering core computer science
                  foundations—C++, Data Structures &amp; Algorithms, and
                  Python—while experimenting with real-world multi-agent AI
                  projects.
                </p>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#080b12] p-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    Education
                  </p>
                  <p className="mt-2 text-base font-semibold text-slate-100">
                    {PROFILE.education.degree}
                  </p>
                  <p className="mt-1 text-sm text-cyan-400">
                    {PROFILE.education.institution}
                  </p>
                </div>
                <div className="mt-6 border-t border-slate-800 pt-4">
                  <p className="font-mono text-xs text-slate-400">
                    {PROFILE.education.period}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </Reveal>

        {/* Career Goals (Interactive) */}
        <Reveal delayMs={60}>
          <GoalsSection />
        </Reveal>

        {/* Featured Projects (Interactive Category + Agent Pipeline) */}
        <Reveal delayMs={60}>
          <ProjectsSection />
        </Reveal>

        {/* Skills (Interactive Filter + Skill Context Inspector) */}
        <Reveal delayMs={60}>
          <SkillsSection />
        </Reveal>

        {/* Writing / Blog Section */}
        <Reveal delayMs={60}>
          <section id="writing" className="mx-auto max-w-6xl px-6 py-20">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
                Notes &amp; Articles
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
                Writing &amp; Reflections
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
                Short notes on multi-agent AI architecture, security, and
                learning computer science from the ground up.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {BLOG_POSTS.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-slate-900/40 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:bg-slate-900/75"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
                      <span className="text-cyan-400">{post.tag}</span>
                      <span>
                        {post.date} • {post.readTime}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-semibold leading-snug text-slate-100 transition-colors group-hover:text-cyan-300">
                      {post.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      {post.excerpt}
                    </p>
                  </div>

                  <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-cyan-400">
                    Read article
                    <span className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </Reveal>

        {/* Contact Section */}
        <Reveal delayMs={60}>
          <ContactSection />
        </Reveal>
      </main>

      <footer className="relative z-10 border-t border-slate-800/80 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © 2026 {PROFILE.name}. Built with Next.js &amp; Tailwind CSS.
          </p>
          <div className="flex items-center gap-5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-300"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-300"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="hover:text-slate-300"
            >
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
