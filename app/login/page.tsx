"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { signInAction, signUpAction, type AuthState } from "@/app/actions/auth";

const initialState: AuthState = {};

export default function LoginPage() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [loginState, loginAction, loginPending] = useActionState(signInAction, initialState);
  const [signupState, signupAction, signupPending] = useActionState(signUpAction, initialState);
  const state = mode === "login" ? loginState : signupState;
  const pending = mode === "login" ? loginPending : signupPending;

  return <main className="workspace">
    <header className="workspace-top"><Link className="brand" href="/"><span className="brand-mark"><span>B</span></span><span>bet<span className="brand-accent">shelf</span></span></Link><Link className="back-link" href="/">← Back to marketplace</Link></header>
    <section className="login-shell"><div className="login-card">
      <div className="workspace-kicker">{mode === "login" ? "WELCOME BACK" : "JOIN BETSHELF"}</div>
      <h1>{mode === "login" ? "Good to see you." : "Create your account."}</h1>
      <p>{mode === "login" ? "Sign in to manage your purchases and provider activity." : "Create a customer account first. Provider status is reviewed separately."}</p>
      <div className="category-tabs auth-tabs">
        <button type="button" className={mode === "login" ? "category-tab selected" : "category-tab"} onClick={() => setMode("login")}>Log in</button>
        <button type="button" className={mode === "signup" ? "category-tab selected" : "category-tab"} onClick={() => setMode("signup")}>Create account</button>
      </div>
      <form action={mode === "login" ? loginAction : signupAction}>
        {mode === "signup" && <div className="field"><label htmlFor="displayName">Your name</label><input id="displayName" name="displayName" minLength={2} maxLength={60} required autoComplete="name" placeholder="Your display name" /></div>}
        <div className="field"><label htmlFor="email">Email address</label><input id="email" name="email" type="email" placeholder="you@example.com" required autoComplete="email" /></div>
        <div className="field"><label htmlFor="password">Password</label><input id="password" name="password" type="password" minLength={8} placeholder="At least 8 characters" required autoComplete={mode === "login" ? "current-password" : "new-password"} /></div>
        <button className="button button-dark" type="submit" disabled={pending}>{pending ? "Please wait…" : mode === "login" ? "Sign in" : "Create account"} <span>→</span></button>
      </form>
      {state.error && <div className="notice-panel" role="alert">{state.error}</div>}
      {state.success && <div className="notice-panel" role="status">{state.success}</div>}
      <div className="login-foot">By continuing, you confirm you meet the legal age requirement where you live. BetShelf is not a bookmaker.</div>
    </div></section>
  </main>;
}