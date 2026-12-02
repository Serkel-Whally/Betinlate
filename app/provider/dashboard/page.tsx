"use client";

import Link from "next/link";

const sampleListings = [
  { title: "Weekend Premier League Mix", sport: "Football", price: "GH₵35", status: "Demo listing" },
  { title: "European Night Specials", sport: "Football", price: "GH₵25", status: "Demo listing" },
];

export default function ProviderDashboard() {
  return <main className="workspace">
    <header className="workspace-top"><Link className="brand" href="/"><span className="brand-mark"><span>B</span></span><span>bet<span className="brand-accent">shelf</span></span></Link><Link className="back-link" href="/">View marketplace ↗</Link></header>
    <div className="workspace-wrap">
      <div className="workspace-kicker">PROVIDER SPACE / OVERVIEW</div>
      <h1 className="workspace-title">Your provider workspace.</h1>
      <p className="workspace-subtitle">A home for your listings, reputation and customer activity. Build trust by keeping every listing clear and accurate.</p>
      <div className="notice-panel"><b>Preview workspace.</b> These figures and listings are sample content. Provider accounts, saved listings and sales data are not connected to a database yet.</div>
      <div className="workspace-grid">
        <div className="workspace-stat"><small>Published listings</small><b>02</b></div>
        <div className="workspace-stat"><small>Orders received</small><b>—</b></div>
        <div className="workspace-stat"><small>Provider rating</small><b>—</b></div>
      </div>
      <div className="workspace-actions"><Link className="button button-dark" href="/provider/new">＋ Create a listing</Link><Link className="soft-button" href="/login">Sign in / create account</Link></div>
      <section className="workspace-card"><h2>Your listings</h2><p>Keep titles, prices and selection details accurate. Avoid guaranteed-win language.</p>
        <table className="workspace-table"><thead><tr><th>LISTING</th><th>SPORT</th><th>PRICE</th><th>STATUS</th></tr></thead><tbody>{sampleListings.map(item => <tr key={item.title}><td><b>{item.title}</b></td><td>{item.sport}</td><td>{item.price}</td><td><span className="status-pill">{item.status}</span></td></tr>)}</tbody></table>
      </section>
      <section className="workspace-card"><h2>Build a trusted provider profile</h2><p>Complete identity checks, explain your selection approach, respond to customer questions and let verified feedback build your reputation.</p><span className="status-pill">Profile verification not yet enabled</span></section>
    </div>
  </main>;
}