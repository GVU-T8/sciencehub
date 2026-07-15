import type { Category } from "./experiment-fields";

export const CATEGORY_STYLE: Record<
  Category,
  { emoji: string; gradient: string }
> = {
  化学: { emoji: "🧪", gradient: "from-emerald-400 to-teal-500" },
  物理: { emoji: "⚡", gradient: "from-blue-400 to-indigo-500" },
  生物: { emoji: "🌱", gradient: "from-lime-400 to-green-500" },
  地学: { emoji: "🌋", gradient: "from-orange-400 to-red-500" },
  その他: { emoji: "✨", gradient: "from-fuchsia-400 to-purple-500" },
};
