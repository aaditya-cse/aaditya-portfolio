import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import { BLOG_POSTS, PROFILE } from "@/data/portfolio";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#06080d] text-slate-100">
      <Navbar />

      <main className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
        <Link
          href="/#writing"
          className="inline-flex items-center gap-2 font-mono text-xs text-cyan-400 transition hover:text-cyan-300"
        >
          ← Back to Portfolio
        </Link>

        <div className="mt-8 flex items-center gap-3 font-mono text-xs text-slate-400">
          <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-cyan-300">
            {post.tag}
          </span>
          <span>{post.date}</span>
          <span>•</span>
          <span>{post.readTime}</span>
        </div>

        <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
          {post.title}
        </h1>

        <p className="mt-4 text-sm text-slate-400">
          By <span className="font-medium text-slate-200">{PROFILE.name}</span>{" "}
          — {PROFILE.education.degree}
        </p>

        <article className="mt-10 space-y-6 border-t border-slate-800/80 pt-8 text-base leading-relaxed text-slate-300">
          {post.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </article>
      </main>
    </div>
  );
}
