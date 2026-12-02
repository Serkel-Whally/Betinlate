"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export type ProviderApplyState = { error?: string; success?: string };

export async function applyProviderAction(_state: ProviderApplyState, formData: FormData): Promise<ProviderApplyState> {
  const publicName = String(formData.get("publicName") ?? "").trim();
  const bio = String(formData.get("bio") ?? "").trim();
  if (publicName.length < 2 || publicName.length > 60) return { error: "Provider name must be 2–60 characters." };
  if (bio.length < 20 || bio.length > 800) return { error: "Please provide 20–800 characters about your approach." };

  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return { error: "Sign in before applying." };

    const { error } = await supabase.from("provider_applications").insert({
      user_id: user.id, public_name: publicName, bio, status: "pending",
    });
    if (error) return { error: error.code === "23505" ? "You already have a provider application on file." : error.message };
    revalidatePath("/provider/dashboard");
    return { success: "Your application has been submitted. Publishing access remains disabled until an administrator approves it." };
  } catch {
    return { error: "Could not submit your application. Check the database setup and try again." };
  }
}