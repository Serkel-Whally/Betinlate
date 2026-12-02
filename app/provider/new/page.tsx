"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

export default function NewListingPage() {
  const [message, setMessage] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Your listing preview is ready, but it has not been saved or published. Database and provider authentication are not connected yet.");
  }
  return <main className="workspace">
    <header className="workspace-top"><Link className="brand" href="/"><span className="brand-mark"><span>B</span></span><span>bet<span className="brand-accent">shelf</span></span></Link><Link className="back-link" href="/provider/dashboard">← Provider workspace</Link></header>
    <div className="workspace-wrap">
      <div className="workspace-kicker">PROVIDER SPACE / NEW LISTING</div><h1 className="workspace-title">Create a clear listing.</h1>
      <p className="workspace-subtitle">Give customers the information they need to understand the selection before deciding whether to buy.</p>
      <div className="workspace-card">
        <form onSubmit={submit}>
          <div className="form-grid">
            <div className="field full"><label htmlFor="title">Listing title</label><input id="title" required maxLength={80} placeholder="e.g. Saturday football selections" /></div>
            <div className="field"><label htmlFor="sport">Sport</label><select id="sport" required defaultValue=""><option value="" disabled>Select sport</option><option>Football</option><option>Basketball</option><option>Tennis</option><option>Other</option></select></div>
            <div className="field"><label htmlFor="competition">Competition / league</label><input id="competition" required placeholder="e.g. Premier League" /></div>
            <div className="field"><label htmlFor="matches">Number of selections</label><input id="matches" type="number" min="1" max="30" required placeholder="e.g. 5" /></div>
            <div className="field"><label htmlFor="odds">Combined odds (optional)</label><input id="odds" inputMode="decimal" placeholder="e.g. 6.50" /></div>
            <div className="field"><label htmlFor="price">Price (GHS)</label><input id="price" type="number" min="1" step="0.01" required placeholder="e.g. 25.00" /></div>
            <div className="field full"><label htmlFor="description">What should customers know?</label><textarea id="description" required maxLength={1200} placeholder="Describe the selection, markets and any important limitations. Do not promise a winning outcome." /></div>
            <div className="field full"><label htmlFor="code">Betting code / delivery information</label><textarea id="code" required maxLength={1000} placeholder="This will be stored securely and shown only after a confirmed purchase once secure delivery is implemented." /><span className="form-help">Do not enter a real or active betting code in this preview. Secure storage and post-payment delivery are not connected.</span></div>
          </div>
          <div className="notice-panel">Listings must be lawful in the markets where they are offered. No guaranteed-win claims. BetShelf is a marketplace concept, not a bookmaker.</div>
          <div className="workspace-actions"><button className="button button-dark" type="submit">Preview listing <span>↗</span></button><Link className="soft-button" href="/provider/dashboard">Cancel</Link></div>
        </form>
        {message && <div className="notice-panel" role="status">{message}</div>}
      </div>
    </div>
  </main>;
}