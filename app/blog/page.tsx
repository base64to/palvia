import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Clean Hands Blog",
  description: "Daily hygiene and hand sanitizer tips, CDC-accurate. Mirrors the @palvia.xyz TikTok posts.",
};

export default function BlogIndex() {
  return (
    <>
      <div className="wrap"><h1 className="section-title">Daily clean-hands blog</h1>
      <div className="grid">
        {[...posts].reverse().map((p) => (
          <article className="card" key={p.slug}>
            <time dateTime={p.date}>{p.date}</time>
            <h3><Link href={`/blog/${p.slug}`}>{p.title}</Link></h3>
            <p>{p.description}</p>
          </article>
        ))}
      </div></div>
    </>
  );
}
