import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signOutAction } from "@/app/actions/auth";

export default async function ProviderDashboard() {
  let userId: string | null = null;
  let profile: { role?: string; display_name?: string } | null = null;
  let listings: Array<{ id: string; title: string; sport: string; price_minor: number; status: string }> = [];
  let application: { status?: string } | null = null;
  let setupError = "";

  try {
    const supabase = await createClient();
    const auth = await supabase.auth.getUser();
    userId = auth.data.user?.id ?? null;
    if (userId) {
      const [profileResult, listingResult, applicationResult] = await Promise.all([
        supabase.from("profiles").select("role,display_name").eq("id", userId).maybeSingle(),
        supabase.from("listings").select("id,title,sport,price_minor,status").eq("provider_id", userId).order("created_at", { ascending: false }),
        supabase.from("provider_applications").select("status").eq("user_id", userId).maybeSingle(),
      ]);
      profile = profileResult.data;
      listings = listingResult.data ?? [];
      application = applicationResult.data;
    }
  } catch {
    setupError = "Supabase is not configured yet. Add the project URL and anon key, then apply the database schema.";
  }

  if (!setupError && !userId) redirect("/login");

  if (setupError) return <main className="workspace"><header className="workspace-top"><Link className="brand" href="/"><span className="brand-mark"><span>B</span></span><span>bet<span className="brand-accent">shelf</span></span></Link><Link className="back-link" href="/">View marketplace ↗</Link></header><div className="workspace-wrap"><h1 className="workspace-title">Provider workspace</h1><div className="notice-panel">{setupError}</div></div></main>;

  const isProvider = profile?.role === "provider";
  const isAdmin = profile?.role === "admin";
  const money = (minor: number) => new Intl.NumberFormat("en-GH", { style: "currency", currency: "GHS", maximumFractionDigits: 2 }).format(minor / 100);

  return <main className="workspace">
    <header className="workspace-top"><Link className="brand" href="/"><span className="brand-mark"><span>B</span></span><span>bet<span className="brand-accent">shelf</span></span></Link><div className="workspace-actions" style={{margin:0}}><Link className="back-link" href="/">View marketplace ↗</Link><form action={signOutAction}><button className="soft-button" type="submit">Sign out</button></form></div></header>
    <div className="workspace-wrap">
      <div className="workspace-kicker">ACCOUNT / {isProvider ? "PROVIDER" : "MEMBER"} SPACE</div>
      <h1 className="workspace-title">Welcome{profile?.display_name ? `, ${profile.display_name}` : ""}.</h1>
      <p className="workspace-subtitle">Manage your BetShelf activity and keep your marketplace information accurate.</p>
      {!isProvider && !isAdmin && <div className="notice-panel"><b>Customer account.</b> {application?.status === "pending" ? "Your provider application is being reviewed." : application?.status === "approved" ? "Your application is approved. Provider access will be enabled by an administrator." : "Want to publish picks? Apply to become a provider. Approval is required before publishing."}</div>}
      {setupError && <div className="notice-panel">{setupError}</div>}
      <div className="workspace-grid">
        <div className="workspace-stat"><small>Your listings</small><b>{isProvider || isAdmin ? listings.length.toString().padStart(2,"0") : "—"}</b></div>
        <div className="workspace-stat"><small>Orders received</small><b>—</b></div>
        <div className="workspace-stat"><small>Provider status</small><b style={{fontSize:16}}>{isAdmin ? "Admin" : isProvider ? "Active" : application?.status === "pending" ? "Pending" : "Member"}</b></div>
      </div>
      <div className="workspace-actions">
        {isProvider && <Link className="button button-dark" href="/provider/new">＋ Create a listing</Link>}
        {!isProvider && !isAdmin && application?.status !== "pending" && <Link className="button button-dark" href="/provider/apply">Apply as a provider <span>→</span></Link>}
        {isAdmin && <span className="status-pill">Administrator account</span>}
      </div>
      <section className="workspace-card"><h2>{isProvider ? "Your listings" : "Marketplace activity"}</h2><p>{isProvider ? "Your saved listings appear here. Drafts are private until approved for publication." : "Your purchases and saved activity will appear here when those features are enabled."}</p>
        {isProvider && <table className="workspace-table"><thead><tr><th>LISTING</th><th>SPORT</th><th>PRICE</th><th>STATUS</th></tr></thead><tbody>{listings.map(item => <tr key={item.id}><td><b>{item.title}</b></td><td>{item.sport}</td><td>{money(item.price_minor)}</td><td><span className="status-pill">{item.status.replace("_"," ")}</span></td></tr>)}</tbody></table>}
        {isProvider && listings.length === 0 && <div className="empty-state"><b>No listings yet</b><span>Create your first draft to get started.</span></div>}
      </section>
      <section className="workspace-card"><h2>Trust comes first</h2><p>Provider status is granted only after review. Accurate descriptions, transparent records and responsible communication help protect customers.</p></section>
    </div>
  </main>;
}