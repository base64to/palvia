import Link from "next/link";
import { posts } from "@/lib/posts";
import SubscribeForm from "./subscribe-form";
import { heroPurple, trio, hands } from "@/lib/images";

export default function Home() {
  return (
    <>
      <section className="hero" id="subscribe">
        <p className="eyebrow">PALVIA</p>
        <h1>Clean hands.<br /><span className="gradient">Explained simply.</span></h1>
        <p className="sub">
          One short hygiene tip a day. The benefits of hand sanitizer,
          when soap wins, and the habits that keep hands clean.
        </p>
        <SubscribeForm />
        <img className="hero-img" src={heroPurple} alt="PALVIA pastel purple frosted glass dropper bottle" />
      </section>

      <section className="band-dark">
        <h2>Soap first.<br />Sanitizer when there&apos;s no sink.</h2>
        <p>That&apos;s the whole system. We just explain it, one day at a time — CDC-accurate, no hype.</p>
        <div className="stats">
          <div className="stat"><b>60%+</b><span>alcohol to look for</span></div>
          <div className="stat"><b>10 sec</b><span>per daily video</span></div>
          <div className="stat"><b>1 tip</b><span>every day</span></div>
        </div>
      </section>

      <section className="band-light">
        <h2>Cover everything.<br />Rub until dry.</h2>
        <p>Palms, backs, thumbs, fingertips. The spots everyone misses, covered.</p>
        <img className="band-img" src={trio} alt="PALVIA frosted glass bottles in orange, green and purple" />
      </section>

      <img className="full-img" src={hands} alt="Hands using a purple PALVIA dropper bottle" />
      <div className="wrap">
        <h2 className="section-title">Daily blog</h2>
        <div className="grid">
          {posts.map((p) => (
            <article className="card" key={p.slug}>
              <time dateTime={p.date}>{p.date}</time>
              <h3><Link href={`/blog/${p.slug}`}>{p.title}</Link></h3>
              <p>{p.description}</p>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
