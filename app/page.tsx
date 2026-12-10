import Link from "next/link";
import { posts } from "@/lib/posts";
import SubscribeForm from "./subscribe-form";

export default function Home() {
  return (
    <>
      <section className="hero" id="subscribe">
        <h1>Clean hands, explained simply.</h1>
        <p>
          One short hygiene tip a day — the benefits of hand sanitizer,
          when soap wins, and the habits that keep hands clean. CDC-accurate, no hype.
        </p>
        <SubscribeForm />
        <p className="form-note">Free daily email. Also on TikTok as @palvia.xyz.</p>
      </section>

      <h2>Daily blog</h2>
      <div className="grid">
        {posts.map((p) => (
          <article className="card" key={p.slug}>
            <time dateTime={p.date}>{p.date}</time>
            <h3><Link href={`/blog/${p.slug}`}>{p.title}</Link></h3>
            <p>{p.description}</p>
          </article>
        ))}
      </div>
    </>
  );
}
