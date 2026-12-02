"use client";

import { useActionState } from "react";
import Link from "next/link";
import { applyProviderAction, type ProviderApplyState } from "@/app/actions/provider";

const initial: ProviderApplyState = {};

export default function ProviderApplyPage() {
  const [state, action, pending] = useActionState(applyProviderAction, initial);
  return <main className="workspace">
    <header className="workspace-top"><Link className="brand" href="/"><span className="brand-mark"><span>B</span></span><span>bet<span className="brand-accent">shelf</span></span></Link><Link className="back-link" href="/provider/dashboard">← Provider workspace</Link></header>
    <div className="workspace-wrap">
      <div className="workspace-kicker">PROVIDER PROGRAMME</div><h1 className="workspace-title">Apply to become a provider.</h1>
      <p className="workspace-subtitle">Tell us about your public provider identity. Applications are reviewed; submitting this form does not grant publishing access.</p>
      <div className="workspace-card">
        <form action={action}>
          <div className="field"><label htmlFor="publicName">Provider name</label><input id="publicName" name="publicName" minLength={2} maxLength={60} required placeholder="The name customers will see" /></div>
          <div className="field" style={{marginTop:16}}><label htmlFor="bio">About your approach</label><textarea id="bio" name="bio" minLength={20} maxLength={800} required placeholder="Describe your analysis process and how you communicate uncertainty." /></div>
          <div className="notice-panel">Provider approval is subject to identity, legal-age and compliance checks. Do not claim guaranteed wins or publish misleading performance records.</div>
          <div className="workspace-actions"><button className="button button-dark" disabled={pending}>{pending ? "Submitting…" : "Submit application"} <span>→</span></button></div>
        </form>
        {state.error && <div className="notice-panel" role="alert">{state.error}</div>}
        {state.success && <div className="notice-panel" role="status">{state.success}</div>}
      </div>
    </div>
  </main>;
}