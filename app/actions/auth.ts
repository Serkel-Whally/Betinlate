"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export type AuthState = { error?: string; success?: string };

export async function signInAction(_state: AuthState, formData: FormData): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { error: "Enter your email and password." };

  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { error: error.message };
  } catch {
    return { error: "Authentication is not configured yet. Add your Supabase environment variables." };
  }
  redirect("/provider/dashboard");
}

export async function signUpAction(_state: AuthState, formData: FormData): Promise<AuthState> {
  const displayName = String(formData.get("displayName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (displayName.length < 2) return { error: "Enter a name with at least 2 characters." };
  if (!email || password.length < 8) return { error: "Use a valid email and a password with at least 8 characters." };

  try {
    const supabase = await createClient();
    const origin = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { display_name: displayName },
        emailRedirectTo: `${origin}/auth/callback?next=/provider/dashboard`,
      },
    });
    if (error) return { error: error.message };
    if (!data.session) return { success: "Check your email to confirm your account, then sign in." };
  } catch {
    return { error: "Authentication is not configured yet. Add your Supabase environment variables." };
  }
  redirect("/provider/dashboard");
}

export async function signOutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}