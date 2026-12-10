import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, posts } from "@/lib/posts";
import SubscribeForm from "../../subscribe-form";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    keywords: [post.keyword, "clean hands", "hand hygiene"],
    openGraph: { title: post.title, description: post.description, type: "article", publishedTime: post.date },
  };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  return (
    <article className="post">
      <time dateTime={post.date}>{post.date}</time>
      <h1>{post.title}</h1>
      {post.body.map((para, i) => <p key={i}>{para}</p>)}
      <p><strong>{post.question}</strong></p>
      <p>Watch the 10-second version on <a href="https://www.tiktok.com/@palvia.xyz" target="_blank" rel="noreferrer">TikTok @palvia.xyz</a>.</p>
      <hr />
      <p>Get one clean-hands tip a day:</p>
      <SubscribeForm />
      <p><Link href="/blog">← All posts</Link></p>
    </article>
  );
}
