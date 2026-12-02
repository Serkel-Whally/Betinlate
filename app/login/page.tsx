"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [message, setMessage] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Account sign-in is not connected yet. Your details have not been sent or stored.");
  }
  return <main className="workspace">
    <header className="workspace-top"><Link className="brand" href="/"><span className="brand-mark"><span>B</span></span><span>bet<span className="brand-accent">shelf</span></span></Link><Link className="back-link" href="/">← Back to marketplace</Link></header>
    <section className="login-shell"><div className="login-card">
      <div className="workspace-kicker">WELCOME BACK</div><h1>Good to see you.</h1><p>Sign in to manage your purchases or continue building your provider profile.</p>
      <form onSubmit={submit}>
        <div className="field"><label htmlFor="email">Email address</label><input id="email" type="email" placeholder="you@example.com" required autoComplete="email" /></div>
        <div className="field"><label htmlFor="password">Password</label><input id="password" type="password" placeholder="Enter your password" required autoComplete="current-password" /></div>
        <button className="button button-dark" type="submit">Continue <span>→</span></button>
      </form>
      {message && <div className="notice-panel" role="status">{message}</div>}
      <div className="login-foot">Authentication is the next integration step. This preview form does not create or authenticate accounts.</div>
    </div></section>
  </main>;
}