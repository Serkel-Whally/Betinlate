"use server";

import { createClient } from "@/lib/supabase/server";

export type ListingState = { error?: string; success?: string };

export async function createListingAction(_state: ListingState, formData: FormData): Promise<ListingState> {
  const title = String(formData.get("title") ?? "").trim();
  const sport = String(formData.get("sport") ?? "").trim();
  const competition = String(formData.get("competition") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const selections = Number(formData.get("matches"));
  const oddsRaw = String(formData.get("odds") ?? "").trim();
  const price = Number(formData.get("price"));

  if (title.length < 5 || title.length > 90) return { error: "Title must be between 5 and 90 characters." };
  if (!sport || !competition || description.length < 20 || description.length > 1200) return { error: "Complete all required listing details. Description must be 20–1,200 characters." };
  if (!Number.isInteger(selections) || selections < 1 || selections > 30) return { error: "Selections must be a whole number between 1 and 30." };
  if (!Number.isFinite(price) || price <= 0 || price > 100000) return { error: "Enter a valid price in GHS." };
  const odds = oddsRaw ? Number(oddsRaw) : null;
  if (oddsRaw && (odds === null || !Number.isFinite(odds) || odds <= 1 || odds > 100000)) return { error: "Enter valid combined odds greater than 1." };

  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return { error: "Sign in before creating a listing." };

    const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle();
    if (profile?.role !== "provider") return { error: "Your account is not approved as a provider yet. Apply for provider status first." };

    const { error } = await supabase.from("listings").insert({
      provider_id: user.id, title, sport, competition,
      selection_count: selections, displayed_odds: odds,
      price_minor: Math.round(price * 100), currency: "GHS",
      description, status: "draft",
    });
    if (error) return { error: error.message };
    return { success: "Your draft has been saved. It is not public until reviewed and approved." };
  } catch {
    return { error: "Could not save the listing. Check your Supabase configuration and database schema." };
  }
}