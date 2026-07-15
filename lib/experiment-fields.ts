export const CATEGORIES = ["化学", "物理", "生物", "地学", "その他"] as const;
export type Category = (typeof CATEGORIES)[number];

export const AGE_GROUPS = [
  "未就学児",
  "小学校低学年",
  "小学校高学年",
  "中学生以上",
] as const;
export type AgeGroup = (typeof AGE_GROUPS)[number];

export type ExperimentStatus = "pending" | "approved" | "rejected";

export interface Experiment {
  id: string;
  slug: string;
  title: string;
  category: Category;
  age_group: AgeGroup;
  video_url: string;
  what_happens: string;
  why_simple: string;
  why_detailed: string | null;
  materials: string[];
  safety_notes: string[];
  extension_ideas: string[];
  status: ExperimentStatus;
  submitted_by_user_id: string;
  submitted_by_name: string | null;
  review_note: string | null;
  created_at: string;
  reviewed_at: string | null;
}
