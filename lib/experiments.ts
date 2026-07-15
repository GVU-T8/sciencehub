import "server-only";
import { getSupabaseAdmin } from "./supabase";
import type { Experiment } from "./experiment-fields";

export * from "./experiment-fields";

export async function getApprovedExperiments(): Promise<Experiment[]> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("experiments")
    .select("*")
    .eq("status", "approved")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}

export async function getExperimentBySlug(
  slug: string
): Promise<Experiment | null> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("experiments")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error) throw error;
  return data;
}

export async function getUserSubmissions(
  userId: string
): Promise<Experiment[]> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("experiments")
    .select("*")
    .eq("submitted_by_user_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}

export async function getPendingExperiments(): Promise<Experiment[]> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("experiments")
    .select("*")
    .eq("status", "pending")
    .order("created_at", { ascending: true });

  if (error) throw error;
  return data;
}

function slugify(title: string) {
  const base = title
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
  return base || "experiment";
}

export async function generateUniqueSlug(title: string): Promise<string> {
  const supabase = getSupabaseAdmin();
  const base = slugify(title);

  for (let attempt = 0; attempt < 20; attempt++) {
    const candidate = attempt === 0 ? base : `${base}-${attempt + 1}`;
    const { data, error } = await supabase
      .from("experiments")
      .select("id")
      .eq("slug", candidate)
      .maybeSingle();

    if (error) throw error;
    if (!data) return candidate;
  }

  return `${base}-${Date.now()}`;
}
