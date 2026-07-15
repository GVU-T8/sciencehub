"use client";

import { useState } from "react";
import type { Category, Experiment } from "@/lib/experiment-fields";
import { CATEGORIES } from "@/lib/experiment-fields";
import ExperimentCard from "./ExperimentCard";

export default function ExperimentGrid({
  experiments,
}: {
  experiments: Experiment[];
}) {
  const [activeCategory, setActiveCategory] = useState<Category | "all">(
    "all"
  );

  const filtered =
    activeCategory === "all"
      ? experiments
      : experiments.filter((e) => e.category === activeCategory);

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">
        <FilterButton
          label="すべて"
          active={activeCategory === "all"}
          onClick={() => setActiveCategory("all")}
        />
        {CATEGORIES.map((category) => (
          <FilterButton
            key={category}
            label={category}
            active={activeCategory === category}
            onClick={() => setActiveCategory(category)}
          />
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-black/[.15] py-16 text-center text-zinc-500 dark:border-white/[.2] dark:text-zinc-400">
          このカテゴリの投稿はまだありません。
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((experiment) => (
            <ExperimentCard key={experiment.id} experiment={experiment} />
          ))}
        </div>
      )}
    </div>
  );
}

function FilterButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
        active
          ? "bg-foreground text-background"
          : "bg-black/[.05] text-zinc-700 hover:bg-black/[.08] dark:bg-white/[.08] dark:text-zinc-300 dark:hover:bg-white/[.12]"
      }`}
    >
      {label}
    </button>
  );
}
