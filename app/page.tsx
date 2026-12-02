"use client";

import { useMemo, useState } from "react";

type Pick = {
  id: number; title: string; provider: string; sport: string; league: string;
  matches: number; odds: string; price: number; rating: string; badge: string;
  color: string; initials: string; description: string;
};

const picks: Pick[] = [
  { id: 1, title: "Weekend Premier League Mix", provider: "AcePicks", sport: "Football", league: "Premier League", matches: 6, odds: "12.40", price: 35, rating: "4.9", badge: "Popular", color: "mint", initials: "AP", description: "A six-match weekend football selection with a balanced range of markets." },
  { id: 2, title: "European Night Specials", provider: "The Matchroom", sport: "Football", league: "Champions League", matches: 4, odds: "8.75", price: 25, rating: "4.8", badge: "Staff pick", color: "violet", initials: "TM", description: "A compact selection built around tonight’s European fixtures." },
  { id: 3, title: "Hoops & High Scores", provider: "CourtVision", sport: "Basketball", league: "NBA", matches: 5, odds: "6.20", price: 20, rating: "4.7", badge: "New", color: "orange", initials: "CV", description: "Five basketball markets selected for fans following the NBA." },
  { id: 4, title: "Saturday Goal Markets", provider: "GoalCraft", sport: "Football", league: "Mixed leagues", matches: 7, odds: "10.10", price: 30, rating: "4.6", badge: "Trending", color: "blue", initials: "GC", description: "A multi-league selection focused on goal-related markets." },
  { id: 5, title: "Tennis Court Notes", provider: "Baseline Lab", sport: "Tennis", league: "ATP Tour", matches: 3, odds: "4.80", price: 15, rating: "4.9", badge: "Analyst pick", color: "lime", initials: "BL", description: "Three tennis match selections with notes from the provider." },
  { id: 6, title: "The Midweek Combo", provider: "NorthStar Tips", sport: "Football", league: "World fixtures", matches: 5, odds: "7.60", price: 22, rating: "4.5", badge: "Value", color: "pink", initials: "NS", description: "A midweek football combination spanning several competitions." },
];

const categories = ["All picks", "Football", "Basketball", "Tennis"];

function Mark() {
  return <span className="brand-mark" aria-hidden="true"><span> B </span></span>;
}

export default function Home() {
  const [category, setCategory] = useState("All picks");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const [selected, setSelected] = useState<Pick | null>(null);
  const [notice, setNotice] = useState("");
  const filtered = useMemo(() => {
    const list = picks.filter((p) => (category === "All picks" || p.sport === category) &&
      (p.title + p.provider + p.league).toLowerCase().includes(query.toLowerCase()));
    if (sort === "price-low") list.sort((a, b) => a.price - b.price);
    if (sort === "rating") list.sort((a, b) => Number(b.rating) - Number(a.rating));
    return list;
  }, [category, query, sort]);

  return (
    <main>
      <div className="announcement"><span className="announcement-dot" /> A clearer way to discover community picks <span className="announcement-link">Built for informed choices ↗</span></div>
      <header className="site-header">
        <a className="brand" href="#"><Mark /><span>bet<span className="brand-accent">shelf</span></span></a>
        <nav className="desktop-nav"><a className="active" href="#explore">Explore picks</a><a href="#how">How it works</a><a href="#providers">For providers</a></nav>
        <div className="header-actions"><a className="login-link" href="#signin" onClick={(e) => { e.preventDefault(); setNotice("Sign-in will be connected when authentication is added."); }}>Log in</a><a className="button button-dark button-small" href="#providers">Become a provider <span>↗</span></a></div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> THE COMMUNITY PICKS MARKETPLACE</div>
          <h1>Good picks.<br /><em>Clear choices.</em></h1>
          <p className="hero-description">Discover betting codes from independent providers. Compare the details, understand what you’re buying, and make your own call.</p>
          <div className="hero-actions"><a className="button button-lime" href="#explore">Explore picks <span>↗</span></a><a className="text-link" href="#how">See how it works <span>→</span></a></div>
          <div className="hero-proof"><div className="avatar-stack"><i>J</i><i>K</i><i>M</i><i>+</i></div><span><strong>One place to compare</strong><br />Independent providers. Clear details.</span></div>
        </div>
        <div className="hero-art">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="floating-tag tag-top"><span className="tag-icon">✦</span><span><b>Provider verified</b><small>Profiles built for trust</small></span></div>
          <div className="feature-ticket">
            <div className="ticket-top"><span className="live-dot" /> FEATURED PICK <span className="ticket-date">THIS WEEK</span></div>
            <div className="ticket-title">Weekend<br />football mix</div>
            <div className="ticket-meta"><span>⚽ Football</span><span>6 selections</span></div>
            <div className="ticket-divider" />
            <div className="ticket-bottom"><span><small>COMBINED ODDS</small><b>12.40</b></span><span className="ticket-price"><small>PRICE</small><b>GH₵35</b></span></div>
            <div className="ticket-footer"><span className="provider-mini">AP</span><span><b>AcePicks</b><small>Provider profile</small></span><span className="ticket-arrow">↗</span></div>
          </div>
          <div className="floating-tag tag-bottom"><span className="shield">✓</span><span><b>Details up front</b><small>No guaranteed-win claims</small></span></div>
          <div className="hero-spark spark-one">✳</div><div className="hero-spark spark-two">✦</div>
        </div>
      </section>

      <section className="trust-strip"><div><span className="trust-icon">◈</span><span><b>Transparent listings</b><small>Know what’s included</small></span></div><div><span className="trust-icon">◎</span><span><b>Provider profiles</b><small>Compare reputation</small></span></div><div><span className="trust-icon">⌁</span><span><b>Simple discovery</b><small>Find picks by sport</small></span></div><div><span className="trust-icon">◷</span><span><b>Responsible by design</b><small>18+ only</small></span></div></section>

      <section className="market-section" id="explore">
        <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> THE MARKETPLACE</div><h2>Explore the shelf<span>.</span></h2><p>Browse community selections and compare before you decide.</p></div><a className="view-all" href="#explore">Browse all picks <span>↗</span></a></div>
        <div className="filter-bar"><div className="category-tabs">{categories.map((item) => <button key={item} className={category === item ? "category-tab selected" : "category-tab"} onClick={() => setCategory(item)}>{item}</button>)}</div><div className="filter-tools"><label className="search-box"><span>⌕</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search picks or providers" /></label><select aria-label="Sort picks" value={sort} onChange={(e) => setSort(e.target.value)}><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="rating">Top rated</option></select></div></div>
        <div className="pick-grid">{filtered.map((pick) => <article className="pick-card" key={pick.id}>
          <div className={"card-art " + pick.color}><span className="card-badge">{pick.badge}</span><span className="card-sport">{pick.sport === "Football" ? "⚽" : pick.sport === "Basketball" ? "🏀" : "🎾"}</span><span className="card-number">0{pick.id}</span><div className="art-lines" /><div className="art-label">{pick.sport.toUpperCase()}<b>{pick.matches} PICKS</b></div></div>
          <div className="card-content"><div className="card-league">{pick.league} <span>·</span> {pick.matches} selections</div><h3>{pick.title}</h3><p>{pick.description}</p><div className="card-provider"><span className="provider-avatar">{pick.initials}</span><span><b>{pick.provider}</b><small>★ {pick.rating} provider rating</small></span><span className="card-price">GH₵{pick.price}<small>one-time</small></span></div><button className="card-button" onClick={() => setSelected(pick)}>View pick details <span>↗</span></button></div>
        </article>)}</div>
        {filtered.length === 0 && <div className="empty-state"><b>No picks found</b><span>Try another search or choose a different sport.</span></div>}
        <div className="demo-note">Demo listings for design preview only. Prices, ratings and selections are sample data.</div>
      </section>

      <section className="how-section" id="how"><div className="how-intro"><div className="eyebrow"><span className="eyebrow-line" /> SIMPLE BY DESIGN</div><h2>Know what you’re<br /><em>choosing.</em></h2><p>We make the details easier to understand, so you can decide with more context and less noise.</p></div><div className="steps"><div className="step"><span className="step-no">01</span><div><h3>Explore</h3><p>Discover selections by sport, competition, provider or price.</p></div><span className="step-icon">⌕</span></div><div className="step"><span className="step-no">02</span><div><h3>Compare</h3><p>Review the listing, odds, number of selections and provider profile.</p></div><span className="step-icon">⇄</span></div><div className="step"><span className="step-no">03</span><div><h3>Choose</h3><p>Continue to checkout when you’re comfortable with the details.</p></div><span className="step-icon">↗</span></div></div></section>

      <section className="provider-cta" id="providers"><div><div className="eyebrow"><span className="eyebrow-line" /> FOR INDEPENDENT PROVIDERS</div><h2>Your picks deserve<br />a better <em>place.</em></h2><p>Build a profile, publish clear listings and grow a reputation through transparent customer feedback.</p><a className="button button-lime" href="#providers" onClick={(e) => { e.preventDefault(); setNotice("Provider registration will be enabled with the account system in the next development phase."); }}>Become a provider <span>↗</span></a></div><div className="provider-visual"><div className="provider-panel"><div className="panel-top"><span>PROVIDER SPACE</span><span className="panel-status">● PREVIEW</span></div><div className="panel-stat"><small>PROFILE SCORE</small><b>4.9<span>/5</span></b><div className="stars">★★★★★</div></div><div className="panel-bars"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div><div className="panel-foot"><span>Reputation is earned.</span><span>✳</span></div></div></div></section>

      <footer className="footer"><a className="brand footer-brand" href="#"><Mark /><span>bet<span className="brand-accent">shelf</span></span></a><span className="footer-copy">A marketplace for community betting codes.</span><div className="footer-links"><a href="#how">How it works</a><a href="#providers">Providers</a><a href="#responsible">Responsible play</a></div><span className="copyright">© 2026 BetShelf</span></footer>
      <div className="responsible" id="responsible"><b>18+ only.</b> Betting involves risk and you can lose money. Listings and opinions are not guarantees of outcomes. Never stake money you cannot afford to lose. Follow the laws and age requirements where you live.</div>

      {notice && <div className="toast" role="status">{notice}<button onClick={() => setNotice("")}>×</button></div>}
      {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><div className="detail-modal" role="dialog" aria-modal="true" aria-labelledby="detail-title" onClick={(e) => e.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)} aria-label="Close">×</button><div className={"modal-art " + selected.color}><span>{selected.sport.toUpperCase()} · {selected.league.toUpperCase()}</span><b>{selected.matches} selections</b></div><div className="modal-body"><div className="eyebrow"><span className="eyebrow-line" /> PICK DETAILS</div><h2 id="detail-title">{selected.title}</h2><p>{selected.description}</p><div className="detail-stats"><div><small>Combined odds</small><b>{selected.odds}</b></div><div><small>Selections</small><b>{selected.matches}</b></div><div><small>Provider rating</small><b>★ {selected.rating}</b></div></div><div className="modal-provider"><span className="provider-avatar">{selected.initials}</span><span><b>{selected.provider}</b><small>Independent provider · Sample profile</small></span><strong>GH₵{selected.price}</strong></div><div className="modal-disclaimer">Sample listing only. Odds and outcomes can change; this is not a promise of profit.</div><button className="button button-dark modal-action" onClick={() => { setSelected(null); setNotice("Checkout is planned for the next phase. No payment has been taken."); }}>Continue to checkout <span>↗</span></button></div></div></div>}
    </main>
  );
}