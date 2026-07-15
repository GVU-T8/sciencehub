"use server";

import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getSupabaseAdmin } from "@/lib/supabase";
import {
  AGE_GROUPS,
  CATEGORIES,
  generateUniqueSlug,
  type AgeGroup,
  type Category,
} from "@/lib/experiments";
import { isCurrentUserAdmin } from "@/lib/admin";

function linesOf(value: FormDataEntryValue | null): string[] {
  return String(value ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

export async function submitExperiment(formData: FormData) {
  const { userId } = await auth();
  if (!userId) {
    redirect("/sign-in");
  }

  const user = await currentUser();

  const title = String(formData.get("title") ?? "").trim();
  const category = String(formData.get("category") ?? "");
  const ageGroup = String(formData.get("age_group") ?? "");
  const videoUrl = String(formData.get("video_url") ?? "").trim();
  const whatHappens = String(formData.get("what_happens") ?? "").trim();
  const whySimple = String(formData.get("why_simple") ?? "").trim();
  const whyDetailed = String(formData.get("why_detailed") ?? "").trim();

  if (
    !title ||
    !videoUrl ||
    !whatHappens ||
    !whySimple ||
    !CATEGORIES.includes(category as Category) ||
    !AGE_GROUPS.includes(ageGroup as AgeGroup)
  ) {
    throw new Error("必須項目が入力されていません。");
  }

  const slug = await generateUniqueSlug(title);
  const supabase = getSupabaseAdmin();

  const { error } = await supabase.from("experiments").insert({
    slug,
    title,
    category,
    age_group: ageGroup,
    video_url: videoUrl,
    what_happens: whatHappens,
    why_simple: whySimple,
    why_detailed: whyDetailed || null,
    materials: linesOf(formData.get("materials")),
    safety_notes: linesOf(formData.get("safety_notes")),
    extension_ideas: linesOf(formData.get("extension_ideas")),
    status: "pending",
    submitted_by_user_id: userId,
    submitted_by_name: user?.fullName ?? user?.username ?? "匿名",
  });

  if (error) throw error;

  revalidatePath("/mypage");
  redirect("/mypage");
}

export async function approveExperiment(id: string) {
  if (!(await isCurrentUserAdmin())) {
    throw new Error("権限がありません。");
  }

  const supabase = getSupabaseAdmin();
  const { error } = await supabase
    .from("experiments")
    .update({ status: "approved", reviewed_at: new Date().toISOString() })
    .eq("id", id);

  if (error) throw error;

  revalidatePath("/admin");
  revalidatePath("/");
  revalidatePath("/mypage");
}

export async function rejectExperiment(id: string, formData: FormData) {
  if (!(await isCurrentUserAdmin())) {
    throw new Error("権限がありません。");
  }

  const note = String(formData.get("note") ?? "").trim();

  const supabase = getSupabaseAdmin();
  const { error } = await supabase
    .from("experiments")
    .update({
      status: "rejected",
      review_note: note || null,
      reviewed_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) throw error;

  revalidatePath("/admin");
  revalidatePath("/mypage");
}
