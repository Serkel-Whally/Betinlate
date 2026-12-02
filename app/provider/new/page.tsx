"use client";

import { useActionState } from "react";
import Link from "next/link";
import { createListingAction, type ListingState } from "@/app/actions/listings";

const initial: ListingState = {};

export default function NewListingPage() {
  const [state, action, pending] = useActionState(createListingAction, initial);
  return <main className="workspace">
    <header className="workspace-top"><Link className="brand" href="/"><span className="brand-mark"><span>B</span></span><span>bet<span className="brand-accent">shelf</span></span></Link><Link className="back-link" href="/provider/dashboard">← Provider workspace</Link></header>
    <div className="workspace-wrap">
      <div className="workspace-kicker">PROVIDER SPACE / NEW LISTING</div><h1 className="workspace-title">Create a clear listing.</h1>
      <p className="workspace-subtitle">Give customers the information they need to understand the selection before deciding whether to buy.</p>
      <div className="workspace-card">
        <form action={action}>
          <div className="form-grid">
            <div className="field full"><label htmlFor="title">Listing title</label><input id="title" name="title" required minLength={5} maxLength={90} placeholder="e.g. Saturday football selections" /></div>
            <div className="field"><label htmlFor="sport">Sport</label><select id="sport" name="sport" required defaultValue=""><option value="" disabled>Select sport</option><option>Football</option><option>Basketball</option><option>Tennis</option><option>Other</option></select></div>
            <div className="field"><label htmlFor="competition">Competition / league</label><input id="competition" name="competition" required maxLength={100} placeholder="e.g. Premier League" /></div>
            <div className="field"><label htmlFor="matches">Number of selections</label><input id="matches" name="matches" type="number" min="1" max="30" required placeholder="e.g. 5" /></div>
            <div className="field"><label htmlFor="odds">Combined odds (optional)</label><input id="odds" name="odds" inputMode="decimal" placeholder="e.g. 6.50" /></div>
            <div className="field"><label htmlFor="price">Price (GHS)</label><input id="price" name="price" type="number" min="1" max="100000" step="0.01" required placeholder="e.g. 25.00" /></div>
            <div className="field full"><label htmlFor="description">What should customers know?</label><textarea id="description" name="description" required minLength={20} maxLength={1200} placeholder="Describe the selection, markets and important limitations. Never promise a winning outcome." /></div>
          </div>
          <div className="notice-panel">Your listing is saved as a private draft for review. Do not include private betting codes in this form. Secure code storage and post-payment delivery will be added separately.</div>
          <div className="workspace-actions"><button className="button button-dark" type="submit" disabled={pending}>{pending ? "Saving draft…" : "Save draft"} <span>↗</span></button><Link className="soft-button" href="/provider/dashboard">Cancel</Link></div>
        </form>
        {state.error && <div className="notice-panel" role="alert">{state.error}</div>}
        {state.success && <div className="notice-panel" role="status">{state.success}</div>}
      </div>
    </div>
  </main>;
}