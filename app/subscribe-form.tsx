"use client";
import { useState } from "react";

export default function SubscribeForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "done") return <p className="form-note">You&apos;re in. Clean hands, explained simply — see you tomorrow.</p>;

  return (
    <form className="subscribe" onSubmit={onSubmit}>
      <input type="email" required placeholder="you@example.com" value={email}
        onChange={(e) => setEmail(e.target.value)} aria-label="Email address" />
      <button type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Subscribing…" : "Subscribe"}
      </button>
      {state === "error" && <p className="form-note">Something went wrong — try again.</p>}
    </form>
  );
}
